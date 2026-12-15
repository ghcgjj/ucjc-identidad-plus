/** Contratos @2 (v0.2.17): Identidad escucha carrito-cambiado@2 (moneda) y lista-pedidos-cambiada@2 (causa + revision). */
import { beforeEach, describe, expect, it } from 'vitest';
import '../src/main.js';
import { store } from '../src/store.js';
import { EVT } from '../src/element.js';

const CARRITO2 = 'ucjc:compra:carrito-cambiado@2';
const LISTA2 = 'ucjc:datos:lista-pedidos-cambiada@2';
const mandar = (n, detail) => window.dispatchEvent(new CustomEvent(n, { detail }));
const ahora = () => new Date().toISOString();
let el;
const $ = (s) => el.shadowRoot.querySelector(s);
const montar = () => { el = document.createElement('ucjc-identidad'); document.body.appendChild(el); };
const carrito2 = (precio, cantidad, moneda) => mandar(CARRITO2, { lineas: cantidad ? [{ productoId: 'prod-101', nombre: 'Camiseta', precio, cantidad }] : [], totalLineas: cantidad, moneda, momento: ahora() });
const lista2 = (usuarioId, totalPedidos, causa, revision, ultimoPedidoId = totalPedidos ? `PED-${totalPedidos}` : null) => mandar(LISTA2, { usuarioId, totalPedidos, ultimoPedidoId, momento: ahora(), causa, revision });

beforeEach(() => { store._borrarTodo(); localStorage.clear(); document.body.innerHTML = ''; });

describe('carrito-cambiado@2 (lo escucha Identidad)', () => {
  it('sin sesión avisa con las unidades y el total en la moneda del carrito', () => {
    montar();
    carrito2(21.99, 2, 'USD');
    expect($('[data-aviso="carrito"]').textContent).toContain('inicia sesión para comprar');
    expect($('[data-aviso="carrito"]').textContent).toMatch(/43,98\s*(US\$|USD)/);
    carrito2(0, 0, 'USD');
    expect($('[data-aviso="carrito"]')).toBeNull();
  });

  it('con sesión también dice el total, y el @1 que llegue después no lo pisa', async () => {
    await store.iniciarRapido(true);
    montar();
    carrito2(19.99, 3, 'EUR');
    mandar(EVT.carrito, { lineas: [], totalLineas: 9, momento: ahora() });
    expect($('[data-aviso="carrito"]').textContent).toContain('3 productos');
    expect($('[data-aviso="carrito"]').textContent).toMatch(/59,97\s*€/);
  });

  it('un @2 sin moneda del contrato se ignora', () => {
    montar();
    carrito2(10, 1, 'XXX');
    expect($('[data-aviso="carrito"]')).toBeNull();
  });
});

describe('lista-pedidos-cambiada@2 (lo escucha Identidad)', () => {
  it('muestra el contador e ignora una revision menor o igual (eco viejo)', async () => {
    const u = await store.iniciarRapido(true);
    montar();
    lista2(u.id, 3, 'login', 5);
    expect($('[data-pedidos]').textContent).toBe('3 pedidos');
    lista2(u.id, 1, 'carga', 5);
    lista2(u.id, 2, 'carga', 4);
    expect($('[data-pedidos]').textContent).toBe('3 pedidos');
    lista2(u.id, 4, 'pedido', 6);
    expect($('[data-pedidos]').textContent).toBe('4 pedidos');
  });

  it('la serie de null es aparte: un logout con revision 1 vale aunque el usuario fuera por la 5', async () => {
    const u = await store.iniciarRapido(true);
    montar();
    lista2(u.id, 3, 'login', 5);
    lista2(null, 0, 'logout', 1);
    expect($('[data-pedidos]')).toBeNull();
  });

  it('el @1 gemelo de un eco viejo tampoco cambia nada', async () => {
    const u = await store.iniciarRapido(true);
    montar();
    lista2(u.id, 3, 'login', 5);
    mandar(EVT.lista, { usuarioId: u.id, totalPedidos: 1, ultimoPedidoId: 'PED-1', momento: ahora() });
    expect($('[data-pedidos]').textContent).toBe('3 pedidos');
  });

  it('solo la causa «pedido» cierra el aviso de pago en curso', async () => {
    const u = await store.iniciarRapido(true);
    montar();
    mandar(EVT.checkout, { totalLineas: 1, totalImporte: 19.99, moneda: 'EUR', momento: ahora() });
    lista2(u.id, 1, 'login', 1);
    expect($('[data-aviso="checkout"]')).toBeTruthy();
    lista2(u.id, 2, 'pedido', 2, 'PED-2026-1214');
    expect($('[data-aviso="checkout"]')).toBeNull();
    expect($('[data-pedidos]').title).toContain('PED-2026-1214');
  });
});

it('al quitar la pieza deja de escuchar los @2', () => {
  montar();
  el.remove();
  const antes = el.shadowRoot.innerHTML;
  carrito2(10, 2, 'EUR');
  expect(el.shadowRoot.innerHTML).toBe(antes);
});
