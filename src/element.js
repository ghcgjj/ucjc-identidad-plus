import { CSS } from './styles.js';
import { store, fortaleza, emailValido, CUENTA_PRUEBAS } from './store.js';
import { fotoUsuario, avatarGenerado, procesarFoto } from './avatar.js';
import { cargarGoogle, perfilDesdeCredencial } from './google.js';
import { textos, IDIOMAS } from './i18n.js';

const EVENTO = 'ucjc:identidad:sesion-cambiada@1';

/** Eventos de los contratos v0.2.17 (@1 del 09/12 y @2 del 14/12). */
export const EVT = {
  sesion: EVENTO,
  preferencias: 'ucjc:identidad:preferencias-cambiadas@1', // lo manda Identidad
  seleccion: 'ucjc:descubrimiento:seleccion-cambiada@1',
  checkout: 'ucjc:compra:checkout-iniciado@1',
  lista: 'ucjc:datos:lista-pedidos-cambiada@1',
  carrito: 'ucjc:compra:carrito-cambiado@1',
  lista2: 'ucjc:datos:lista-pedidos-cambiada@2',
  carrito2: 'ucjc:compra:carrito-cambiado@2',
};
const MONEDAS = ['EUR', 'USD', 'GBP'];

const K_PREF = 'ucjc-identidad:preferencias';
const K_VISTO = 'ucjc-identidad:ultimo-visto';
const leer = (k) => { try { return JSON.parse(globalThis.localStorage?.getItem(k) || 'null'); } catch { return null; } };
const escribir = (k, v) => { try { globalThis.localStorage?.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento */ } };

/** Preferencias guardadas (o las de por defecto): { idioma, densidad }. */
export function preferenciasGuardadas() {
  const p = leer(K_PREF) || {};
  return {
    idioma: IDIOMAS.some((i) => i.codigo === p.idioma) ? p.idioma : 'es',
    densidad: p.densidad === 'compacta' ? 'compacta' : 'comoda',
  };
}

const dinero = (n, moneda, idioma) => {
  try { return Number(n || 0).toLocaleString(idioma || 'es', { style: 'currency', currency: moneda || 'EUR' }); } catch { return `${n} ${moneda || ''}`; }
};

const esc = (t) =>
  String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Icono de Google en un solo color (currentColor): el contrato de presentación no permite colores a mano.
const ICONO_GOOGLE =
  '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true" fill="currentColor"><path d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" opacity=".75"/><path d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/><path d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" opacity=".55"/><path d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" opacity=".9"/></svg>';

const ICONO_CAMARA =
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>';

const ICONO_CARRITO =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 8H6"/><circle cx="9" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/></svg>';

function fechaCorta(iso, idioma = 'es-ES') {
  try {
    return new Date(iso).toLocaleString(idioma, { dateStyle: 'medium', timeStyle: 'short' });
  } catch {
    return iso;
  }
}


export class UcjcIdentidad extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.vista = 'login';
    this.pestana = 'perfil';
    this.confirmarBorrado = false;
    this.demoGoogle = false;
    this.usuario = null;
    this.prefs = preferenciasGuardadas();
    this._carrito = null;   // carrito-cambiado { totalLineas, total, moneda } (total y moneda solo en el @2)
    this._carritoV2 = false; // ya ha llegado un @2: el @1 gemelo sobra
    this._listaV2 = false;
    this._revisiones = new Map(); // lista-pedidos-cambiada@2: última revision vista por usuarioId (null aparte)
    this._checkout = null;  // checkout-iniciado@1
    this._lista = null;     // lista-pedidos-cambiada@1
    this._alStorage = this._alStorage.bind(this);
  }

  get t() { return textos(this.prefs.idioma); }

  static get observedAttributes() {
    return ['google-client-id', 'sin-inicio-rapido'];
  }

  connectedCallback() {
    if (window.ucjcCampus?.version !== '1') console.warn('[identidad] sin campus: se usan los valores de reserva');
    window.addEventListener('storage', this._alStorage);
    const escuchar = (n, f) => {
      if (window.ucjcCampus?.version === '1') return window.ucjcCampus.escuchar(n, f);
      window.addEventListener(n, f);
      return () => window.removeEventListener(n, f);
    };
    this._bajas = [
      escuchar(EVT.seleccion, (e) => this._recibirSeleccion(e.detail)),
      escuchar(EVT.checkout, (e) => this._recibirCheckout(e.detail)),
      escuchar(EVT.lista, (e) => this._recibirLista(e.detail)),
      escuchar(EVT.carrito, (e) => this._recibirCarrito(e.detail)),
      escuchar(EVT.lista2, (e) => this._recibirLista2(e.detail)),
      escuchar(EVT.carrito2, (e) => this._recibirCarrito2(e.detail)),
    ];
    this.usuario = store.sesionActual();
    this.vista = this.usuario ? 'perfil' : 'login';
    this._aplicarPreferencias();
    this.render();
    this._anunciar();
    // Quien se suscribe un poco más tarde (el shell, o las piezas que cargan después) recibe también el estado actual.
    this._reemision = setTimeout(() => this._anunciar(), 500);
    ['ucjc-descubrimiento', 'ucjc-compra', 'ucjc-pedidos'].forEach((tag) => {
      if (!customElements.get(tag)) customElements.whenDefined(tag).then(() => this._anunciarPronto());
    });
  }

  /** Agrupa los reenvíos de las piezas que llegan casi a la vez en un solo anuncio. */
  _anunciarPronto() {
    clearTimeout(this._pronto);
    this._pronto = setTimeout(() => this.isConnected && this._anunciar(), 60);
  }

  disconnectedCallback() {
    window.removeEventListener('storage', this._alStorage);
    clearTimeout(this._reemision);
    clearTimeout(this._pronto);
    (this._bajas || []).forEach((baja) => baja());
    this._bajas = [];
  }

  /** Sesión y preferencias: lo que Identidad anuncia al cargar. */
  _anunciar() {
    this._emitir();
    this._emitirPreferencias();
  }

  attributeChangedCallback() {
    if (this.isConnected && !this.usuario) this.render();
  }

  /** El botón de inicio rápido (cuenta de pruebas) sale por defecto; `sin-inicio-rapido` lo oculta. */
  get inicioRapido() {
    return !this.hasAttribute('sin-inicio-rapido');
  }

  get clientId() {
    return (this.getAttribute('google-client-id') || '').trim();
  }

  /* --------------------------------- Eventos --------------------------------- */

  _emitir() {
    const u = this.usuario;
    // Contrato @1: solo estos campos. La foto, los roles y demás NO viajan por el bus.
    const detail = u
      ? { autenticado: true, usuario: { id: u.id, email: u.email, nombre: u.nombre }, momento: new Date().toISOString() }
      : { autenticado: false, usuario: null, momento: new Date().toISOString() };
    if (window.ucjcCampus?.version === '1') window.ucjcCampus.emitir(EVENTO, detail);
    else window.dispatchEvent(new CustomEvent(EVENTO, { detail }));
  }

  /** Identidad → todos: preferencias-cambiadas@1 { idioma, densidad, momento }. */
  _emitirPreferencias() {
    const detail = { idioma: this.prefs.idioma, densidad: this.prefs.densidad, momento: new Date().toISOString() };
    if (window.ucjcCampus?.version === '1') window.ucjcCampus.emitir(EVT.preferencias, detail);
    else window.dispatchEvent(new CustomEvent(EVT.preferencias, { detail }));
  }

  _aplicarPreferencias() {
    this.setAttribute('lang', this.prefs.idioma);
    this.toggleAttribute('data-compacta', this.prefs.densidad === 'compacta');
  }

  /** Cambia el idioma o la densidad: se guarda, se aplica aquí y se anuncia a toda la tienda. */
  cambiarPreferencias(cambio = {}) {
    const nuevo = { ...this.prefs, ...cambio };
    if (!IDIOMAS.some((i) => i.codigo === nuevo.idioma)) nuevo.idioma = 'es';
    nuevo.densidad = nuevo.densidad === 'compacta' ? 'compacta' : 'comoda';
    this.prefs = nuevo;
    escribir(K_PREF, nuevo);
    this._aplicarPreferencias();
    this.render();
    this._emitirPreferencias();
    if (this.vista === 'perfil' && this.pestana === 'preferencias') this._mensaje(this.t.prefGuardadas, 'ok');
  }

  /* ----------------------- Lo que escucha (contratos nuevos) ----------------------- */

  /** seleccion-cambiada@1: se guarda como «último visto» en el perfil (cerrar la ficha no lo borra). */
  _recibirSeleccion(d = {}) {
    if (!d.productoId) return;
    escribir(K_VISTO, { productoId: String(d.productoId), nombre: String(d.nombre ?? d.productoId), precio: typeof d.precio === 'number' ? d.precio : null, momento: d.momento || new Date().toISOString() });
    this.render();
  }

  /** checkout-iniciado@1: sin sesión, abre el inicio de sesión en ese momento. */
  _recibirCheckout(d = {}) {
    const n = Number(d.totalLineas) || 0;
    if (n < 1) return;
    this._checkout = { totalLineas: n, totalImporte: Number(d.totalImporte) || 0, moneda: String(d.moneda || 'EUR') };
    if (!this.usuario) {
      this.vista = 'login';
      this.demoGoogle = false;
      this.render();
      this.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
      this.$('#email')?.focus({ preventScroll: true });
    } else {
      this.render();
    }
  }

  /** lista-pedidos-cambiada@1: «3 pedidos» junto al nombre del usuario. */
  _recibirLista(d = {}) {
    if (this._listaV2) return;
    this._ponerLista(d);
    if (this._lista) this._checkout = null; // el pedido ya llegó a «Mis pedidos»
    this.render();
  }

  /** lista-pedidos-cambiada@2: igual, pero ignora los ecos viejos (revision) y solo un pedido nuevo cierra el pago (causa). */
  _recibirLista2(d = {}) {
    const clave = d.usuarioId ?? null;
    if (!Number.isInteger(d.revision) || d.revision < 1) return;
    if (d.revision <= (this._revisiones.get(clave) ?? 0)) return;
    this._revisiones.set(clave, d.revision);
    this._listaV2 = true;
    this._ponerLista(d);
    if (d.causa === 'pedido') this._checkout = null;
    this.render();
  }

  _ponerLista(d) {
    this._lista = d.usuarioId ? { usuarioId: String(d.usuarioId), totalPedidos: Number(d.totalPedidos) || 0, ultimoPedidoId: d.ultimoPedidoId || null } : null;
  }

  /** carrito-cambiado@1: sin sesión y con productos, avisa de que hay que iniciar sesión para comprar. */
  _recibirCarrito(d = {}) {
    if (this._carritoV2) return;
    this._ponerCarrito(d);
  }

  /** carrito-cambiado@2: igual, y todos los precios están en `moneda`: el aviso dice también el total. */
  _recibirCarrito2(d = {}) {
    if (!MONEDAS.includes(d.moneda) || !Array.isArray(d.lineas)) return; // no cumple el contrato
    this._carritoV2 = true;
    this._ponerCarrito(d, { moneda: d.moneda, total: d.lineas.reduce((s, l) => s + (Number(l.precio) || 0) * (Number(l.cantidad) || 0), 0) });
  }

  _ponerCarrito(d, importe = {}) {
    const n = Number(d.totalLineas) || 0;
    this._carrito = n > 0 ? { totalLineas: n, ...importe } : null;
    if (!n) this._checkout = null;
    this.render();
  }

  get ultimoVisto() { return leer(K_VISTO); }

  _alStorage(e) {
    if (e.key === K_PREF) { this.prefs = preferenciasGuardadas(); this._aplicarPreferencias(); this.render(); this._emitirPreferencias(); return; }
    if (e.key && !e.key.startsWith('ucjc-identidad:')) return;
    const antes = this.usuario ? this.usuario.id : null;
    this.usuario = store.sesionActual();
    const despues = this.usuario ? this.usuario.id : null;
    if (antes !== despues) {
      this.vista = this.usuario ? 'perfil' : 'login';
      this.confirmarBorrado = false;
      this.render();
      this._emitir();
    } else if (this.usuario) {
      this.render();
    }
  }

  /* --------------------------------- Plantillas ------------------------------ */

  render() {
    const sr = this.shadowRoot;
    const t = this.t;
    let cuerpo;
    let titulo;
    let sub;
    if (this.vista === 'perfil' && this.usuario) {
      titulo = t.tPerfil;
      sub = t.sPerfil;
      cuerpo = this._tplPerfil();
    } else if (this.vista === 'registro') {
      titulo = t.tRegistro;
      sub = t.sRegistro;
      cuerpo = this._tplAcceso('registro');
    } else {
      titulo = t.tLogin;
      sub = t.sLogin;
      cuerpo = this._tplAcceso('login');
    }
    const reducido = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? ' reducido' : '';
    const li = (xs) => xs.map((x) => `<li><i>✓</i>${esc(x)}</li>`).join('');
    const lado = this.vista === 'perfil' && this.usuario
      ? `<aside class="lado"><span class="sello"><i>U</i>${esc(t.sello)}</span>
          <h1${this.usuario.nombre.split(' ')[0].length > 14 ? ' class="largo"' : ''}>${esc(t.hola)}, <em>${esc(this.usuario.nombre.split(' ')[0])}</em>.</h1>
          <p>${esc(t.ladoPerfil)}</p>
          <ul class="ventajas">${li(t.ventajasPerfil)}</ul></aside>`
      : `<aside class="lado"><span class="sello"><i>U</i>${esc(t.sello)}</span>
          <h1>${esc(t.tuCuenta)} <em>${esc(t.delCampus)}</em>.</h1>
          <p>${esc(t.ladoLogin)}</p>
          <ul class="ventajas">${li(t.ventajasLogin)}</ul>${this._tplVisto(true)}</aside>`;
    sr.innerHTML = `<style>${CSS}</style>
      <div class="marco${reducido}"><div class="rejilla">${lado}
        <div class="tarjeta" role="region" aria-label="${esc(t.region)}">
        <div class="cabecera"><div class="cab-fila"><div><h2>${esc(titulo)}</h2><p>${esc(sub)}</p></div>${this._tplAjustesRapidos()}</div></div>
        <div class="cuerpo">${this._tplAvisos()}${cuerpo}</div></div></div></div>`;
    this._enlazar();
  }

  /** Idioma y densidad a mano en la cabecera (también sin sesión). */
  _tplAjustesRapidos() {
    const t = this.t;
    return `<div class="ajustes" role="group" aria-label="${esc(t.idioma)} · ${esc(t.densidad)}">
      <div class="seg" role="group" aria-label="${esc(t.idioma)}">${IDIOMAS.map((i) => `<button type="button" data-idioma="${i.codigo}" aria-pressed="${this.prefs.idioma === i.codigo}" title="${esc(i.nombre)}">${i.codigo.toUpperCase()}</button>`).join('')}</div>
      <div class="seg" role="group" aria-label="${esc(t.densidad)}"><button type="button" data-densidad="comoda" aria-pressed="${this.prefs.densidad === 'comoda'}" title="${esc(t.comoda)}" aria-label="${esc(t.comoda)}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button><button type="button" data-densidad="compacta" aria-pressed="${this.prefs.densidad === 'compacta'}" title="${esc(t.compacta)}" aria-label="${esc(t.compacta)}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 5h16M4 9h16M4 13h16M4 17h16M4 21h16"/></svg></button></div>
    </div>`;
  }

  /** Avisos de carrito-cambiado@1 y checkout-iniciado@1. */
  _tplAvisos() {
    const t = this.t;
    const idioma = this.prefs.idioma;
    if (this._checkout) {
      const imp = dinero(this._checkout.totalImporte, this._checkout.moneda, idioma);
      return this.usuario
        ? `<div class="aviso-ucjc pago" role="status" data-aviso="checkout"><span class="pulso" aria-hidden="true"></span>${esc(t.pagoConSesion(imp))}</div>`
        : `<div class="aviso-ucjc pago fuerte" role="alert" data-aviso="checkout"><span class="pulso" aria-hidden="true"></span>${esc(t.pagoSinSesion(this._checkout.totalLineas, imp))}</div>`;
    }
    if (this._carrito) {
      const total = this._carrito.moneda ? dinero(this._carrito.total, this._carrito.moneda, idioma) : '';
      return this.usuario
        ? `<div class="aviso-ucjc" role="status" data-aviso="carrito">${ICONO_CARRITO}${esc(t.carritoConSesion(this._carrito.totalLineas, total))}</div>`
        : `<div class="aviso-ucjc fuerte" role="status" data-aviso="carrito">${ICONO_CARRITO}${esc(t.carritoSinSesion(this._carrito.totalLineas, total))}</div>`;
    }
    return '';
  }

  /** «Último visto» (seleccion-cambiada@1). */
  _tplVisto(enLado = false) {
    const v = this.ultimoVisto;
    const t = this.t;
    if (!v) return enLado ? '' : `<p class="ayuda">${esc(t.nadaVisto)}</p>`;
    const precio = typeof v.precio === 'number' ? dinero(v.precio, 'EUR', this.prefs.idioma) : '';
    return `<div class="visto${enLado ? ' en-lado' : ''}" data-visto><span class="visto-eti">${esc(t.ultimoVisto)}</span><b>${esc(v.nombre)}</b>${precio ? `<span>${esc(precio)}</span>` : ''}</div>`;
  }

  _tplAcceso(modo) {
    const t = this.t;
    const ult = store.ultimo();
    const esRegistro = modo === 'registro';
    const marcaGoogle = ult && ult.metodo === 'google' ? `<span class="chip">${esc(t.ultimoUsado)}</span>` : '';
    const marcaClave = ult && ult.metodo === 'password' ? `<span class="chip">${esc(t.ultimoUsado)}</span>` : '';
    const bienvenida = ult && !esRegistro
      ? `<div class="bienvenida"><img alt="" src="${esc(fotoUsuario(ult))}"><div class="txt"><b>${esc(t.holaDeNuevo(ult.nombre.split(' ')[0]))}</b><small>${esc(ult.email)}</small></div><button type="button" class="enlace" data-a="olvidar">${esc(t.noSoyYo)}</button></div>`
      : '';
    const botonGoogle = this.clientId
      ? `<div class="google" style="display:flex;justify-content:center;min-height:44px"><div id="gbtn"></div></div>${marcaGoogle ? `<p class="ayuda" style="text-align:center">${marcaGoogle} ${esc(t.usasteGoogle)}</p>` : ''}`
      : `<button type="button" class="boton secundario google" data-a="google">${ICONO_GOOGLE}<span>${esc(t.conGoogle(esRegistro))}</span>${marcaGoogle}</button>`;
    const rapido = this.inicioRapido && !esRegistro
      ? `<div class="rapido"><span class="icono" aria-hidden="true">⚡</span><b>${esc(t.probar)}</b>
          <small>${esc(t.probarSub)}</small>
          <button type="button" class="boton" data-a="rapido">${esc(t.rapido)}</button>
          <span class="cuenta"><strong>${esc(CUENTA_PRUEBAS.nombre)}</strong> · ${esc(CUENTA_PRUEBAS.email)}</span></div>`
      : '';
    return `
      ${bienvenida}
      ${rapido}
      <div class="pestanas" role="tablist">
        <button class="pestana" role="tab" type="button" data-vista="login" aria-selected="${!esRegistro}">${esc(t.iniciar)}</button>
        <button class="pestana" role="tab" type="button" data-vista="registro" aria-selected="${esRegistro}">${esc(t.registrarse)}</button>
      </div>
      ${botonGoogle}
      ${this.demoGoogle ? this._tplDemoGoogle() : ''}
      ${!this.clientId ? `<p class="nota">${t.notaDemo}</p>` : ''}
      <div class="separador">${esc(t.oCorreo)} ${marcaClave}</div>
      <form data-form="${modo}" novalidate>
        ${esRegistro ? `<label for="nombre">${esc(t.nombre)}</label><input id="nombre" name="nombre" type="text" autocomplete="name" required>` : ''}
        <label for="email">${esc(t.correo)}</label>
        <input id="email" name="email" type="email" autocomplete="email" value="${esc(!esRegistro && ult ? ult.email : '')}" required>
        <div class="fila-etiqueta"><label for="clave">${esc(t.clave)}</label></div>
        <div class="campo-clave">
          <input id="clave" name="clave" type="password" autocomplete="${esRegistro ? 'new-password' : 'current-password'}" required>
          <button type="button" class="ojo" data-a="ver" aria-label="${esc(t.verClave)}" aria-pressed="false">${esc(t.mostrar)}</button>
        </div>
        ${esRegistro ? `<div class="medidor" data-p="0" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="etiqueta-fuerza"><span data-fuerza>${esc(t.muyDebil)}</span><span data-consejo></span></div>` : ''}
        <label class="recordar"><input type="checkbox" name="recordar" checked> ${esc(t.recordar)}</label>
        <button class="boton primario" type="submit">${esc(esRegistro ? t.crear : t.entrar)}</button>
        <div class="mensaje" role="alert" data-msg></div>
      </form>`;
  }

  _tplDemoGoogle() {
    const t = this.t;
    return `<form class="demo" data-form="demo-google" novalidate>
      <b>${esc(t.simGoogle)}</b>
      <label for="gnombre">${esc(t.nombre)}</label><input id="gnombre" name="nombre" type="text" value="Alumno Demo">
      <label for="gemail">${esc(t.correoGoogle)}</label><input id="gemail" name="email" type="email" value="alumno.demo@gmail.com">
      <div class="dos"><button type="button" class="boton secundario" data-a="cancelar-demo">${esc(t.cancelar)}</button><button type="submit" class="boton primario">${esc(t.continuar)}</button></div>
      <div class="mensaje error" data-msg></div></form>`;
  }

  _tplPerfil() {
    const t = this.t;
    const u = this.usuario;
    const pest = ['perfil', 'preferencias', 'seguridad', 'actividad'];
    let panel = '';
    if (this.pestana === 'perfil') panel = this._tplPanelPerfil(u);
    else if (this.pestana === 'preferencias') panel = this._tplPanelPreferencias();
    else if (this.pestana === 'seguridad') panel = this._tplPanelSeguridad(u);
    else panel = this._tplPanelActividad(u);
    const lista = this._lista && this._lista.usuarioId === u.id ? this._lista : null;
    const pedidos = lista ? `<span class="chip pedidos" data-pedidos title="${lista.ultimoPedidoId ? esc(t.ultimoPedido(lista.ultimoPedidoId)) : ''}">${esc(t.nPedidos(lista.totalPedidos))}</span>` : '';
    return `
      <div class="perfil-cab">
        <div class="avatar-grande">
          <img alt="${esc(t.fotoDe(u.nombre))}" src="${esc(fotoUsuario(u))}">
          <button type="button" class="camara" data-a="foto" aria-label="${esc(t.cambiarFoto)}">${ICONO_CAMARA}</button>
          <input type="file" accept="image/*" hidden data-archivo>
        </div>
        <div><h3>${esc(u.nombre)} ${pedidos}</h3><p>${esc(u.email)}</p>
          <div class="metodos">${u.metodos.map((m) => `<span class="chip">${esc(t.metodo[m] || m)}${m === u.metodoSesion ? ` · ${esc(t.estaSesion)}` : ''}</span>`).join('')}</div></div>
      </div>
      <div class="pestanas cuatro" role="tablist">
        ${pest.map((p) => `<button class="pestana" role="tab" type="button" data-pest="${p}" aria-selected="${this.pestana === p}">${esc(t.pest[p])}</button>`).join('')}
      </div>
      ${panel}
      <div class="mensaje" role="alert" data-msg></div>
      <div class="zona"><button type="button" class="boton secundario" data-a="salir">${esc(t.cerrarSesion)}</button></div>`;
  }

  _tplPanelPerfil(u) {
    const t = this.t;
    return `<form data-form="perfil" novalidate>
      <label for="pn">${esc(t.nombreVisible)}</label>
      <input id="pn" name="nombre" type="text" autocomplete="name" value="${esc(u.nombre)}">
      <p class="ayuda">${esc(t.nombreAyuda)}</p>
      <div class="dos"><button type="submit" class="boton primario" style="margin-top:0">${esc(t.guardar)}</button>
      <button type="button" class="boton secundario" data-a="quitar-foto" ${u.foto ? '' : 'disabled'}>${esc(t.quitarFoto)}</button></div>
      ${this._tplVisto(false)}
      <p class="ayuda">${esc(t.creada(fechaCorta(u.creado, this.prefs.idioma)))}</p></form>`;
  }

  _tplPanelPreferencias() {
    const t = this.t;
    return `<div class="prefs" data-prefs>
      <fieldset><legend>${esc(t.idioma)}</legend>
        <div class="opciones">${IDIOMAS.map((i) => `<label class="opcion"><input type="radio" name="idioma" value="${i.codigo}" ${this.prefs.idioma === i.codigo ? 'checked' : ''}><span>${esc(i.nombre)}</span></label>`).join('')}</div>
      </fieldset>
      <fieldset><legend>${esc(t.densidad)}</legend>
        <div class="opciones">${['comoda', 'compacta'].map((d) => `<label class="opcion"><input type="radio" name="densidad" value="${d}" ${this.prefs.densidad === d ? 'checked' : ''}><span>${esc(t[d])}</span></label>`).join('')}</div>
      </fieldset>
      <p class="ayuda">${esc(t.prefAyuda)}</p></div>`;
  }

  _tplPanelSeguridad(u) {
    const t = this.t;
    const cambio = `<form data-form="clave" novalidate>
      ${u.tienePassword ? `<label for="ca">${esc(t.claveActual)}</label><input id="ca" name="actual" type="password" autocomplete="current-password">` : `<p class="ayuda">${esc(t.soloGoogle)}</p>`}
      <label for="cn">${esc(u.tienePassword ? t.claveNueva : t.crearClave)}</label>
      <input id="cn" name="nueva" type="password" autocomplete="new-password">
      <div class="medidor" data-p="0" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div class="etiqueta-fuerza"><span data-fuerza>${esc(t.muyDebil)}</span><span data-consejo></span></div>
      <button type="submit" class="boton primario">${esc(u.tienePassword ? t.cambiarClave : t.anadirClave)}</button></form>`;
    const borrar = this.confirmarBorrado
      ? `<div class="mensaje error" style="display:block"><b>${esc(t.eliminarQ)}</b> ${esc(t.eliminarTxt)}
          <div class="dos"><button type="button" class="boton secundario" data-a="no-borrar">${esc(t.cancelar)}</button><button type="button" class="boton peligro" data-a="si-borrar">${esc(t.siEliminar)}</button></div></div>`
      : `<button type="button" class="boton peligro" data-a="borrar">${esc(t.eliminar)}</button>`;
    return `${cambio}<div class="zona"><h4>${esc(t.peligro)}</h4>${borrar}</div>`;
  }

  _tplPanelActividad(u) {
    const t = this.t;
    const filas = store.actividad(u.id);
    if (!filas.length) return `<p class="ayuda">${esc(t.sinActividad)}</p>`;
    return `<ul class="lista">${filas.map((f) => {
      const clase = f.evento.startsWith('cierre') ? 'salida' : f.evento.startsWith('cambio') ? 'cambio' : '';
      return `<li><span class="punto ${clase}"></span><div><b>${esc(f.evento[0].toUpperCase() + f.evento.slice(1))}</b><small>${esc(t.metodo[f.metodo] || f.metodo)} · ${esc(f.dispositivo)} · ${esc(fechaCorta(f.t, this.prefs.idioma))}</small></div></li>`;
    }).join('')}</ul>`;
  }

  /* ---------------------------------- Lógica --------------------------------- */

  $(sel) {
    return this.shadowRoot.querySelector(sel);
  }

  _mensaje(texto, tipo = 'error', ambito = null) {
    const caja = (ambito && ambito.querySelector('[data-msg]')) || this.$('[data-msg]');
    if (!caja) return;
    caja.className = `mensaje ${tipo}`;
    caja.textContent = texto || '';
  }

  _entrar(usuario) {
    this.usuario = store.sesionActual() || usuario;
    this.vista = 'perfil';
    this.pestana = 'perfil';
    this.demoGoogle = false;
    this.render();
    this._emitir();
  }

  _enlazar() {
    const sr = this.shadowRoot;
    sr.querySelectorAll('[data-vista]').forEach((b) => b.addEventListener('click', () => { this.vista = b.dataset.vista; this.demoGoogle = false; this.render(); }));
    sr.querySelectorAll('[data-pest]').forEach((b) => b.addEventListener('click', () => { this.pestana = b.dataset.pest; this.confirmarBorrado = false; this.render(); }));
    sr.querySelectorAll('[data-idioma]').forEach((b) => b.addEventListener('click', () => this.cambiarPreferencias({ idioma: b.dataset.idioma })));
    sr.querySelectorAll('[data-densidad]').forEach((b) => b.addEventListener('click', () => this.cambiarPreferencias({ densidad: b.dataset.densidad })));
    sr.querySelectorAll('[data-prefs] input[type=radio]').forEach((r) => r.addEventListener('change', () => this.cambiarPreferencias({ [r.name]: r.value })));

    const acciones = {
      ver: (b) => {
        const campo = this.$('#clave');
        const oculto = campo.type === 'password';
        campo.type = oculto ? 'text' : 'password';
        b.textContent = oculto ? this.t.ocultar : this.t.mostrar;
        b.setAttribute('aria-pressed', String(oculto));
      },
      rapido: async (b) => {
        b.disabled = true;
        try {
          this._entrar(await store.iniciarRapido(true));
        } catch (e) {
          b.disabled = false;
          this._mensaje(e.message);
        }
      },
      olvidar: () => { store.olvidarUltimo(); this.render(); },
      google: () => { this.demoGoogle = true; this.render(); const i = this.$('#gnombre'); if (i) i.focus(); },
      'cancelar-demo': () => { this.demoGoogle = false; this.render(); },
      foto: () => this.$('[data-archivo]').click(),
      'quitar-foto': () => {
        this.usuario = store.actualizarPerfil(this.usuario.id, { foto: null });
        this.usuario = store.sesionActual();
        this.render();
        this._mensaje('Foto eliminada.', 'ok');
      },
      salir: () => { store.cerrar(); this.usuario = null; this._lista = null; this.vista = 'login'; this.render(); this._emitir(); },
      borrar: () => { this.confirmarBorrado = true; this.render(); },
      'no-borrar': () => { this.confirmarBorrado = false; this.render(); },
      'si-borrar': () => { store.eliminarCuenta(this.usuario.id); this.usuario = null; this.vista = 'login'; this.confirmarBorrado = false; this.render(); this._emitir(); },
    };
    sr.querySelectorAll('[data-a]').forEach((b) => {
      const f = acciones[b.dataset.a];
      if (f) b.addEventListener('click', () => f(b));
    });

    const archivo = this.$('[data-archivo]');
    if (archivo) archivo.addEventListener('change', () => this._subirFoto(archivo));

    sr.querySelectorAll('input[name=clave], input[name=nueva]').forEach((c) => c.addEventListener('input', () => this._medidor(c)));
    sr.querySelectorAll('form[data-form]').forEach((f) => f.addEventListener('submit', (e) => { e.preventDefault(); this._enviar(f); }));

    if (this.clientId && !this.usuario && this.$('#gbtn')) this._montarGoogle();
  }

  _medidor(campo) {
    const f = fortaleza(campo.value);
    const form = campo.closest('form');
    const m = form.querySelector('.medidor');
    if (!m) return;
    m.dataset.p = String(campo.value ? Math.max(1, f.puntos) : 0);
    form.querySelector('[data-fuerza]').textContent = campo.value ? f.etiqueta : this.t.muyDebil;
    form.querySelector('[data-consejo]').textContent = campo.value && f.consejos[0] ? f.consejos[0] : '';
  }

  async _subirFoto(input) {
    const f = input.files && input.files[0];
    if (!f) return;
    try {
      const foto = await procesarFoto(f);
      store.actualizarPerfil(this.usuario.id, { foto });
      this.usuario = store.sesionActual();
      this.render();
      this._mensaje('Foto actualizada.', 'ok');
    } catch (err) {
      this._mensaje(err.message);
    }
  }

  async _montarGoogle() {
    try {
      const gid = await cargarGoogle(this.shadowRoot);
      gid.initialize({
        client_id: this.clientId,
        callback: (resp) => {
          const perfil = perfilDesdeCredencial(resp);
          if (!perfil) return this._mensaje('Google no devolvió un perfil válido.');
          try {
            this._entrar(store.iniciarConGoogle(perfil, true));
          } catch (e) {
            this._mensaje(e.message);
          }
        },
      });
      const destino = this.$('#gbtn');
      if (destino) gid.renderButton(destino, { theme: 'outline', size: 'large', text: this.vista === 'registro' ? 'signup_with' : 'continue_with', width: 300, locale: this.prefs.idioma });
    } catch (e) {
      this._mensaje(e.message, 'aviso');
    }
  }

  async _enviar(form) {
    const tipo = form.dataset.form;
    const datos = Object.fromEntries(new FormData(form).entries());
    const boton = form.querySelector('button[type=submit]');
    const recordar = form.querySelector('input[name=recordar]') ? form.querySelector('input[name=recordar]').checked : true;
    const bloquear = (v) => { if (boton) { boton.disabled = v; } };
    this._mensaje('', 'error', form);
    try {
      bloquear(true);
      if (tipo === 'login') {
        if (!emailValido(datos.email)) throw new Error('Escribe un correo válido.');
        this._entrar(await store.iniciar({ email: datos.email, password: datos.clave, recordar }));
      } else if (tipo === 'registro') {
        this._entrar(await store.registrar({ nombre: datos.nombre, email: datos.email, password: datos.clave, recordar }));
      } else if (tipo === 'demo-google') {
        this._entrar(store.iniciarConGoogle({ email: datos.email, nombre: datos.nombre, demo: true }, true));
      } else if (tipo === 'perfil') {
        store.actualizarPerfil(this.usuario.id, { nombre: datos.nombre });
        this.usuario = store.sesionActual();
        this.render();
        this._mensaje('Cambios guardados.', 'ok');
        this._emitir();
      } else if (tipo === 'clave') {
        await store.cambiarPassword(this.usuario.id, { actual: datos.actual, nueva: datos.nueva });
        this.usuario = store.sesionActual();
        this.render();
        this._mensaje('Contraseña actualizada.', 'ok');
      }
    } catch (e) {
      bloquear(false);
      this._mensaje(e.message, 'error', form);
    }
  }
}

export { avatarGenerado };
