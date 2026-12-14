# Programa semanal de predicación — Costanera-Paquita

Aplicación estática en HTML, CSS y JavaScript puro. No necesita instalar dependencias, crear una base de datos ni configurar un servidor. Compatible con navegadores modernos. El generador usa Canvas para producir un PNG de 1800 píxeles de ancho.

## Publicar en GitHub Pages

1. Descomprima el ZIP. Abra el repositorio existente `https://github.com/royazofeifa/programapredi`. No necesita crear otro repositorio.
2. Suba **el contenido de la carpeta** a la raíz del repositorio: `index.html`, `styles.css`, `app.js`, `README.md` y `.nojekyll`. Confirme los cambios en la rama `main`.
3. Abra Settings > Pages. En Build and deployment, elija Deploy from a branch; seleccione `main` y `/ (root)`, luego Save.
4. Cuando GitHub termine la publicación, en Settings > Pages verá la dirección del sitio. Normalmente será `https://royazofeifa.github.io/programapredi/`.

**Privacidad:** los nombres de la lista inicial quedan en `app.js`, visible para quien tenga acceso al código o al sitio. GitHub Pages suele publicar sitios accesibles públicamente, incluso en algunos planes con repositorios privados. Antes de publicarlo, confirme que tiene autorización para compartir los nombres. Si no quiere publicarlos, quite los nombres de `DEFAULT_CAPTAINS` y borre el ejemplo con nombres de `example()` antes de subir, y configure los capitanes desde la interfaz en cada navegador. Las asignaciones que escriba en la interfaz no se suben a GitHub.

## Usar

- Elija cualquier fecha; se ajustará automáticamente al lunes y domingo de la semana correspondiente. Puede cambiar cualquiera de las dos fechas.
- En Actividad, elija Ocultar día, Asignación o Predicación por grupo. El lunes se oculta inicialmente, pero se puede habilitar.
- Elija el capitán, abra la lista desplegable del punto de encuentro (21 lugares) o escriba otro lugar en el campo inferior, elija el territorio y escriba la hora libremente.
- Pulse Crear / actualizar imagen para ver el cartel, y Descargar PNG para obtenerlo. Compartir imagen aparece en dispositivos compatibles.
- Se incluyen 29 territorios, los puntos de encuentro dictados y los nueve capitanes de las filas visibles de la captura. La captura de Adriana corta el último apellido después de «Rodri…»; no se ha supuesto el resto. Puede corregir nombres y añadir otros autorizados en Administrar lista de capitanes.
- Para el ejemplo del 14 al 20 de diciembre de 2026, use el botón de ejemplo. El territorio del domingo es 7 — Los Delfines.
- Los programas se conservan en el almacenamiento local del navegador, no en la nube. Para moverlos a otro dispositivo, use Exportar respaldo JSON e Importar respaldo JSON. No borre los datos del navegador sin antes exportarlos.

## Prueba local

Abra `index.html` en un navegador moderno. Si su navegador restringe el almacenamiento local de archivos, ejecute `python -m http.server 8000` desde la carpeta y visite `http://localhost:8000`.

## Actualización 1.1

Sustituye las sugerencias de lugares por un menú desplegable nativo y un campo de texto personalizado. Conserva el formato de los respaldos y la clave de almacenamiento anterior. Para actualizar un sitio existente, reemplace sus archivos sin cambiar la dirección del sitio. Si utiliza archivos locales o cambia de dirección, exporte e importe el respaldo para trasladar sus datos.

## Actualización 1.1.1 para GitHub Pages

Suba los archivos descomprimidos directamente a la raíz de `main`. No suba el ZIP ni la carpeta contenedora. Los tres archivos imprescindibles son `index.html`, `styles.css` y `app.js`. Las referencias son relativas para funcionar bajo `/programapredi/`. El archivo anterior `Programa_Predicacion_V1_1.html` no es necesario. Revise Settings > Pages y Actions si persiste el error 404.
