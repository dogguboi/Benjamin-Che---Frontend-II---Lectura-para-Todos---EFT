// Pruebas E2E: simulan lo que hace un usuario en el sitio.
// Antes de ejecutarlas, la aplicación debe estar corriendo con "npm run dev".

describe('Lecturas para Todos - Pruebas E2E', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('muestra la página de inicio y navega con el menú', () => {
    cy.contains('h1', 'Lecturas para Todos').should('be.visible');
    cy.get('nav').contains('Libros').click();
    cy.contains('h1', 'Libros por género').should('be.visible');
    cy.get('nav').contains('Usuarios').click();
    cy.contains('h1', 'Usuarios').should('be.visible');
  });

  it('muestra los usuarios con sus libros prestados y las fechas (API REST)', () => {
    cy.contains('Ver usuarios').click();
    cy.get('[data-testid=usuario]').should('have.length', 8);
    cy.contains('[data-testid=usuario]', 'Camila Rojas').within(() => {
      cy.get('[data-testid=prestamo]').should('have.length', 3);
      cy.contains('Cien años de soledad').should('be.visible');
      cy.contains('Préstamo: 01-12-2026 · Devolución: 22-12-2026').should('be.visible');
    });
    cy.contains('[data-testid=usuario]', 'Joaquín Silva').should('contain', 'Sin préstamos activos.');
  });

  it('muestra un máximo de 10 libros por género (API GraphQL)', () => {
    cy.contains('Ver libros').click();
    cy.contains('button', 'Novela').should('have.attr', 'aria-pressed', 'true');
    cy.get('[data-testid=libro]').should('have.length', 10);
    cy.get('[data-testid=conteo-libros]').should('contain', 'Mostrando 10 de 12 libros de Novela');
  });

  it('muestra las copias prestadas y disponibles, y quién tiene cada copia', () => {
    cy.contains('Ver libros').click();
    cy.contains('[data-testid=libro]', 'Rayuela').within(() => {
      cy.contains('Julio Cortázar').should('be.visible');
      cy.contains('ISBN: 978-956-12-0003-3').should('be.visible');
      cy.contains('Prestadas: 2').should('be.visible');
      cy.contains('Disponibles: 0').should('be.visible');
      cy.contains('Camila Rojas · devuelve el 31-12-2026').should('be.visible');
    });
  });

  it('filtra por género y mantiene el filtro al cambiar de página (Redux)', () => {
    cy.contains('Ver libros').click();
    cy.contains('button', 'Fantasía').click();
    cy.get('[data-testid=libro]').should('have.length', 5);
    cy.contains('[data-testid=libro]', 'El hobbit').should('be.visible');

    cy.get('nav').contains('Usuarios').click();
    cy.get('nav').contains('Libros').click();
    cy.contains('button', 'Fantasía').should('have.attr', 'aria-pressed', 'true');
    cy.get('[data-testid=conteo-libros]').should('contain', 'libros de Fantasía');
  });

  it('una dirección inexistente muestra la página 404', () => {
    cy.visit('/#/no-existe');
    cy.contains('h1', 'Página no encontrada').should('be.visible');
    cy.contains('Volver al inicio').click();
    cy.contains('h1', 'Lecturas para Todos').should('be.visible');
  });
});
