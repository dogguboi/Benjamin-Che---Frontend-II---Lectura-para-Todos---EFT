# Lecturas para Todos · Sistema de préstamos de la biblioteca

**Benjamin Che - Desarrollo Frontend II (PFY2202)** · Evaluación Final Transversal

La biblioteca "Lecturas para Todos" necesita visualizar sus préstamos y la disponibilidad de copias. Esta aplicación React muestra los libros por género, sus copias prestadas y disponibles, y los usuarios con sus préstamos. Solo muestra información: no tiene login ni operaciones de crear, modificar o eliminar.

![Libros por género](docs/capturas/2-libros-novela.png)

## Requisitos del caso y dónde se cumplen

| Requisito | Dónde | Cómo |
|---|---|---|
| Usuarios con sus libros prestados: nombre, título, autor, ISBN, fecha de préstamo y de devolución | Página **Usuarios** | API **REST** `GET api/usuarios` |
| Filtrar libros por género, con un máximo de 10 por género | Página **Libros** | Géneros por **REST** (`GET api/generos`) y libros por **GraphQL** (`LibrosPorGenero`). Se muestran hasta 10 |
| Copias prestadas y disponibles de cada libro | Tarjeta de cada libro | Campos `copiasPrestadas` y `copiasDisponibles` (GraphQL) |
| Usuarios que tienen copias prestadas de cada libro | Tarjeta de cada libro ("Prestado a") | Campo `prestamos { usuario { nombre } }` (GraphQL) |
| Sin login, solo visualización | Toda la aplicación | Se entra directo a la página de inicio |
| Backend mock con REST y GraphQL | `src/mocks/` | MSW (Mock Service Worker) |

## Tecnologías

| Área | Herramientas |
|---|---|
| Interfaz | HTML, CSS, JavaScript, React 18, Tailwind CSS 3, Vite 5 |
| Navegación y estado | React Router 6 (con lazy loading) · Redux Toolkit + React Redux |
| Comunicación con el backend | `fetch` (REST) · Apollo Client (GraphQL) |
| Backend mock | MSW 2 |
| Pruebas | Jest · React Testing Library · Cypress (con medición de cobertura) |
| Calidad del código | ESLint |

## Cómo funciona

```
Navegador ──► React (páginas y componentes)
               │  Redux: guarda el género elegido
               ├─ fetch ─────► REST     GET api/generos, GET api/usuarios ─┐
               └─ Apollo ────► GraphQL  query LibrosPorGenero(genero)  ────┤
                                                                           ▼
                                                    MSW (backend mock): src/mocks/handlers.js
                                                    datos: src/mocks/data.js
```

- **Redux** (`src/store/`): el *slice* `filtros` guarda el género seleccionado. `FiltroGeneros` lo cambia con `dispatch(seleccionarGenero(...))` y `ListaLibros` lo lee con `useSelector`. Por eso el filtro se mantiene al cambiar de página.
- **REST** (`FiltroGeneros.jsx`, `Usuarios.jsx`): `fetch` dentro de `useEffect`, con estados de carga y error.
- **GraphQL** (`ListaLibros.jsx`): `useQuery` de Apollo con la consulta `LIBROS_POR_GENERO` (`src/api/graphql.js`). El servidor calcula las copias a partir de los préstamos.
- **MSW**: los mismos *handlers* responden en el navegador (`src/mocks/browser.js`) y en las pruebas unitarias (`src/test/server.js`).

### Datos de ejemplo
5 géneros y 28 libros. Novela tiene 12 libros para mostrar el límite de 10. Hay 8 usuarios y 16 préstamos activos: algunos libros no tienen copias disponibles y un usuario no tiene préstamos.

## Estructura

```
├── cypress/
│   ├── e2e/biblioteca.cy.js      Pruebas end-to-end
│   └── support/e2e.js            Medición de cobertura de las pruebas E2E
├── docs/capturas/                Capturas de la aplicación
├── public/mockServiceWorker.js   Service Worker de MSW (no borrar)
└── src/
    ├── __tests__/                Pruebas unitarias
    ├── api/                      Cliente Apollo, consulta GraphQL y URL de la API REST
    ├── components/               Componentes (filtro, lista y tarjetas de libros, tarjeta de usuario…)
    ├── mocks/                    Backend mock: datos y handlers REST/GraphQL
    ├── pages/                    Inicio, Libros, Usuarios y 404
    ├── routes/                   React Router
    ├── store/                    Redux: store y slice de filtros
    ├── test/                     Configuración de las pruebas
    └── utils/                    Formato de fechas
```

## Instalación y ejecución

Requisitos: **Node.js 18 o superior** y Git. Se recomienda usar Visual Studio Code.

```bash
git clone <URL-de-este-repositorio>
cd <carpeta-del-repositorio>
npm install            # instala las dependencias (la primera vez también descarga Cypress)
npm run dev            # abre la aplicación en http://localhost:5173
```

| Comando | Para qué sirve |
|---|---|
| `npm run dev` | Ejecuta la aplicación en modo desarrollo |
| `npm test` | Ejecuta las pruebas unitarias |
| `npm run test:coverage` | Pruebas unitarias con reporte de cobertura (carpeta `coverage/`) |
| `npm run cypress:open` | Abre Cypress para ejecutar las pruebas E2E (con `npm run dev` corriendo) |
| `npm run cypress:run` | Ejecuta las pruebas E2E sin ventana (con `npm run dev` corriendo) |
| `npm run cobertura:e2e` | Muestra la cobertura de la última ejecución de Cypress |
| `npm run lint` | Revisa el código con ESLint |
| `npm run build` | Compila para producción |
| `npm run deploy` | Publica en GitHub Pages |

> Si Cypress indica que falta su binario (*binary is missing*), ejecuta `npx cypress install`.

## Pruebas unitarias (Jest + React Testing Library)

```bash
npm run test:coverage
```

**Resultado:** 21 pruebas correctas, con una cobertura de **100%** en sentencias, ramas, funciones y líneas. Lo exigido es más de 70%.

| Archivo | Qué prueba |
|---|---|
| `utils.test.js` | Formato de fechas y estado de Redux (valor inicial, acción `seleccionarGenero` y store) |
| `Componentes.test.jsx` | Tarjeta de libro (copias, ISBN, prestatarios y sin préstamos) y tarjeta de usuario |
| `Libros.test.jsx` | Géneros por REST, máximo 10 libros, cambio de género guardado en Redux, copias y prestatarios, y errores de GraphQL y REST |
| `Usuarios.test.jsx` | Carga de usuarios por REST, préstamos con fechas y error del servidor |
| `App.test.jsx` | Navegación entre páginas manteniendo el filtro y página 404 |

Las respuestas del backend las entrega MSW (`setupServer`). Para probar errores, algunas pruebas cambian la respuesta con `server.use(...)`.

## Pruebas end-to-end (Cypress)

`cypress/e2e/biblioteca.cy.js` tiene **6 pruebas**:

1. Muestra la página de inicio y navega con el menú.
2. Muestra los usuarios con sus libros prestados y las fechas (API REST).
3. Muestra un máximo de 10 libros por género (API GraphQL).
4. Muestra las copias prestadas y disponibles, y quién tiene cada copia.
5. Filtra por género y mantiene el filtro al cambiar de página (Redux).
6. Una dirección inexistente muestra la página 404.

**Para ejecutarlas** se necesitan dos terminales:

```bash
npm run dev            # terminal 1
npm run cypress:open   # terminal 2: elegir "E2E Testing", un navegador y biblioteca.cy.js
```

### Cobertura de las pruebas E2E
Durante `npm run dev`, el código se instrumenta con `vite-plugin-istanbul`, y `@cypress/code-coverage` guarda la cobertura al terminar las pruebas. El resumen aparece al final de la ejecución en la terminal de Cypress y en `coverage-e2e/lcov-report/index.html`. También se puede ver con `npm run cobertura:e2e`.

**Resultado:** cerca de **94%** de sentencias y líneas, y 95% de funciones. Lo exigido es más de 50%.

La instrumentación solo existe en modo desarrollo: el sitio publicado (`npm run build`) no la incluye.

## Publicación en GitHub Pages

```bash
npm run deploy
```

Luego, en GitHub: *Settings → Pages → Deploy from a branch → gh-pages / (root)*. Se usa `HashRouter` para que las rutas funcionen al recargar la página. El mock de MSW también queda activo en el sitio publicado, porque no existe un servidor real.

## Capturas

| Inicio | Libros (Ciencia ficción) | Usuarios | Celular |
|---|---|---|---|
| ![Inicio](docs/capturas/1-inicio.png) | ![Ciencia ficción](docs/capturas/3-libros-ciencia-ficcion.png) | ![Usuarios](docs/capturas/4-usuarios.png) | ![Celular](docs/capturas/5-movil-libros.png) |
