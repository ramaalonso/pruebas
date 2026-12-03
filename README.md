# Yerbazo · PRUEBAS

Copia de la web de yerbazo.com.ar (repo ramaalonso/Yerbazo) para probar cambios antes de pasarlos a la web real.

- Tienda: https://raw.githack.com/ramaalonso/pruebas/main/index.html
- Panel: https://raw.githack.com/ramaalonso/pruebas/main/admin.html

Seguridad: fuera de yerbazo.com.ar la tienda **lee** los productos reales de Firebase, pero el panel **nunca escribe** en Firebase. Lo que guardes en el panel de pruebas queda solo en tu navegador (localStorage), así que no toca la web real.

Para pasar un cambio a la web real: copiar los archivos cambiados al repo Yerbazo **sin** las líneas marcadas como "VERSIÓN DE PRUEBAS" (banner rojo, YERBAZO_PRUEBAS, noindex).

## Página de detalle de producto (producto.js / producto.css)
- Cada producto tiene su link: `index.html?producto=<nombre>&v=<formato o color>`. Se usa `?producto=` (no `/producto/...`) para que funcione al recargar y al abrir el link directo en cualquier hosting, sin reglas del servidor.
- Galería con swipe, miniaturas, flechas y teclado; zoom al pasar el mouse.
- Visor a pantalla completa: zoom con rueda, clic, botones +/−/restablecer, pellizco y doble toque; arrastre; Esc, clic afuera o "atrás" para cerrar.
- Se abre desde: catálogo, "La más pedida", resultados del asesor, carrito y "También te puede gustar".
