// Arma la URL completa de la API a partir de la página actual.
// Así funciona en local, en GitHub Pages (subcarpeta) y en las pruebas con Jest.
export const urlApi = (ruta) => new URL(ruta, document.baseURI).href;
