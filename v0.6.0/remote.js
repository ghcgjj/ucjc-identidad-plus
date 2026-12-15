const t = {
  ink: "var(--ucjc-ink, #1a242c)",
  muted: "var(--ucjc-muted, #5a6a76)",
  fog: "var(--ucjc-fog, #f3f6f4)",
  mist: "var(--ucjc-mist, #e6ece8)",
  panel: "var(--ucjc-panel, #fbfcfb)",
  brand: "var(--ucjc-brand, #0b3d4a)",
  bright: "var(--ucjc-brand-bright, #146b7a)",
  leaf: "var(--ucjc-leaf, #2f6f4e)",
  warn: "var(--ucjc-warn, #8a3a3a)",
  sans: 'var(--ucjc-font-sans, "Segoe UI", sans-serif)',
  display: "var(--ucjc-font-display, Georgia, serif)",
  radius: "var(--ucjc-radius, 6px)",
  space: "var(--ucjc-space, 0.75rem)",
  ease: "var(--ucjc-ease, cubic-bezier(.2, .8, .2, 1))"
};
t.edge = `var(--ucjc-edge, color-mix(in srgb, ${t.brand} 14%, transparent))`;
const c = (o, e) => `color-mix(in srgb, ${o} ${e}%, transparent)`, h = (o, e, a) => `color-mix(in srgb, ${o} ${e}%, ${a})`, s = (o) => `calc(${t.space} * ${o})`, P = (o) => `calc(${t.radius} * ${o})`, re = `
:host {
  display:block; width:100%; min-width:0; contain:inline-size;
  color:${t.ink}; font-family:${t.sans}; font-size:15px; line-height:1.5;
  --bg:${t.fog}; --card:${t.panel}; --texto:${t.ink}; --suave:${t.muted}; --linea:${t.edge};
  --primario:${t.brand}; --primario-2:${t.bright}; --primario-txt:${t.panel};
}
* { box-sizing:border-box; }
[hidden] { display:none; }
button { font:inherit; }
code { font-size:.85em; background:${c(t.brand, 8)}; padding:1px 5px; border-radius:${t.radius}; }

/* ------------------------------------------------------------------ marco a dos columnas */
.marco { container-type:inline-size; container-name:ident; position:relative; overflow:hidden; border-radius:${P(2)};
  background:linear-gradient(150deg, ${t.brand}, ${h(t.brand, 70, t.bright)} 55%, ${h(t.bright, 80, t.leaf)}); padding:${s(2.5)}; }
.marco::before, .marco::after { content:""; position:absolute; border-radius:50%; pointer-events:none; }
.marco::before { width:520px; height:520px; right:-160px; top:-220px; border:1px solid ${c(t.panel, 14)}; box-shadow:0 0 0 60px ${c(t.panel, 4)}, 0 0 0 140px ${c(t.panel, 3)}; }
.marco::after { width:280px; height:280px; left:-90px; bottom:-120px; background:radial-gradient(closest-side, ${c(t.bright, 55)}, transparent); }
.rejilla { position:relative; z-index:1; display:grid; grid-template-columns:minmax(0, 1fr) minmax(300px, 440px); gap:${s(3)}; align-items:center; max-width:1040px; margin:0 auto; }
.lado { color:${t.panel}; padding:${s(1)} 0; min-width:0; }
.lado .sello { display:inline-flex; align-items:center; gap:${s(0.6)}; font-size:.72rem; font-weight:700; letter-spacing:.16em; text-transform:uppercase; color:${c(t.panel, 80)}; }
.lado .sello i { display:grid; place-items:center; width:30px; height:30px; border-radius:${t.radius}; background:${c(t.panel, 14)}; border:1px solid ${c(t.panel, 25)}; font-style:normal; }
.lado h1 { margin:${s(1.2)} 0 ${s(0.8)}; font-family:${t.display}; font-weight:800; font-size:clamp(2rem, 4vw, 3rem); line-height:1.02; letter-spacing:-.02em; }
.lado h1 em { overflow-wrap:anywhere; font-style:italic; font-weight:500; color:${h(t.bright, 35, t.panel)}; }
.lado h1.largo { font-size:clamp(1.4rem, 2.6vw, 2rem); }
.lado p { margin:0 0 ${s(1.6)}; color:${c(t.panel, 78)}; max-width:38ch; }
.ventajas { list-style:none; margin:0; padding:0; display:grid; gap:${s(0.7)}; }
.ventajas li { display:flex; gap:${s(0.7)}; align-items:flex-start; font-size:.9rem; color:${c(t.panel, 88)}; }
.ventajas li i { flex:none; width:22px; height:22px; border-radius:50%; display:grid; place-items:center; background:${c(t.panel, 14)}; border:1px solid ${c(t.panel, 28)}; font-style:normal; font-size:.72rem; }

/* ------------------------------------------------------------------ tarjeta */
.tarjeta { background:${t.panel}; border:1px solid ${c(t.panel, 60)}; border-radius:${P(2)}; box-shadow:0 30px 80px -30px ${c(t.ink, 55)}; overflow:hidden; animation:entra .6s ${t.ease} both; }
@keyframes entra { from { opacity:0; transform:translateY(14px) scale(.985); } }
.cabecera { padding:${s(2)} ${s(2.2)} ${s(0.6)}; }
.cabecera h2 { margin:0 0 2px; font-family:${t.display}; font-weight:800; font-size:1.7rem; letter-spacing:-.02em; color:${t.brand}; }
.cabecera p { margin:0; color:${t.muted}; font-size:.9rem; }
.marca { display:none; }
.cuerpo { padding:${s(1.2)} ${s(2.2)} ${s(2.2)}; }

/* ------------------------------------------------------------------ inicio rápido */
.rapido { position:relative; display:grid; grid-template-columns:auto 1fr; gap:${s(0.4)} ${s(0.9)}; align-items:center; padding:${s(1.1)}; margin-bottom:${s(1.4)};
  border:1px solid ${c(t.leaf, 35)}; border-radius:${P(1.5)}; background:${h(t.leaf, 8, t.panel)}; }
.rapido .icono { grid-row:span 2; width:40px; height:40px; border-radius:${t.radius}; display:grid; place-items:center; background:${t.leaf}; color:${t.panel}; font-size:1.1rem; }
.rapido b { font-size:.92rem; color:${h(t.leaf, 80, t.ink)}; }
.rapido small { color:${t.muted}; font-size:.78rem; line-height:1.35; word-break:break-word; }
.rapido .boton { grid-column:1 / -1; margin-top:${s(0.6)}; background:${t.leaf}; border-color:${t.leaf}; color:${t.panel}; }
.rapido .boton:hover:not([disabled]) { background:${h(t.leaf, 85, t.ink)}; }
.rapido .cuenta { grid-column:1 / -1; font-size:.72rem; color:${t.muted}; text-align:center; letter-spacing:.02em; }
.rapido .cuenta strong { color:${t.ink}; letter-spacing:.04em; }

/* ------------------------------------------------------------------ pestañas y formularios */
.pestanas { position:relative; display:grid; grid-template-columns:1fr 1fr; gap:2px; padding:3px; background:${t.mist}; border-radius:${P(1.5)}; margin-bottom:${s(1.4)}; }
.pestanas.tres { grid-template-columns:repeat(3, 1fr); }
.pestana { font-weight:600; font-size:.88rem; padding:${s(0.65)} ${s(0.6)}; border:0; background:transparent; color:${t.muted}; border-radius:${t.radius}; cursor:pointer; transition:background .25s ${t.ease}, color .25s, box-shadow .25s; }
.pestana[aria-selected="true"] { background:${t.panel}; color:${t.brand}; box-shadow:0 1px 4px ${c(t.ink, 14)}; }
.pestana:hover { color:${t.brand}; }
label { display:block; font-weight:600; font-size:.84rem; margin:${s(1.1)} 0 ${s(0.45)}; color:${t.ink}; }
.fila-etiqueta { display:flex; align-items:center; justify-content:space-between; gap:${s(0.6)}; }
input[type=text], input[type=email], input[type=password] {
  width:100%; font:inherit; color:${t.ink}; background:${t.fog}; border:1px solid ${t.edge}; border-radius:${t.radius};
  padding:${s(0.95)} ${s(1.05)}; outline:none; transition:border-color .2s, box-shadow .2s, background .2s;
}
input::placeholder { color:${c(t.muted, 70)}; }
input:focus-visible { background:${t.panel}; border-color:${t.bright}; box-shadow:0 0 0 4px ${c(t.bright, 16)}; }
input[aria-invalid="true"] { border-color:${t.warn}; box-shadow:0 0 0 4px ${c(t.warn, 12)}; }
.campo-clave { position:relative; }
.campo-clave input { padding-right:84px; }
.ojo { position:absolute; right:6px; top:50%; transform:translateY(-50%); font-size:.78rem; font-weight:700; color:${t.bright}; background:transparent; border:0; padding:${s(0.45)} ${s(0.65)}; border-radius:${t.radius}; cursor:pointer; }
.ojo:hover { background:${t.mist}; }
.boton { width:100%; display:inline-flex; align-items:center; justify-content:center; gap:${s(0.7)}; font-weight:600; font-size:.95rem; padding:${s(0.95)} ${s(1.3)}; border-radius:${t.radius}; border:1px solid transparent; cursor:pointer; transition:transform .1s, background .2s ${t.ease}, border-color .2s, box-shadow .2s; }
.boton:active { transform:translateY(1px); }
.boton:focus-visible, .pestana:focus-visible, .ojo:focus-visible, .enlace:focus-visible, .camara:focus-visible { outline:2px solid ${t.bright}; outline-offset:2px; }
.boton[disabled] { opacity:.6; cursor:progress; }
.primario { background:${t.brand}; color:${t.panel}; border-color:${t.brand}; margin-top:${s(1.4)}; box-shadow:0 10px 24px -14px ${c(t.brand, 80)}; }
.primario:hover:not([disabled]) { background:${t.bright}; border-color:${t.bright}; }
.secundario { background:${t.panel}; color:${t.ink}; border-color:${t.edge}; }
.secundario:hover:not([disabled]) { border-color:${t.bright}; background:${t.fog}; }
.peligro { background:${h(t.warn, 10, t.panel)}; color:${t.warn}; border-color:${c(t.warn, 30)}; }
.peligro:hover:not([disabled]) { background:${t.warn}; color:${t.panel}; }
.google { position:relative; }
.google svg { color:${t.ink}; }
.chip { display:inline-block; font-size:.68rem; font-weight:700; letter-spacing:.02em; padding:2px ${s(0.55)}; border-radius:${t.radius}; background:${h(t.leaf, 12, t.panel)}; color:${t.leaf}; border:1px solid ${c(t.leaf, 30)}; white-space:nowrap; }
.google .chip { position:absolute; right:10px; top:50%; transform:translateY(-50%); }
.separador { display:flex; align-items:center; gap:${t.space}; color:${t.muted}; font-size:.78rem; margin:${s(1.4)} 0 ${s(0.2)}; }
.separador::before, .separador::after { content:""; flex:1; height:1px; background:${t.edge}; }
.bienvenida { display:flex; align-items:center; gap:${t.space}; padding:${s(0.8)} ${s(1)}; border:1px solid ${t.edge}; border-radius:${P(1.5)}; background:${t.fog}; margin-bottom:${s(1.2)}; }
.bienvenida img { width:44px; height:44px; border-radius:50%; object-fit:cover; }
.bienvenida .txt { flex:1; min-width:0; }
.bienvenida b, .bienvenida small { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.bienvenida small { color:${t.muted}; }
.enlace { font-size:.84rem; color:${t.bright}; background:none; border:0; padding:2px 0; cursor:pointer; text-decoration:underline; text-underline-offset:3px; }
.mensaje { margin-top:${s(1)}; padding:${s(0.75)} ${s(1)}; border-radius:${t.radius}; font-size:.86rem; }
.mensaje.error { background:${h(t.warn, 10, t.panel)}; color:${t.warn}; border:1px solid ${c(t.warn, 25)}; }
.mensaje.ok { background:${h(t.leaf, 10, t.panel)}; color:${t.leaf}; border:1px solid ${c(t.leaf, 25)}; }
.mensaje.aviso { background:${h(t.bright, 8, t.panel)}; color:${t.brand}; border:1px solid ${c(t.bright, 25)}; }
.mensaje:empty { display:none; }
.ayuda { color:${t.muted}; font-size:.78rem; margin:${s(0.45)} 0 0; }
.nota { margin:${s(0.5)} 0 0; font-size:.74rem; color:${t.muted}; text-align:center; }
.medidor { display:grid; grid-template-columns:repeat(4, 1fr); gap:5px; margin-top:${s(0.6)}; }
.medidor i { height:5px; border-radius:${t.radius}; background:${t.mist}; transition:background .25s; }
.medidor[data-p="1"] i:nth-child(-n+1) { background:${t.warn}; }
.medidor[data-p="2"] i:nth-child(-n+2) { background:${h(t.warn, 55, t.leaf)}; }
.medidor[data-p="3"] i:nth-child(-n+3) { background:${h(t.leaf, 70, t.bright)}; }
.medidor[data-p="4"] i:nth-child(-n+4) { background:${t.leaf}; }
.etiqueta-fuerza { display:flex; justify-content:space-between; font-size:.76rem; color:${t.muted}; margin-top:${s(0.35)}; }
.recordar { display:flex; align-items:center; gap:${s(0.6)}; margin-top:${s(1.1)}; font-size:.86rem; font-weight:500; }
.recordar input { width:17px; height:17px; accent-color:${t.brand}; margin:0; }

/* ------------------------------------------------------------------ perfil */
.perfil-cab { display:flex; align-items:center; gap:${s(1.3)}; margin-bottom:${s(1.3)}; }
.avatar-grande { position:relative; width:84px; height:84px; flex:none; }
.avatar-grande img { width:84px; height:84px; border-radius:50%; object-fit:cover; border:3px solid ${t.panel}; box-shadow:0 0 0 2px ${t.bright}; }
.camara { position:absolute; right:-4px; bottom:-4px; width:32px; height:32px; border-radius:50%; border:2px solid ${t.panel}; background:${t.brand}; color:${t.panel}; cursor:pointer; display:grid; place-items:center; padding:0; transition:background .2s; }
.camara:hover { background:${t.bright}; }
.perfil-cab h3 { margin:0; font-family:${t.display}; font-weight:700; font-size:1.3rem; color:${t.brand}; word-break:break-word; }
.perfil-cab p { margin:2px 0 6px; color:${t.muted}; font-size:.86rem; word-break:break-all; }
.metodos { display:flex; gap:6px; flex-wrap:wrap; }
.metodos .chip { background:${t.fog}; color:${t.muted}; border-color:${t.edge}; }
.lista { list-style:none; margin:0; padding:0; }
.lista li { display:flex; gap:${t.space}; padding:${s(0.75)} 0; border-bottom:1px solid ${t.mist}; }
.lista li:last-child { border-bottom:0; }
.punto { width:10px; height:10px; border-radius:50%; background:${t.bright}; margin-top:6px; flex:none; box-shadow:0 0 0 3px ${c(t.bright, 15)}; }
.punto.salida { background:${t.muted}; box-shadow:0 0 0 3px ${c(t.muted, 15)}; }
.punto.cambio { background:${t.leaf}; box-shadow:0 0 0 3px ${c(t.leaf, 15)}; }
.lista b { display:block; font-size:.88rem; }
.lista small { color:${t.muted}; }
.dos { display:grid; gap:${s(0.7)}; grid-template-columns:1fr 1fr; margin-top:${s(1.1)}; }
.dos .boton { margin:0; }
.zona { margin-top:${s(1.6)}; padding-top:${s(1.2)}; border-top:1px dashed ${t.edge}; }
.zona h4 { margin:0 0 ${s(0.6)}; font-size:.78rem; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:${t.muted}; }
.demo { background:${h(t.bright, 7, t.panel)}; color:${t.ink}; border:1px solid ${c(t.bright, 22)}; border-radius:${t.radius}; padding:${s(0.8)} ${s(1)}; font-size:.82rem; margin-top:${t.space}; }
.cargando { display:inline-block; width:16px; height:16px; border:2.5px solid currentColor; border-right-color:transparent; border-radius:50%; animation:gira .7s linear infinite; }
@keyframes gira { to { transform:rotate(360deg); } }
.solo-lectores { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }

/* ------------------------------------------------------------------ contratos del 09/12 */
.cab-fila { display:flex; justify-content:space-between; align-items:flex-start; gap:${s(0.8)}; flex-wrap:wrap; }
.ajustes { display:flex; gap:${s(0.4)}; flex-wrap:wrap; }
.seg { display:inline-flex; padding:2px; gap:2px; background:${t.mist}; border-radius:${t.radius}; }
.seg button { display:grid; place-items:center; min-width:34px; min-height:30px; padding:0 ${s(0.5)}; border:0; border-radius:calc(${t.radius} - 1px); background:transparent; color:${t.muted}; font-size:.72rem; font-weight:700; letter-spacing:.06em; cursor:pointer; transition:background .2s, color .2s; }
.seg button:hover { color:${t.brand}; }
.seg button[aria-pressed="true"] { background:${t.panel}; color:${t.brand}; box-shadow:0 1px 3px ${c(t.ink, 14)}; }
.seg button:focus-visible { outline:2px solid ${t.bright}; outline-offset:1px; }
.aviso-ucjc { display:flex; align-items:center; gap:${s(0.7)}; padding:${s(0.75)} ${s(1)}; margin-bottom:${s(1.2)}; border-radius:${t.radius}; font-size:.86rem; line-height:1.35;
  background:${h(t.bright, 8, t.panel)}; color:${t.brand}; border:1px solid ${c(t.bright, 28)}; animation:entra .4s ${t.ease} both; }
.aviso-ucjc svg { flex:none; }
.aviso-ucjc.fuerte { background:${h(t.warn, 9, t.panel)}; color:${h(t.warn, 85, t.ink)}; border-color:${c(t.warn, 30)}; font-weight:600; }
.aviso-ucjc.pago .pulso { flex:none; width:10px; height:10px; border-radius:50%; background:currentColor; animation:pulso 1.4s infinite; }
@keyframes pulso { 0% { box-shadow:0 0 0 0 ${c(t.warn, 45)}; } 70% { box-shadow:0 0 0 9px ${c(t.warn, 0)}; } 100% { box-shadow:0 0 0 0 ${c(t.warn, 0)}; } }
.visto { display:grid; grid-template-columns:auto 1fr; gap:0 ${s(0.6)}; align-items:baseline; margin-top:${s(1)}; padding:${s(0.7)} ${s(0.9)}; border-radius:${t.radius}; border:1px dashed ${t.edge}; background:${t.fog}; font-size:.84rem; }
.visto .visto-eti { grid-row:span 2; font-size:.64rem; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:${t.muted}; }
.visto b { color:${t.brand}; overflow-wrap:anywhere; } .visto span:not(.visto-eti) { color:${t.muted}; font-variant-numeric:tabular-nums; }
.visto.en-lado { margin-top:${s(1.6)}; max-width:38ch; background:${c(t.panel, 10)}; border:1px solid ${c(t.panel, 25)}; color:${t.panel}; }
.visto.en-lado .visto-eti { color:${c(t.panel, 70)}; } .visto.en-lado b { color:${t.panel}; } .visto.en-lado span:not(.visto-eti) { color:${c(t.panel, 80)}; }
.chip.pedidos { vertical-align:middle; margin-left:${s(0.3)}; background:${h(t.bright, 12, t.panel)}; color:${t.brand}; border-color:${c(t.bright, 30)}; font-family:${t.sans}; }
.pestanas.cuatro { grid-template-columns:repeat(4, 1fr); }
.prefs fieldset { border:0; padding:0; margin:0 0 ${s(1.1)}; }
.prefs legend { font-size:.78rem; font-weight:700; color:${t.ink}; margin-bottom:${s(0.45)}; padding:0; }
.opciones { display:grid; grid-template-columns:1fr 1fr; gap:${s(0.5)}; }
.opcion { display:flex; align-items:center; gap:${s(0.5)}; padding:${s(0.7)} ${s(0.8)}; border:1px solid ${t.edge}; border-radius:${t.radius}; cursor:pointer; font-size:.88rem; transition:border-color .2s, background .2s; margin:0; }
.opcion:hover { border-color:${t.bright}; }
.opcion:has(input:checked) { border-color:${t.brand}; background:${h(t.bright, 7, t.panel)}; color:${t.brand}; font-weight:600; }
.opcion input { accent-color:${t.brand}; margin:0; }
/* Densidad compacta (preferencias-cambiadas@1) */
:host([data-compacta]) .marco { padding:${s(1.2)}; }
:host([data-compacta]) .rejilla { gap:${s(1.4)}; }
:host([data-compacta]) .cabecera { padding:${s(1.2)} ${s(1.4)} ${s(0.4)}; }
:host([data-compacta]) .cuerpo { padding:${s(0.8)} ${s(1.4)} ${s(1.4)}; }
:host([data-compacta]) .lado h1 { font-size:clamp(1.6rem, 3vw, 2.2rem); margin:${s(0.8)} 0 ${s(0.5)}; }
:host([data-compacta]) .ventajas { gap:${s(0.35)}; }
:host([data-compacta]) .rapido { padding:${s(0.7)}; margin-bottom:${s(0.9)}; }
:host([data-compacta]) .pestanas { margin-bottom:${s(0.9)}; }

/* ------------------------------------------------------------------ adaptable al hueco */
@container ident (max-width:780px) {
  .rejilla { grid-template-columns:1fr; gap:${s(1.6)}; }
  .lado { text-align:center; } .lado p { margin-left:auto; margin-right:auto; } .ventajas { display:none; }
  .tarjeta { max-width:460px; width:100%; margin:0 auto; }
}
@container ident (max-width:440px) {
  .marco { padding:${s(1)}; } .cuerpo { padding:${s(1)} ${s(1.2)} ${s(1.5)}; } .cabecera { padding:${s(1.4)} ${s(1.2)} ${s(0.4)}; }
  .dos { grid-template-columns:1fr; } .pestanas.cuatro { grid-template-columns:repeat(2, 1fr); } .opciones { grid-template-columns:1fr; } .lado h1 { font-size:1.8rem; }
}
/* Movimiento reducido sin forzar: selector más específico, al final. */
.marco.reducido *, .marco.reducido *::before, .marco.reducido *::after { animation:none; transition:none; }
`, F = "ucjc-identidad:usuarios", b = "ucjc-identidad:sesion", k = "ucjc-identidad:ultimo", G = "ucjc-identidad:intentos", se = 15e4, ne = 5, de = 5 * 60 * 1e3, le = 30 * 1e3, ce = 7 * 24 * 60 * 60 * 1e3, N = /* @__PURE__ */ new Map();
function w(o, e) {
  try {
    const a = o.getItem(e);
    return a == null ? null : JSON.parse(a);
  } catch {
    return N.has(e) ? N.get(e) : null;
  }
}
function E(o, e, a) {
  try {
    o.setItem(e, JSON.stringify(a));
  } catch {
    N.set(e, a);
  }
}
function f(o, e) {
  try {
    o.removeItem(e);
  } catch {
    N.delete(e);
  }
}
const m = () => globalThis.localStorage, C = () => globalThis.sessionStorage, ue = new TextEncoder();
function Y(o) {
  let e = "";
  return o.forEach((a) => e += String.fromCharCode(a)), btoa(e);
}
function pe(o) {
  return Uint8Array.from(atob(o), (e) => e.charCodeAt(0));
}
async function A(o, e) {
  const a = e ? pe(e) : crypto.getRandomValues(new Uint8Array(16)), i = await crypto.subtle.importKey("raw", ue.encode(o), "PBKDF2", !1, ["deriveBits"]), r = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: a, iterations: se, hash: "SHA-256" },
    i,
    256
  );
  return { salt: Y(a), hash: Y(new Uint8Array(r)) };
}
function J(o, e) {
  if (o.length !== e.length) return !1;
  let a = 0;
  for (let i = 0; i < o.length; i++) a |= o.charCodeAt(i) ^ e.charCodeAt(i);
  return a === 0;
}
function O(o) {
  return String(o || "").trim().toLowerCase();
}
function T(o) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(O(o));
}
const me = /* @__PURE__ */ new Set([
  "12345678",
  "password",
  "contraseña",
  "qwertyui",
  "11111111",
  "iloveyou",
  "123456789",
  "abcd1234",
  "password1",
  "admin123",
  "letmein1",
  "ucjc1234"
]);
function V(o) {
  const e = String(o || ""), a = [];
  let i = 0;
  return e.length >= 8 ? i++ : a.push("Usa al menos 8 caracteres"), e.length >= 12 && i++, /[a-z]/.test(e) && /[A-Z]/.test(e) ? i++ : a.push("Mezcla mayúsculas y minúsculas"), /\d/.test(e) && /[^A-Za-z0-9]/.test(e) ? i++ : a.push("Añade un número y un símbolo"), me.has(e.toLowerCase()) && (i = 0, a.unshift("Es una contraseña demasiado común")), i = Math.min(4, i), { puntos: i, etiqueta: ["Muy débil", "Débil", "Aceptable", "Buena", "Excelente"][e ? i : 0], consejos: a };
}
function R() {
  return "u-" + [...crypto.getRandomValues(new Uint8Array(6))].map((e) => e.toString(16).padStart(2, "0")).join("");
}
function he(o = "") {
  const e = /Edg\//.test(o) ? "Edge" : /Firefox\//.test(o) ? "Firefox" : /Chrome\//.test(o) ? "Chrome" : /Safari\//.test(o) ? "Safari" : "Navegador", a = /Windows/.test(o) ? "Windows" : /Android/.test(o) ? "Android" : /iPhone|iPad/.test(o) ? "iOS" : /Mac OS X/.test(o) ? "macOS" : /Linux/.test(o) ? "Linux" : "desconocido";
  return `${e} en ${a}`;
}
class ge extends Error {
}
const g = (o) => new ge(o);
function v() {
  return w(m(), F) || {};
}
function x(o) {
  E(m(), F, o);
}
function j(o) {
  if (!o) return null;
  const { salt: e, hash: a, ...i } = o;
  return { ...i, tienePassword: !!a };
}
function S(o, e, a) {
  const i = globalThis.navigator ? globalThis.navigator.userAgent : "";
  o.actividad = [{ t: (/* @__PURE__ */ new Date()).toISOString(), evento: e, metodo: a, dispositivo: he(i) }, ...o.actividad || []].slice(0, 20);
}
function te(o) {
  const e = w(m(), G) || {}, a = Date.now(), i = (e[o] || []).filter((r) => a - r < de);
  return { todos: e, lista: i, ahora: a };
}
function be(o) {
  const { lista: e, ahora: a } = te(o);
  if (e.length < ne) return 0;
  const i = e[e.length - 1] + le;
  return Math.max(0, Math.ceil((i - a) / 1e3));
}
function fe(o) {
  const { todos: e, lista: a, ahora: i } = te(o);
  e[o] = [...a, i], E(m(), G, e);
}
function H(o) {
  const e = w(m(), G) || {};
  delete e[o], E(m(), G, e);
}
function L(o, e, a) {
  const i = { userId: o.id, metodo: e, inicio: (/* @__PURE__ */ new Date()).toISOString(), recordar: !!a };
  f(m(), b), f(C(), b), E(a ? m() : C(), b, i), E(m(), k, {
    metodo: e,
    email: o.email,
    nombre: o.nombre,
    foto: o.foto || null
  });
}
const z = Object.freeze({
  nombre: "IDENTIDADBMEJORQUEIDENTIDADA",
  email: "identidadb@pruebas.ucjc.edu",
  password: "IdentidadB-Pruebas1!"
}), p = {
  /** Inicio rápido: crea la cuenta de pruebas si no existe y abre sesión sin pedir datos. */
  async iniciarRapido(o = !0) {
    const e = z.email, a = v();
    let i = a[e];
    if (!i || !i.hash) {
      const { salt: r, hash: d } = await A(z.password);
      i = {
        id: i ? i.id : R(),
        email: e,
        nombre: z.nombre,
        foto: i && i.foto || null,
        metodos: ["password"],
        salt: r,
        hash: d,
        creado: i ? i.creado : (/* @__PURE__ */ new Date()).toISOString(),
        actividad: i ? i.actividad || [] : [],
        cuentaPruebas: !0
      }, i.actividad.length || S(i, "registro", "password");
    }
    return H(e), S(i, "inicio de sesión", "password"), x({ ...a, [e]: i }), L(i, "password", o), j(i);
  },
  async registrar({ nombre: o, email: e, password: a, recordar: i = !0 }) {
    if (o = String(o || "").trim(), e = O(e), o.length < 2) throw g("Escribe tu nombre (mínimo 2 caracteres).");
    if (!T(e)) throw g("Escribe un correo válido.");
    if (V(a).puntos < 2 || String(a).length < 8)
      throw g("La contraseña es demasiado débil: usa al menos 8 caracteres y mezcla tipos.");
    const r = v();
    if (r[e]) throw g("Ya existe una cuenta con ese correo. Inicia sesión.");
    const { salt: d, hash: l } = await A(a), u = {
      id: R(),
      email: e,
      nombre: o,
      foto: null,
      metodos: ["password"],
      salt: d,
      hash: l,
      creado: (/* @__PURE__ */ new Date()).toISOString(),
      actividad: []
    };
    return S(u, "registro", "password"), r[e] = u, x(r), L(u, "password", i), j(u);
  },
  async iniciar({ email: o, password: e, recordar: a = !0 }) {
    if (o = O(o), !T(o)) throw g("Escribe un correo válido.");
    const i = be(o);
    if (i > 0) throw g(`Demasiados intentos. Espera ${i} s e inténtalo de nuevo.`);
    const r = v(), d = r[o], l = await A(String(e || ""), d && d.salt ? d.salt : void 0);
    if (!d || !d.hash || !J(l.hash, d.hash))
      throw fe(o), g("Correo o contraseña incorrectos.");
    return H(o), S(d, "inicio de sesión", "password"), x({ ...r, [o]: d }), L(d, "password", a), j(d);
  },
  /** Perfil ya verificado por Google (o simulación demo). */
  iniciarConGoogle({ email: o, nombre: e, foto: a = null, demo: i = !1 }, r = !0) {
    if (o = O(o), !T(o)) throw g("Google no devolvió un correo válido.");
    const d = v();
    let l = d[o];
    return l ? (l.metodos.includes("google") || l.metodos.push("google"), a && !l.foto && (l.foto = a), S(l, "inicio de sesión", "google")) : (l = {
      id: R(),
      email: o,
      nombre: String(e || o.split("@")[0]).trim(),
      foto: a || null,
      metodos: ["google"],
      creado: (/* @__PURE__ */ new Date()).toISOString(),
      actividad: [],
      demoGoogle: i
    }, S(l, "registro", "google")), d[o] = l, x(d), L(l, "google", r), j(l);
  },
  sesionActual() {
    const o = w(C(), b) || w(m(), b);
    if (!o) return null;
    if (o.recordar && Date.now() - Date.parse(o.inicio) > ce)
      return f(m(), b), null;
    const e = Object.values(v()).find((a) => a.id === o.userId);
    return e ? { ...j(e), metodoSesion: o.metodo, inicioSesion: o.inicio } : null;
  },
  cerrar() {
    const o = w(C(), b) || w(m(), b);
    if (o) {
      const e = v(), a = Object.values(e).find((i) => i.id === o.userId);
      a && (S(a, "cierre de sesión", o.metodo), x({ ...e, [a.email]: a }));
    }
    f(m(), b), f(C(), b);
  },
  ultimo() {
    return w(m(), k);
  },
  olvidarUltimo() {
    f(m(), k);
  },
  actualizarPerfil(o, { nombre: e, foto: a }) {
    const i = v(), r = Object.values(i).find((l) => l.id === o);
    if (!r) throw g("La cuenta ya no existe.");
    if (e !== void 0) {
      const l = String(e).trim();
      if (l.length < 2) throw g("El nombre debe tener al menos 2 caracteres.");
      r.nombre = l;
    }
    a !== void 0 && (r.foto = a), x({ ...i, [r.email]: r });
    const d = w(m(), k);
    return d && d.email === r.email && E(m(), k, { ...d, nombre: r.nombre, foto: r.foto || null }), j(r);
  },
  async cambiarPassword(o, { actual: e, nueva: a }) {
    const i = v(), r = Object.values(i).find((u) => u.id === o);
    if (!r) throw g("La cuenta ya no existe.");
    if (r.hash) {
      const u = await A(String(e || ""), r.salt);
      if (!J(u.hash, r.hash)) throw g("La contraseña actual no es correcta.");
    }
    if (String(a).length < 8 || V(a).puntos < 2)
      throw g("La contraseña nueva es demasiado débil.");
    const { salt: d, hash: l } = await A(a);
    return r.salt = d, r.hash = l, r.metodos.includes("password") || r.metodos.push("password"), S(r, "cambio de contraseña", "password"), x({ ...i, [r.email]: r }), j(r);
  },
  eliminarCuenta(o) {
    const e = v(), a = Object.values(e).find((i) => i.id === o);
    if (a) {
      delete e[a.email], x(e);
      const i = w(m(), k);
      i && i.email === a.email && f(m(), k);
    }
    f(m(), b), f(C(), b);
  },
  actividad(o) {
    const e = Object.values(v()).find((a) => a.id === o);
    return e ? e.actividad || [] : [];
  },
  /** Solo para tests y para el botón de restablecer de la demo. */
  _borrarTodo() {
    [F, b, k, G].forEach((o) => {
      f(m(), o), f(C(), o);
    });
  }
};
function $e(o) {
  let e = 0;
  for (let a = 0; a < o.length; a++) e = e * 31 + o.charCodeAt(a) >>> 0;
  return e;
}
function ve(o = "", e = "") {
  const a = String(o).trim().split(/\s+/).filter(Boolean);
  return a.length >= 2 ? (a[0][0] + a[a.length - 1][0]).toUpperCase() : a.length === 1 ? a[0].slice(0, 2).toUpperCase() : String(e).slice(0, 2).toUpperCase() || "?";
}
function D(o, e) {
  try {
    return getComputedStyle(document.documentElement).getPropertyValue(o).trim() || e;
  } catch {
    return e;
  }
}
function we(o, e) {
  const i = $e(String(e || o)) % 360, r = D("--ucjc-brand", "#0b3d4a"), d = D("--ucjc-brand-bright", "#146b7a"), l = D("--ucjc-panel", "#fbfcfb"), u = D("--ucjc-font-display", "Georgia, serif").replace(/"/g, "'"), $ = ve(o, e), y = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g" gradientTransform="rotate(${i} .5 .5)"><stop offset="0" stop-color="${r}"/><stop offset="1" stop-color="${d}"/></linearGradient></defs><rect width="120" height="120" fill="url(#g)"/><text x="60" y="60" dy=".35em" text-anchor="middle" font-family="${u}" font-size="46" font-weight="700" fill="${l}">${$.replace(/[<&>]/g, "")}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(y);
}
function K(o) {
  return o && o.foto ? o.foto : we(o ? o.nombre : "", o ? o.email : "");
}
const ye = ["image/jpeg", "image/png", "image/webp", "image/gif"], xe = 5 * 1024 * 1024;
function Se(o, e = 192) {
  return new Promise((a, i) => {
    if (!o) return i(new Error("No se ha elegido ninguna imagen."));
    if (!ye.includes(o.type)) return i(new Error("Usa una imagen JPG, PNG, WebP o GIF."));
    if (o.size > xe) return i(new Error("La imagen pesa más de 5 MB."));
    const r = URL.createObjectURL(o), d = new Image();
    d.onload = () => {
      const l = document.createElement("canvas");
      l.width = l.height = e;
      const u = l.getContext("2d"), $ = Math.min(d.width, d.height), y = (d.width - $) / 2, U = (d.height - $) / 2;
      u.drawImage(d, y, U, $, $, 0, 0, e, e), URL.revokeObjectURL(r), a(l.toDataURL("image/jpeg", 0.85));
    }, d.onerror = () => {
      URL.revokeObjectURL(r), i(new Error("No se pudo leer la imagen."));
    }, d.src = r;
  });
}
const _e = "https://accounts.google.com/gsi/client";
let I = null;
function ke(o) {
  return globalThis.google && globalThis.google.accounts && globalThis.google.accounts.id ? Promise.resolve(globalThis.google.accounts.id) : I || (I = new Promise((e, a) => {
    const i = document.createElement("script");
    i.src = _e, i.async = !0, i.onload = () => {
      globalThis.google && globalThis.google.accounts ? e(globalThis.google.accounts.id) : a(new Error("Google no respondió."));
    }, i.onerror = () => {
      I = null, a(new Error("No se pudo cargar Google. Revisa tu conexión."));
    }, o.appendChild(i);
  }), I);
}
function je(o) {
  try {
    const e = o.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"), a = decodeURIComponent(
      atob(e).split("").map((i) => "%" + i.charCodeAt(0).toString(16).padStart(2, "0")).join("")
    );
    return JSON.parse(a);
  } catch {
    return null;
  }
}
function Ce(o) {
  const e = o && o.credential ? je(o.credential) : null;
  return !e || !e.email || e.email_verified === !1 ? null : { email: e.email, nombre: e.name || e.given_name || e.email, foto: e.picture || null };
}
const Ee = {
  sello: "Tienda UCJC · Identidad",
  region: "Identidad",
  tPerfil: "Mi identidad",
  sPerfil: "Tu cuenta de Tienda UCJC",
  tRegistro: "Crea tu cuenta",
  sRegistro: "Tarda menos de un minuto",
  tLogin: "Te damos la bienvenida",
  sLogin: "Inicia sesión para continuar",
  hola: "Hola",
  ladoPerfil: "Tu sesión está abierta en toda la tienda: catálogo, carrito y tus pedidos ya saben quién eres.",
  ventajasPerfil: ["Foto y nombre en tu perfil", "Historial de accesos de esta cuenta", "Cierra sesión o borra tu cuenta cuando quieras"],
  tuCuenta: "Tu cuenta",
  delCampus: "del campus",
  ladoLogin: "Una sola sesión para toda la tienda: el catálogo, el carrito y «Mis pedidos» se enteran al momento.",
  ventajasLogin: ["Entra con tu correo o con Google", "Sesión recordada 7 días en este dispositivo", "Perfil con foto e historial de accesos", "Cuenta de pruebas en un clic para el aula"],
  ultimoUsado: "Último usado",
  holaDeNuevo: (o) => `Hola de nuevo, ${o}`,
  noSoyYo: "No soy yo",
  usasteGoogle: "Usaste Google la última vez",
  conGoogle: (o) => `${o ? "Registrarse" : "Continuar"} con Google`,
  probar: "Probar sin registrarte",
  probarSub: "Entra al momento con la cuenta de pruebas; se crea sola en este navegador.",
  rapido: "Inicio rápido con la cuenta de pruebas",
  iniciar: "Iniciar sesión",
  registrarse: "Registrarse",
  notaDemo: "Modo demo: sin <code>google-client-id</code>, Google se simula y no se contacta con Google.",
  oCorreo: "o con tu correo",
  nombre: "Nombre",
  correo: "Correo electrónico",
  clave: "Contraseña",
  verClave: "Mostrar u ocultar la contraseña",
  mostrar: "Mostrar",
  ocultar: "Ocultar",
  muyDebil: "Muy débil",
  recordar: "Mantener la sesión 7 días en este dispositivo",
  crear: "Crear cuenta",
  entrar: "Entrar",
  simGoogle: "Simulación de Google (demo)",
  correoGoogle: "Correo de Google",
  cancelar: "Cancelar",
  continuar: "Continuar",
  pest: { perfil: "Perfil", preferencias: "Preferencias", seguridad: "Seguridad", actividad: "Actividad" },
  fotoDe: (o) => `Foto de perfil de ${o}`,
  cambiarFoto: "Cambiar foto de perfil",
  estaSesion: "esta sesión",
  metodo: { password: "Correo y contraseña", google: "Google" },
  cerrarSesion: "Cerrar sesión",
  nombreVisible: "Nombre visible",
  nombreAyuda: "Este nombre se comparte con el resto de piezas de la tienda junto a tu correo. La foto no se comparte.",
  guardar: "Guardar",
  quitarFoto: "Quitar foto",
  creada: (o) => `Cuenta creada el ${o}`,
  claveActual: "Contraseña actual",
  claveNueva: "Contraseña nueva",
  crearClave: "Crear contraseña",
  soloGoogle: "Tu cuenta entra con Google. Puedes añadir una contraseña para entrar también con tu correo.",
  cambiarClave: "Cambiar contraseña",
  anadirClave: "Añadir contraseña",
  eliminarQ: "¿Eliminar tu cuenta?",
  eliminarTxt: "Se borrarán tus datos de este navegador y no se puede deshacer.",
  siEliminar: "Sí, eliminar",
  eliminar: "Eliminar mi cuenta",
  peligro: "Zona de peligro",
  sinActividad: "Aún no hay actividad.",
  // Preferencias
  idioma: "Idioma",
  densidad: "Densidad",
  comoda: "Cómoda",
  compacta: "Compacta",
  prefAyuda: "Se aplica al momento en toda la tienda: catálogo, carrito y «Mis pedidos». Se guarda en este navegador.",
  prefGuardadas: "Preferencias aplicadas en toda la tienda.",
  verTienda: "Ver la tienda",
  // Avisos de los contratos nuevos
  carritoSinSesion: (o, e) => `Tienes ${o} producto${o === 1 ? "" : "s"} en el carrito${e ? ` (${e})` : ""}: inicia sesión para comprar.`,
  carritoConSesion: (o, e) => `${o} producto${o === 1 ? "" : "s"} en tu carrito${e ? ` · ${e}` : ""}.`,
  pagoSinSesion: (o, e) => `Vas a pagar ${o} producto${o === 1 ? "" : "s"} (${e}). Inicia sesión para continuar.`,
  pagoConSesion: (o) => `Pago en curso: ${o}. Tu pedido se guardará en tu cuenta.`,
  nPedidos: (o) => `${o} pedido${o === 1 ? "" : "s"}`,
  ultimoPedido: (o) => `último ${o}`,
  ultimoVisto: "Último visto",
  nadaVisto: "Aún no has abierto ninguna ficha del catálogo."
}, Pe = {
  sello: "UCJC Store · Identity",
  region: "Identity",
  tPerfil: "My identity",
  sPerfil: "Your UCJC Store account",
  tRegistro: "Create your account",
  sRegistro: "It takes less than a minute",
  tLogin: "Welcome",
  sLogin: "Sign in to continue",
  hola: "Hi",
  ladoPerfil: "You are signed in across the whole store: catalogue, cart and your orders already know who you are.",
  ventajasPerfil: ["Photo and name on your profile", "Sign-in history for this account", "Sign out or delete your account at any time"],
  tuCuenta: "Your",
  delCampus: "campus account",
  ladoLogin: "One session for the whole store: the catalogue, the cart and “My orders” find out instantly.",
  ventajasLogin: ["Sign in with your email or with Google", "Session remembered for 7 days on this device", "Profile with photo and sign-in history", "One-click test account for class"],
  ultimoUsado: "Last used",
  holaDeNuevo: (o) => `Welcome back, ${o}`,
  noSoyYo: "Not me",
  usasteGoogle: "You used Google last time",
  conGoogle: (o) => `${o ? "Sign up" : "Continue"} with Google`,
  probar: "Try it without signing up",
  probarSub: "Get in straight away with the test account; it is created in this browser.",
  rapido: "Quick start with the test account",
  iniciar: "Sign in",
  registrarse: "Sign up",
  notaDemo: "Demo mode: without <code>google-client-id</code>, Google is simulated and never contacted.",
  oCorreo: "or with your email",
  nombre: "Name",
  correo: "Email",
  clave: "Password",
  verClave: "Show or hide the password",
  mostrar: "Show",
  ocultar: "Hide",
  muyDebil: "Very weak",
  recordar: "Keep me signed in for 7 days on this device",
  crear: "Create account",
  entrar: "Sign in",
  simGoogle: "Google simulation (demo)",
  correoGoogle: "Google email",
  cancelar: "Cancel",
  continuar: "Continue",
  pest: { perfil: "Profile", preferencias: "Preferences", seguridad: "Security", actividad: "Activity" },
  fotoDe: (o) => `Profile photo of ${o}`,
  cambiarFoto: "Change profile photo",
  estaSesion: "this session",
  metodo: { password: "Email and password", google: "Google" },
  cerrarSesion: "Sign out",
  nombreVisible: "Display name",
  nombreAyuda: "This name is shared with the other parts of the store along with your email. Your photo is not shared.",
  guardar: "Save",
  quitarFoto: "Remove photo",
  creada: (o) => `Account created on ${o}`,
  claveActual: "Current password",
  claveNueva: "New password",
  crearClave: "Create password",
  soloGoogle: "Your account signs in with Google. You can add a password to sign in with your email too.",
  cambiarClave: "Change password",
  anadirClave: "Add password",
  eliminarQ: "Delete your account?",
  eliminarTxt: "Your data in this browser will be deleted and this cannot be undone.",
  siEliminar: "Yes, delete",
  eliminar: "Delete my account",
  peligro: "Danger zone",
  sinActividad: "No activity yet.",
  idioma: "Language",
  densidad: "Density",
  comoda: "Comfortable",
  compacta: "Compact",
  prefAyuda: "Applied instantly across the store: catalogue, cart and “My orders”. Saved in this browser.",
  prefGuardadas: "Preferences applied across the store.",
  verTienda: "See the store",
  carritoSinSesion: (o, e) => `You have ${o} product${o === 1 ? "" : "s"} in your cart${e ? ` (${e})` : ""}: sign in to buy.`,
  carritoConSesion: (o, e) => `${o} product${o === 1 ? "" : "s"} in your cart${e ? ` · ${e}` : ""}.`,
  pagoSinSesion: (o, e) => `You are about to pay for ${o} product${o === 1 ? "" : "s"} (${e}). Sign in to continue.`,
  pagoConSesion: (o) => `Payment in progress: ${o}. Your order will be saved to your account.`,
  nPedidos: (o) => `${o} order${o === 1 ? "" : "s"}`,
  ultimoPedido: (o) => `latest ${o}`,
  ultimoVisto: "Last viewed",
  nadaVisto: "You have not opened any product page yet."
}, M = [{ codigo: "es", nombre: "Español" }, { codigo: "en", nombre: "English" }], Ae = (o) => String(o || "es").slice(0, 2).toLowerCase() === "es" ? Ee : Pe, W = "ucjc:identidad:sesion-cambiada@1", _ = {
  preferencias: "ucjc:identidad:preferencias-cambiadas@1",
  // lo manda Identidad
  seleccion: "ucjc:descubrimiento:seleccion-cambiada@1",
  checkout: "ucjc:compra:checkout-iniciado@1",
  lista: "ucjc:datos:lista-pedidos-cambiada@1",
  carrito: "ucjc:compra:carrito-cambiado@1",
  lista2: "ucjc:datos:lista-pedidos-cambiada@2",
  carrito2: "ucjc:compra:carrito-cambiado@2"
}, Ie = ["EUR", "USD", "GBP"], B = "ucjc-identidad:preferencias", Q = "ucjc-identidad:ultimo-visto", oe = (o) => {
  var e;
  try {
    return JSON.parse(((e = globalThis.localStorage) == null ? void 0 : e.getItem(o)) || "null");
  } catch {
    return null;
  }
}, X = (o, e) => {
  var a;
  try {
    (a = globalThis.localStorage) == null || a.setItem(o, JSON.stringify(e));
  } catch {
  }
};
function Z() {
  const o = oe(B) || {};
  return {
    idioma: M.some((e) => e.codigo === o.idioma) ? o.idioma : "es",
    densidad: o.densidad === "compacta" ? "compacta" : "comoda"
  };
}
const q = (o, e, a) => {
  try {
    return Number(o || 0).toLocaleString(a || "es", { style: "currency", currency: e || "EUR" });
  } catch {
    return `${o} ${e || ""}`;
  }
}, n = (o) => String(o ?? "").replace(/[&<>"']/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[e]), ze = '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true" fill="currentColor"><path d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" opacity=".75"/><path d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/><path d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" opacity=".55"/><path d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" opacity=".9"/></svg>', Ge = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>', ee = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 8H6"/><circle cx="9" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/></svg>';
function ae(o, e = "es-ES") {
  try {
    return new Date(o).toLocaleString(e, { dateStyle: "medium", timeStyle: "short" });
  } catch {
    return o;
  }
}
class Le extends HTMLElement {
  constructor() {
    super(), this.attachShadow({ mode: "open" }), this.vista = "login", this.pestana = "perfil", this.confirmarBorrado = !1, this.demoGoogle = !1, this.usuario = null, this.prefs = Z(), this._carrito = null, this._carritoV2 = !1, this._listaV2 = !1, this._revisiones = /* @__PURE__ */ new Map(), this._checkout = null, this._lista = null, this._alStorage = this._alStorage.bind(this);
  }
  get t() {
    return Ae(this.prefs.idioma);
  }
  static get observedAttributes() {
    return ["google-client-id", "sin-inicio-rapido"];
  }
  connectedCallback() {
    var a;
    ((a = window.ucjcCampus) == null ? void 0 : a.version) !== "1" && console.warn("[identidad] sin campus: se usan los valores de reserva"), window.addEventListener("storage", this._alStorage);
    const e = (i, r) => {
      var d;
      return ((d = window.ucjcCampus) == null ? void 0 : d.version) === "1" ? window.ucjcCampus.escuchar(i, r) : (window.addEventListener(i, r), () => window.removeEventListener(i, r));
    };
    this._bajas = [
      e(_.seleccion, (i) => this._recibirSeleccion(i.detail)),
      e(_.checkout, (i) => this._recibirCheckout(i.detail)),
      e(_.lista, (i) => this._recibirLista(i.detail)),
      e(_.carrito, (i) => this._recibirCarrito(i.detail)),
      e(_.lista2, (i) => this._recibirLista2(i.detail)),
      e(_.carrito2, (i) => this._recibirCarrito2(i.detail))
    ], this.usuario = p.sesionActual(), this.vista = this.usuario ? "perfil" : "login", this._aplicarPreferencias(), this.render(), this._anunciar(), this._reemision = setTimeout(() => this._anunciar(), 500), ["ucjc-descubrimiento", "ucjc-compra", "ucjc-pedidos"].forEach((i) => {
      customElements.get(i) || customElements.whenDefined(i).then(() => this._anunciarPronto());
    });
  }
  /** Agrupa los reenvíos de las piezas que llegan casi a la vez en un solo anuncio. */
  _anunciarPronto() {
    clearTimeout(this._pronto), this._pronto = setTimeout(() => this.isConnected && this._anunciar(), 60);
  }
  disconnectedCallback() {
    window.removeEventListener("storage", this._alStorage), clearTimeout(this._reemision), clearTimeout(this._pronto), (this._bajas || []).forEach((e) => e()), this._bajas = [];
  }
  /** Sesión y preferencias: lo que Identidad anuncia al cargar. */
  _anunciar() {
    this._emitir(), this._emitirPreferencias();
  }
  attributeChangedCallback() {
    this.isConnected && !this.usuario && this.render();
  }
  /** El botón de inicio rápido (cuenta de pruebas) sale por defecto; `sin-inicio-rapido` lo oculta. */
  get inicioRapido() {
    return !this.hasAttribute("sin-inicio-rapido");
  }
  get clientId() {
    return (this.getAttribute("google-client-id") || "").trim();
  }
  /* --------------------------------- Eventos --------------------------------- */
  _emitir() {
    var i;
    const e = this.usuario, a = e ? { autenticado: !0, usuario: { id: e.id, email: e.email, nombre: e.nombre }, momento: (/* @__PURE__ */ new Date()).toISOString() } : { autenticado: !1, usuario: null, momento: (/* @__PURE__ */ new Date()).toISOString() };
    ((i = window.ucjcCampus) == null ? void 0 : i.version) === "1" ? window.ucjcCampus.emitir(W, a) : window.dispatchEvent(new CustomEvent(W, { detail: a }));
  }
  /** Identidad → todos: preferencias-cambiadas@1 { idioma, densidad, momento }. */
  _emitirPreferencias() {
    var a;
    const e = { idioma: this.prefs.idioma, densidad: this.prefs.densidad, momento: (/* @__PURE__ */ new Date()).toISOString() };
    ((a = window.ucjcCampus) == null ? void 0 : a.version) === "1" ? window.ucjcCampus.emitir(_.preferencias, e) : window.dispatchEvent(new CustomEvent(_.preferencias, { detail: e }));
  }
  _aplicarPreferencias() {
    this.setAttribute("lang", this.prefs.idioma), this.toggleAttribute("data-compacta", this.prefs.densidad === "compacta");
  }
  /** Cambia el idioma o la densidad: se guarda, se aplica aquí y se anuncia a toda la tienda. */
  cambiarPreferencias(e = {}) {
    const a = { ...this.prefs, ...e };
    M.some((i) => i.codigo === a.idioma) || (a.idioma = "es"), a.densidad = a.densidad === "compacta" ? "compacta" : "comoda", this.prefs = a, X(B, a), this._aplicarPreferencias(), this.render(), this._emitirPreferencias(), this.vista === "perfil" && this.pestana === "preferencias" && this._mensaje(this.t.prefGuardadas, "ok");
  }
  /* ----------------------- Lo que escucha (contratos nuevos) ----------------------- */
  /** seleccion-cambiada@1: se guarda como «último visto» en el perfil (cerrar la ficha no lo borra). */
  _recibirSeleccion(e = {}) {
    e.productoId && (X(Q, { productoId: String(e.productoId), nombre: String(e.nombre ?? e.productoId), precio: typeof e.precio == "number" ? e.precio : null, momento: e.momento || (/* @__PURE__ */ new Date()).toISOString() }), this.render());
  }
  /** checkout-iniciado@1: sin sesión, abre el inicio de sesión en ese momento. */
  _recibirCheckout(e = {}) {
    var i, r;
    const a = Number(e.totalLineas) || 0;
    a < 1 || (this._checkout = { totalLineas: a, totalImporte: Number(e.totalImporte) || 0, moneda: String(e.moneda || "EUR") }, this.usuario ? this.render() : (this.vista = "login", this.demoGoogle = !1, this.render(), (i = this.scrollIntoView) == null || i.call(this, { behavior: "smooth", block: "start" }), (r = this.$("#email")) == null || r.focus({ preventScroll: !0 })));
  }
  /** lista-pedidos-cambiada@1: «3 pedidos» junto al nombre del usuario. */
  _recibirLista(e = {}) {
    this._listaV2 || (this._ponerLista(e), this._lista && (this._checkout = null), this.render());
  }
  /** lista-pedidos-cambiada@2: igual, pero ignora los ecos viejos (revision) y solo un pedido nuevo cierra el pago (causa). */
  _recibirLista2(e = {}) {
    const a = e.usuarioId ?? null;
    !Number.isInteger(e.revision) || e.revision < 1 || e.revision <= (this._revisiones.get(a) ?? 0) || (this._revisiones.set(a, e.revision), this._listaV2 = !0, this._ponerLista(e), e.causa === "pedido" && (this._checkout = null), this.render());
  }
  _ponerLista(e) {
    this._lista = e.usuarioId ? { usuarioId: String(e.usuarioId), totalPedidos: Number(e.totalPedidos) || 0, ultimoPedidoId: e.ultimoPedidoId || null } : null;
  }
  /** carrito-cambiado@1: sin sesión y con productos, avisa de que hay que iniciar sesión para comprar. */
  _recibirCarrito(e = {}) {
    this._carritoV2 || this._ponerCarrito(e);
  }
  /** carrito-cambiado@2: igual, y todos los precios están en `moneda`: el aviso dice también el total. */
  _recibirCarrito2(e = {}) {
    !Ie.includes(e.moneda) || !Array.isArray(e.lineas) || (this._carritoV2 = !0, this._ponerCarrito(e, { moneda: e.moneda, total: e.lineas.reduce((a, i) => a + (Number(i.precio) || 0) * (Number(i.cantidad) || 0), 0) }));
  }
  _ponerCarrito(e, a = {}) {
    const i = Number(e.totalLineas) || 0;
    this._carrito = i > 0 ? { totalLineas: i, ...a } : null, i || (this._checkout = null), this.render();
  }
  get ultimoVisto() {
    return oe(Q);
  }
  _alStorage(e) {
    if (e.key === B) {
      this.prefs = Z(), this._aplicarPreferencias(), this.render(), this._emitirPreferencias();
      return;
    }
    if (e.key && !e.key.startsWith("ucjc-identidad:")) return;
    const a = this.usuario ? this.usuario.id : null;
    this.usuario = p.sesionActual();
    const i = this.usuario ? this.usuario.id : null;
    a !== i ? (this.vista = this.usuario ? "perfil" : "login", this.confirmarBorrado = !1, this.render(), this._emitir()) : this.usuario && this.render();
  }
  /* --------------------------------- Plantillas ------------------------------ */
  render() {
    var y;
    const e = this.shadowRoot, a = this.t;
    let i, r, d;
    this.vista === "perfil" && this.usuario ? (r = a.tPerfil, d = a.sPerfil, i = this._tplPerfil()) : this.vista === "registro" ? (r = a.tRegistro, d = a.sRegistro, i = this._tplAcceso("registro")) : (r = a.tLogin, d = a.sLogin, i = this._tplAcceso("login"));
    const l = (y = globalThis.matchMedia) != null && y.call(globalThis, "(prefers-reduced-motion: reduce)").matches ? " reducido" : "", u = (U) => U.map((ie) => `<li><i>✓</i>${n(ie)}</li>`).join(""), $ = this.vista === "perfil" && this.usuario ? `<aside class="lado"><span class="sello"><i>U</i>${n(a.sello)}</span>
          <h1${this.usuario.nombre.split(" ")[0].length > 14 ? ' class="largo"' : ""}>${n(a.hola)}, <em>${n(this.usuario.nombre.split(" ")[0])}</em>.</h1>
          <p>${n(a.ladoPerfil)}</p>
          <ul class="ventajas">${u(a.ventajasPerfil)}</ul></aside>` : `<aside class="lado"><span class="sello"><i>U</i>${n(a.sello)}</span>
          <h1>${n(a.tuCuenta)} <em>${n(a.delCampus)}</em>.</h1>
          <p>${n(a.ladoLogin)}</p>
          <ul class="ventajas">${u(a.ventajasLogin)}</ul>${this._tplVisto(!0)}</aside>`;
    e.innerHTML = `<style>${re}</style>
      <div class="marco${l}"><div class="rejilla">${$}
        <div class="tarjeta" role="region" aria-label="${n(a.region)}">
        <div class="cabecera"><div class="cab-fila"><div><h2>${n(r)}</h2><p>${n(d)}</p></div>${this._tplAjustesRapidos()}</div></div>
        <div class="cuerpo">${this._tplAvisos()}${i}</div></div></div></div>`, this._enlazar();
  }
  /** Idioma y densidad a mano en la cabecera (también sin sesión). */
  _tplAjustesRapidos() {
    const e = this.t;
    return `<div class="ajustes" role="group" aria-label="${n(e.idioma)} · ${n(e.densidad)}">
      <div class="seg" role="group" aria-label="${n(e.idioma)}">${M.map((a) => `<button type="button" data-idioma="${a.codigo}" aria-pressed="${this.prefs.idioma === a.codigo}" title="${n(a.nombre)}">${a.codigo.toUpperCase()}</button>`).join("")}</div>
      <div class="seg" role="group" aria-label="${n(e.densidad)}"><button type="button" data-densidad="comoda" aria-pressed="${this.prefs.densidad === "comoda"}" title="${n(e.comoda)}" aria-label="${n(e.comoda)}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button><button type="button" data-densidad="compacta" aria-pressed="${this.prefs.densidad === "compacta"}" title="${n(e.compacta)}" aria-label="${n(e.compacta)}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 5h16M4 9h16M4 13h16M4 17h16M4 21h16"/></svg></button></div>
    </div>`;
  }
  /** Avisos de carrito-cambiado@1 y checkout-iniciado@1. */
  _tplAvisos() {
    const e = this.t, a = this.prefs.idioma;
    if (this._checkout) {
      const i = q(this._checkout.totalImporte, this._checkout.moneda, a);
      return this.usuario ? `<div class="aviso-ucjc pago" role="status" data-aviso="checkout"><span class="pulso" aria-hidden="true"></span>${n(e.pagoConSesion(i))}</div>` : `<div class="aviso-ucjc pago fuerte" role="alert" data-aviso="checkout"><span class="pulso" aria-hidden="true"></span>${n(e.pagoSinSesion(this._checkout.totalLineas, i))}</div>`;
    }
    if (this._carrito) {
      const i = this._carrito.moneda ? q(this._carrito.total, this._carrito.moneda, a) : "";
      return this.usuario ? `<div class="aviso-ucjc" role="status" data-aviso="carrito">${ee}${n(e.carritoConSesion(this._carrito.totalLineas, i))}</div>` : `<div class="aviso-ucjc fuerte" role="status" data-aviso="carrito">${ee}${n(e.carritoSinSesion(this._carrito.totalLineas, i))}</div>`;
    }
    return "";
  }
  /** «Último visto» (seleccion-cambiada@1). */
  _tplVisto(e = !1) {
    const a = this.ultimoVisto, i = this.t;
    if (!a) return e ? "" : `<p class="ayuda">${n(i.nadaVisto)}</p>`;
    const r = typeof a.precio == "number" ? q(a.precio, "EUR", this.prefs.idioma) : "";
    return `<div class="visto${e ? " en-lado" : ""}" data-visto><span class="visto-eti">${n(i.ultimoVisto)}</span><b>${n(a.nombre)}</b>${r ? `<span>${n(r)}</span>` : ""}</div>`;
  }
  _tplAcceso(e) {
    const a = this.t, i = p.ultimo(), r = e === "registro", d = i && i.metodo === "google" ? `<span class="chip">${n(a.ultimoUsado)}</span>` : "", l = i && i.metodo === "password" ? `<span class="chip">${n(a.ultimoUsado)}</span>` : "", u = i && !r ? `<div class="bienvenida"><img alt="" src="${n(K(i))}"><div class="txt"><b>${n(a.holaDeNuevo(i.nombre.split(" ")[0]))}</b><small>${n(i.email)}</small></div><button type="button" class="enlace" data-a="olvidar">${n(a.noSoyYo)}</button></div>` : "", $ = this.clientId ? `<div class="google" style="display:flex;justify-content:center;min-height:44px"><div id="gbtn"></div></div>${d ? `<p class="ayuda" style="text-align:center">${d} ${n(a.usasteGoogle)}</p>` : ""}` : `<button type="button" class="boton secundario google" data-a="google">${ze}<span>${n(a.conGoogle(r))}</span>${d}</button>`, y = this.inicioRapido && !r ? `<div class="rapido"><span class="icono" aria-hidden="true">⚡</span><b>${n(a.probar)}</b>
          <small>${n(a.probarSub)}</small>
          <button type="button" class="boton" data-a="rapido">${n(a.rapido)}</button>
          <span class="cuenta"><strong>${n(z.nombre)}</strong> · ${n(z.email)}</span></div>` : "";
    return `
      ${u}
      ${y}
      <div class="pestanas" role="tablist">
        <button class="pestana" role="tab" type="button" data-vista="login" aria-selected="${!r}">${n(a.iniciar)}</button>
        <button class="pestana" role="tab" type="button" data-vista="registro" aria-selected="${r}">${n(a.registrarse)}</button>
      </div>
      ${$}
      ${this.demoGoogle ? this._tplDemoGoogle() : ""}
      ${this.clientId ? "" : `<p class="nota">${a.notaDemo}</p>`}
      <div class="separador">${n(a.oCorreo)} ${l}</div>
      <form data-form="${e}" novalidate>
        ${r ? `<label for="nombre">${n(a.nombre)}</label><input id="nombre" name="nombre" type="text" autocomplete="name" required>` : ""}
        <label for="email">${n(a.correo)}</label>
        <input id="email" name="email" type="email" autocomplete="email" value="${n(!r && i ? i.email : "")}" required>
        <div class="fila-etiqueta"><label for="clave">${n(a.clave)}</label></div>
        <div class="campo-clave">
          <input id="clave" name="clave" type="password" autocomplete="${r ? "new-password" : "current-password"}" required>
          <button type="button" class="ojo" data-a="ver" aria-label="${n(a.verClave)}" aria-pressed="false">${n(a.mostrar)}</button>
        </div>
        ${r ? `<div class="medidor" data-p="0" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="etiqueta-fuerza"><span data-fuerza>${n(a.muyDebil)}</span><span data-consejo></span></div>` : ""}
        <label class="recordar"><input type="checkbox" name="recordar" checked> ${n(a.recordar)}</label>
        <button class="boton primario" type="submit">${n(r ? a.crear : a.entrar)}</button>
        <div class="mensaje" role="alert" data-msg></div>
      </form>`;
  }
  _tplDemoGoogle() {
    const e = this.t;
    return `<form class="demo" data-form="demo-google" novalidate>
      <b>${n(e.simGoogle)}</b>
      <label for="gnombre">${n(e.nombre)}</label><input id="gnombre" name="nombre" type="text" value="Alumno Demo">
      <label for="gemail">${n(e.correoGoogle)}</label><input id="gemail" name="email" type="email" value="alumno.demo@gmail.com">
      <div class="dos"><button type="button" class="boton secundario" data-a="cancelar-demo">${n(e.cancelar)}</button><button type="submit" class="boton primario">${n(e.continuar)}</button></div>
      <div class="mensaje error" data-msg></div></form>`;
  }
  _tplPerfil() {
    const e = this.t, a = this.usuario, i = ["perfil", "preferencias", "seguridad", "actividad"];
    let r = "";
    this.pestana === "perfil" ? r = this._tplPanelPerfil(a) : this.pestana === "preferencias" ? r = this._tplPanelPreferencias() : this.pestana === "seguridad" ? r = this._tplPanelSeguridad(a) : r = this._tplPanelActividad(a);
    const d = this._lista && this._lista.usuarioId === a.id ? this._lista : null, l = d ? `<span class="chip pedidos" data-pedidos title="${d.ultimoPedidoId ? n(e.ultimoPedido(d.ultimoPedidoId)) : ""}">${n(e.nPedidos(d.totalPedidos))}</span>` : "";
    return `
      <div class="perfil-cab">
        <div class="avatar-grande">
          <img alt="${n(e.fotoDe(a.nombre))}" src="${n(K(a))}">
          <button type="button" class="camara" data-a="foto" aria-label="${n(e.cambiarFoto)}">${Ge}</button>
          <input type="file" accept="image/*" hidden data-archivo>
        </div>
        <div><h3>${n(a.nombre)} ${l}</h3><p>${n(a.email)}</p>
          <div class="metodos">${a.metodos.map((u) => `<span class="chip">${n(e.metodo[u] || u)}${u === a.metodoSesion ? ` · ${n(e.estaSesion)}` : ""}</span>`).join("")}</div></div>
      </div>
      <div class="pestanas cuatro" role="tablist">
        ${i.map((u) => `<button class="pestana" role="tab" type="button" data-pest="${u}" aria-selected="${this.pestana === u}">${n(e.pest[u])}</button>`).join("")}
      </div>
      ${r}
      <div class="mensaje" role="alert" data-msg></div>
      <div class="zona"><button type="button" class="boton secundario" data-a="salir">${n(e.cerrarSesion)}</button></div>`;
  }
  _tplPanelPerfil(e) {
    const a = this.t;
    return `<form data-form="perfil" novalidate>
      <label for="pn">${n(a.nombreVisible)}</label>
      <input id="pn" name="nombre" type="text" autocomplete="name" value="${n(e.nombre)}">
      <p class="ayuda">${n(a.nombreAyuda)}</p>
      <div class="dos"><button type="submit" class="boton primario" style="margin-top:0">${n(a.guardar)}</button>
      <button type="button" class="boton secundario" data-a="quitar-foto" ${e.foto ? "" : "disabled"}>${n(a.quitarFoto)}</button></div>
      ${this._tplVisto(!1)}
      <p class="ayuda">${n(a.creada(ae(e.creado, this.prefs.idioma)))}</p></form>`;
  }
  _tplPanelPreferencias() {
    const e = this.t;
    return `<div class="prefs" data-prefs>
      <fieldset><legend>${n(e.idioma)}</legend>
        <div class="opciones">${M.map((a) => `<label class="opcion"><input type="radio" name="idioma" value="${a.codigo}" ${this.prefs.idioma === a.codigo ? "checked" : ""}><span>${n(a.nombre)}</span></label>`).join("")}</div>
      </fieldset>
      <fieldset><legend>${n(e.densidad)}</legend>
        <div class="opciones">${["comoda", "compacta"].map((a) => `<label class="opcion"><input type="radio" name="densidad" value="${a}" ${this.prefs.densidad === a ? "checked" : ""}><span>${n(e[a])}</span></label>`).join("")}</div>
      </fieldset>
      <p class="ayuda">${n(e.prefAyuda)}</p></div>`;
  }
  _tplPanelSeguridad(e) {
    const a = this.t, i = `<form data-form="clave" novalidate>
      ${e.tienePassword ? `<label for="ca">${n(a.claveActual)}</label><input id="ca" name="actual" type="password" autocomplete="current-password">` : `<p class="ayuda">${n(a.soloGoogle)}</p>`}
      <label for="cn">${n(e.tienePassword ? a.claveNueva : a.crearClave)}</label>
      <input id="cn" name="nueva" type="password" autocomplete="new-password">
      <div class="medidor" data-p="0" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div class="etiqueta-fuerza"><span data-fuerza>${n(a.muyDebil)}</span><span data-consejo></span></div>
      <button type="submit" class="boton primario">${n(e.tienePassword ? a.cambiarClave : a.anadirClave)}</button></form>`, r = this.confirmarBorrado ? `<div class="mensaje error" style="display:block"><b>${n(a.eliminarQ)}</b> ${n(a.eliminarTxt)}
          <div class="dos"><button type="button" class="boton secundario" data-a="no-borrar">${n(a.cancelar)}</button><button type="button" class="boton peligro" data-a="si-borrar">${n(a.siEliminar)}</button></div></div>` : `<button type="button" class="boton peligro" data-a="borrar">${n(a.eliminar)}</button>`;
    return `${i}<div class="zona"><h4>${n(a.peligro)}</h4>${r}</div>`;
  }
  _tplPanelActividad(e) {
    const a = this.t, i = p.actividad(e.id);
    return i.length ? `<ul class="lista">${i.map((r) => `<li><span class="punto ${r.evento.startsWith("cierre") ? "salida" : r.evento.startsWith("cambio") ? "cambio" : ""}"></span><div><b>${n(r.evento[0].toUpperCase() + r.evento.slice(1))}</b><small>${n(a.metodo[r.metodo] || r.metodo)} · ${n(r.dispositivo)} · ${n(ae(r.t, this.prefs.idioma))}</small></div></li>`).join("")}</ul>` : `<p class="ayuda">${n(a.sinActividad)}</p>`;
  }
  /* ---------------------------------- Lógica --------------------------------- */
  $(e) {
    return this.shadowRoot.querySelector(e);
  }
  _mensaje(e, a = "error", i = null) {
    const r = i && i.querySelector("[data-msg]") || this.$("[data-msg]");
    r && (r.className = `mensaje ${a}`, r.textContent = e || "");
  }
  _entrar(e) {
    this.usuario = p.sesionActual() || e, this.vista = "perfil", this.pestana = "perfil", this.demoGoogle = !1, this.render(), this._emitir();
  }
  _enlazar() {
    const e = this.shadowRoot;
    e.querySelectorAll("[data-vista]").forEach((r) => r.addEventListener("click", () => {
      this.vista = r.dataset.vista, this.demoGoogle = !1, this.render();
    })), e.querySelectorAll("[data-pest]").forEach((r) => r.addEventListener("click", () => {
      this.pestana = r.dataset.pest, this.confirmarBorrado = !1, this.render();
    })), e.querySelectorAll("[data-idioma]").forEach((r) => r.addEventListener("click", () => this.cambiarPreferencias({ idioma: r.dataset.idioma }))), e.querySelectorAll("[data-densidad]").forEach((r) => r.addEventListener("click", () => this.cambiarPreferencias({ densidad: r.dataset.densidad }))), e.querySelectorAll("[data-prefs] input[type=radio]").forEach((r) => r.addEventListener("change", () => this.cambiarPreferencias({ [r.name]: r.value })));
    const a = {
      ver: (r) => {
        const d = this.$("#clave"), l = d.type === "password";
        d.type = l ? "text" : "password", r.textContent = l ? this.t.ocultar : this.t.mostrar, r.setAttribute("aria-pressed", String(l));
      },
      rapido: async (r) => {
        r.disabled = !0;
        try {
          this._entrar(await p.iniciarRapido(!0));
        } catch (d) {
          r.disabled = !1, this._mensaje(d.message);
        }
      },
      olvidar: () => {
        p.olvidarUltimo(), this.render();
      },
      google: () => {
        this.demoGoogle = !0, this.render();
        const r = this.$("#gnombre");
        r && r.focus();
      },
      "cancelar-demo": () => {
        this.demoGoogle = !1, this.render();
      },
      foto: () => this.$("[data-archivo]").click(),
      "quitar-foto": () => {
        this.usuario = p.actualizarPerfil(this.usuario.id, { foto: null }), this.usuario = p.sesionActual(), this.render(), this._mensaje("Foto eliminada.", "ok");
      },
      salir: () => {
        p.cerrar(), this.usuario = null, this._lista = null, this.vista = "login", this.render(), this._emitir();
      },
      borrar: () => {
        this.confirmarBorrado = !0, this.render();
      },
      "no-borrar": () => {
        this.confirmarBorrado = !1, this.render();
      },
      "si-borrar": () => {
        p.eliminarCuenta(this.usuario.id), this.usuario = null, this.vista = "login", this.confirmarBorrado = !1, this.render(), this._emitir();
      }
    };
    e.querySelectorAll("[data-a]").forEach((r) => {
      const d = a[r.dataset.a];
      d && r.addEventListener("click", () => d(r));
    });
    const i = this.$("[data-archivo]");
    i && i.addEventListener("change", () => this._subirFoto(i)), e.querySelectorAll("input[name=clave], input[name=nueva]").forEach((r) => r.addEventListener("input", () => this._medidor(r))), e.querySelectorAll("form[data-form]").forEach((r) => r.addEventListener("submit", (d) => {
      d.preventDefault(), this._enviar(r);
    })), this.clientId && !this.usuario && this.$("#gbtn") && this._montarGoogle();
  }
  _medidor(e) {
    const a = V(e.value), i = e.closest("form"), r = i.querySelector(".medidor");
    r && (r.dataset.p = String(e.value ? Math.max(1, a.puntos) : 0), i.querySelector("[data-fuerza]").textContent = e.value ? a.etiqueta : this.t.muyDebil, i.querySelector("[data-consejo]").textContent = e.value && a.consejos[0] ? a.consejos[0] : "");
  }
  async _subirFoto(e) {
    const a = e.files && e.files[0];
    if (a)
      try {
        const i = await Se(a);
        p.actualizarPerfil(this.usuario.id, { foto: i }), this.usuario = p.sesionActual(), this.render(), this._mensaje("Foto actualizada.", "ok");
      } catch (i) {
        this._mensaje(i.message);
      }
  }
  async _montarGoogle() {
    try {
      const e = await ke(this.shadowRoot);
      e.initialize({
        client_id: this.clientId,
        callback: (i) => {
          const r = Ce(i);
          if (!r) return this._mensaje("Google no devolvió un perfil válido.");
          try {
            this._entrar(p.iniciarConGoogle(r, !0));
          } catch (d) {
            this._mensaje(d.message);
          }
        }
      });
      const a = this.$("#gbtn");
      a && e.renderButton(a, { theme: "outline", size: "large", text: this.vista === "registro" ? "signup_with" : "continue_with", width: 300, locale: this.prefs.idioma });
    } catch (e) {
      this._mensaje(e.message, "aviso");
    }
  }
  async _enviar(e) {
    const a = e.dataset.form, i = Object.fromEntries(new FormData(e).entries()), r = e.querySelector("button[type=submit]"), d = e.querySelector("input[name=recordar]") ? e.querySelector("input[name=recordar]").checked : !0, l = (u) => {
      r && (r.disabled = u);
    };
    this._mensaje("", "error", e);
    try {
      if (l(!0), a === "login") {
        if (!T(i.email)) throw new Error("Escribe un correo válido.");
        this._entrar(await p.iniciar({ email: i.email, password: i.clave, recordar: d }));
      } else a === "registro" ? this._entrar(await p.registrar({ nombre: i.nombre, email: i.email, password: i.clave, recordar: d })) : a === "demo-google" ? this._entrar(p.iniciarConGoogle({ email: i.email, nombre: i.nombre, demo: !0 }, !0)) : a === "perfil" ? (p.actualizarPerfil(this.usuario.id, { nombre: i.nombre }), this.usuario = p.sesionActual(), this.render(), this._mensaje("Cambios guardados.", "ok"), this._emitir()) : a === "clave" && (await p.cambiarPassword(this.usuario.id, { actual: i.actual, nueva: i.nueva }), this.usuario = p.sesionActual(), this.render(), this._mensaje("Contraseña actualizada.", "ok"));
    } catch (u) {
      l(!1), this._mensaje(u.message, "error", e);
    }
  }
}
customElements.get("ucjc-identidad") || customElements.define("ucjc-identidad", Le);
const De = { nombre: "identidad", version: "0.6.0" };
export {
  De as default
};
