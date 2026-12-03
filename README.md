# Yerbazo · PRUEBAS

Copia de la web de yerbazo.com.ar (repo ramaalonso/Yerbazo) para probar cambios antes de pasarlos a la web real.

- Tienda: https://raw.githack.com/ramaalonso/pruebas/main/index.html
- Panel: https://raw.githack.com/ramaalonso/pruebas/main/admin.html

Seguridad: fuera de yerbazo.com.ar la tienda **lee** los productos reales de Firebase, pero el panel **nunca escribe** en Firebase. Lo que guardes en el panel de pruebas queda solo en tu navegador (localStorage), así que no toca la web real.

Para pasar un cambio a la web real: copiar los archivos cambiados al repo Yerbazo **sin** las líneas marcadas como "VERSIÓN DE PRUEBAS" (banner rojo, YERBAZO_PRUEBAS, noindex).
