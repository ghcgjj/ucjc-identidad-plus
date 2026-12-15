# Identidad+ · Tienda UCJC (DFE 76042)

Propuesta de pieza **Identidad** para la tienda de micro-frontends: acceso con Google o con correo, foto de perfil, aviso de **último método usado**, seguridad y registro de actividad.

**Responsable:** Juan Pedro Faba Prados · **Custom element:** `<ucjc-identidad>` · **Versión:** 0.6.0

> Copia del repositorio original de Juan Pedro Faba Prados (https://github.com/Juampee/ucjc-identidad-plus), con su historial. Las versiones nuevas del Grupo 5 se publican aquí.

## Versión actual: v0.6.0

`remote.js`: https://ghcgjj.github.io/ucjc-identidad-plus/v0.6.0/remote.js

Shell `v0.3.19` · contratos `v0.2.17` · 34 tests (`npm test`).

### Qué manda

| Evento | Cuándo |
| --- | --- |
| `ucjc:identidad:sesion-cambiada@1` `{ autenticado, usuario: { id, email, nombre } \| null, momento }` | Al cargar, al entrar, al salir, al cambiar el nombre y al borrar la cuenta. |
| `ucjc:identidad:preferencias-cambiadas@1` `{ idioma, densidad, momento }` | Al cargar la pieza con las preferencias guardadas y al cambiar el idioma (`es` / `en`) o la densidad (`comoda` / `compacta`), en la pestaña **Preferencias** del perfil o en los botones de la cabecera (también sin sesión). |

Las dos se vuelven a mandar cuando se monta una pieza que carga después (Descubrimiento, Compra o Datos), para que nadie se pierda el estado inicial.

### Qué escucha y qué se ve

| Evento | Reacción visible |
| --- | --- |
| `ucjc:descubrimiento:seleccion-cambiada@1` | Lo guarda como **«Último visto»** (nombre y precio) en el perfil y en el panel lateral. Cerrar la ficha (`null`) no lo borra. |
| `ucjc:compra:checkout-iniciado@1` | Sin sesión, **abre el inicio de sesión en ese momento**, pone el foco en el correo y explica «Vas a pagar 2 productos (39,98 €). Inicia sesión para continuar». Con sesión, «Pago en curso». |
| `ucjc:datos:lista-pedidos-cambiada@1` | **«3 pedidos»** junto al nombre del usuario (el último pedido en el `title`). Desaparece con la lista vacía o si es de otro usuario. |
| `ucjc:compra:carrito-cambiado@1` | Sin sesión y con productos: «Tienes 2 productos en el carrito: inicia sesión para comprar». Con sesión: «2 productos en tu carrito». |
| `ucjc:compra:carrito-cambiado@2` | El mismo aviso con el total en la moneda del carrito. Si llegan `@1` y `@2`, cuenta el `@2`. |
| `ucjc:datos:lista-pedidos-cambiada@2` | El mismo contador; ignora las `revision` ya vistas y solo la causa `pedido` cierra el aviso de pago. |

La propia pieza también se traduce (español e inglés) y se compacta con sus preferencias. Todo se emite con `ucjcCampus.emitir` y se escucha con `ucjcCampus.escuchar` (se ve en la consola como `[evento ucjc]`); `disconnectedCallback` quita todos los oyentes.

### Tests

`test/contratos.test.js` (13): campos exactos de las preferencias, preferencias por defecto, cambio de idioma desde el perfil (y la pieza traducida), densidad desde la cabecera, reenvío a piezas que llegan tarde, último visto, checkout sin y con sesión, lista de pedidos propia y ajena, carrito, campus sin colores a mano y desmontaje. Más `test/element.test.js` (6) y `test/store.test.js` (7).

### Lo que no ha dado tiempo

- Los mensajes de error del formulario (contraseña incorrecta, correo ya registrado…) siguen solo en español.
- Idiomas: español e inglés.

## Qué incluye

- Inicio de sesión y registro con correo y contraseña (hash PBKDF2-SHA256, 150 000 iteraciones, con sal).
- Inicio de sesión con **Google** (Google Identity Services) y modo demo si no hay `google-client-id`.
- **Último método usado**: etiqueta "Último usado" y tarjeta "Hola de nuevo, …" con foto y correo; botón "No soy yo".
- **Foto de perfil**: la de Google o una subida por la persona (recorte centrado a 192×192), o avatar generado con iniciales.
- Perfil editable, cambio/alta de contraseña con medidor de fuerza, eliminación de cuenta en dos pasos.
- Pestaña **Actividad** con los últimos 20 eventos (inicio, cierre, cambio de contraseña, dispositivo).
- Bloqueo temporal tras 5 intentos fallidos (30 s), sesión recordada 7 días o solo la pestaña, sincronización entre pestañas.
- Shadow DOM, modo oscuro, foco visible, `prefers-reduced-motion`, textos accesibles.

## Cumplimiento del contrato

Emite únicamente `ucjc:identidad:sesion-cambiada@1` en `window`:

```json
{ "autenticado": true, "usuario": { "id": "u-…", "email": "…", "nombre": "…" }, "momento": "ISO-8601" }
```

Sin sesión: `{ "autenticado": false, "usuario": null, "momento": "…" }`. Se emite al iniciar y cerrar sesión, al cambiar el nombre, al eliminar la cuenta, al montarse el elemento y de nuevo ~500 ms después (por si el shell se suscribe tarde). **La foto, los roles y cualquier otro campo no viajan por el bus.** La pieza no toca nada fuera de su elemento. Hay un test que lo comprueba.

## Uso

```html
<ucjc-identidad google-client-id="TU_CLIENT_ID.apps.googleusercontent.com"></ucjc-identidad>
<script type="module" src="https://<usuario>.github.io/<repo>/vX.Y.Z/remote.js"></script>
```

El módulo exporta `{ nombre: 'identidad', version: '0.6.0' }`.

### v0.4.0: diseño nuevo con los tokens del campus

- Cumple `presentacion-campus@1`: todo color, fuente, radio y espacio sale de `--ucjc-*` con valor de reserva (0 colores a mano, sin `!important`, sin fuente propia). Hay un test que lo comprueba.
- Panel de marca a la izquierda y tarjeta a la derecha; se apila solo en huecos estrechos (container queries).
- Inicio rápido destacado, icono de Google en un color, avatares generados con los colores del campus.
- Emite con `ucjcCampus.emitir` si el shell lo ofrece y avisa si falta.

### Inicio rápido para pruebas

Desde la v0.3.1 la pantalla de acceso muestra un botón **Inicio rápido** que entra directamente en una cuenta solo para pruebas
(`IDENTIDADBMEJORQUEIDENTIDADA`, `identidadb@pruebas.ucjc.edu`, contraseña `IdentidadB-Pruebas1!`), creada sola en el navegador.
Sale también dentro de la tienda. Para ocultarlo:

```html
<ucjc-identidad sin-inicio-rapido></ucjc-identidad>
```

### Activar Google de verdad

1. En Google Cloud Console crea un ID de cliente OAuth "Aplicación web".
2. Añade como origen autorizado el dominio donde se sirve la tienda.
3. Pásalo en el atributo `google-client-id`.

Sin el atributo, el botón abre una simulación claramente marcada como demo.

## Desarrollo

```
npm install
npm run dev      # demo en local
npm test         # 10 tests (almacén, contrato y "último usado")
npm run build    # dist/remote.js
```

Publicar: `git tag vX.Y.Z && git push --tags` (el workflow `release.yml` publica en `gh-pages/vX.Y.Z/remote.js`).

## Límites (honestidad técnica)

- Es una **simulación en el cliente**: usuarios y sesiones viven en `localStorage`/`sessionStorage`. Un sistema real necesitaría servidor.
- El token de Google se decodifica en el navegador solo para leer nombre, correo y foto; **no se verifica su firma**.
- El flujo con Google real **no se ha probado** con un client-id real; sí el modo demo y el resto.
- La foto no está en el contrato @1. Si se quiere mostrarla en otras piezas habría que proponer un campo opcional `foto` en una versión @2.
