// Datos simulados del "backend" de la biblioteca Lecturas para Todos.
// Los ISBN son ficticios.

export const generos = ['Novela', 'Fantasía', 'Ciencia ficción', 'Misterio', 'Poesía'];

const libro = (id, titulo, autor, genero, copias) => ({
  id,
  titulo,
  autor,
  genero,
  copias,
  isbn: `978-956-12-${String(id).padStart(4, '0')}-${id % 10}`,
});

export const libros = [
  // Novela (12 libros: la página muestra solo 10)
  libro(1, 'Cien años de soledad', 'Gabriel García Márquez', 'Novela', 4),
  libro(2, 'La casa de los espíritus', 'Isabel Allende', 'Novela', 3),
  libro(3, 'Rayuela', 'Julio Cortázar', 'Novela', 2),
  libro(4, 'Pedro Páramo', 'Juan Rulfo', 'Novela', 2),
  libro(5, 'Don Quijote de la Mancha', 'Miguel de Cervantes', 'Novela', 3),
  libro(6, 'Orgullo y prejuicio', 'Jane Austen', 'Novela', 2),
  libro(7, 'Crimen y castigo', 'Fiódor Dostoievski', 'Novela', 2),
  libro(8, 'Martín Rivas', 'Alberto Blest Gana', 'Novela', 3),
  libro(9, 'El túnel', 'Ernesto Sabato', 'Novela', 2),
  libro(10, 'La ciudad y los perros', 'Mario Vargas Llosa', 'Novela', 2),
  libro(11, 'Madame Bovary', 'Gustave Flaubert', 'Novela', 1),
  libro(12, 'Los miserables', 'Victor Hugo', 'Novela', 2),
  // Fantasía
  libro(13, 'El hobbit', 'J. R. R. Tolkien', 'Fantasía', 3),
  libro(14, 'Un mago de Terramar', 'Ursula K. Le Guin', 'Fantasía', 2),
  libro(15, 'La historia interminable', 'Michael Ende', 'Fantasía', 2),
  libro(16, 'Alicia en el país de las maravillas', 'Lewis Carroll', 'Fantasía', 2),
  libro(17, 'Las crónicas de Narnia', 'C. S. Lewis', 'Fantasía', 3),
  // Ciencia ficción
  libro(18, 'Fahrenheit 451', 'Ray Bradbury', 'Ciencia ficción', 2),
  libro(19, 'Fundación', 'Isaac Asimov', 'Ciencia ficción', 2),
  libro(20, '1984', 'George Orwell', 'Ciencia ficción', 3),
  libro(21, 'Frankenstein', 'Mary Shelley', 'Ciencia ficción', 1),
  // Misterio
  libro(22, 'Diez negritos', 'Agatha Christie', 'Misterio', 2),
  libro(23, 'El sabueso de los Baskerville', 'Arthur Conan Doyle', 'Misterio', 2),
  libro(24, 'El nombre de la rosa', 'Umberto Eco', 'Misterio', 1),
  libro(25, 'La señal de los cuatro', 'Arthur Conan Doyle', 'Misterio', 1),
  // Poesía
  libro(26, 'Veinte poemas de amor y una canción desesperada', 'Pablo Neruda', 'Poesía', 3),
  libro(27, 'Desolación', 'Gabriela Mistral', 'Poesía', 2),
  libro(28, 'Altazor', 'Vicente Huidobro', 'Poesía', 1),
];

export const usuarios = [
  { id: 1, nombre: 'Camila Rojas', email: 'camila.rojas@correo.cl' },
  { id: 2, nombre: 'Matías González', email: 'matias.gonzalez@correo.cl' },
  { id: 3, nombre: 'Valentina Muñoz', email: 'valentina.munoz@correo.cl' },
  { id: 4, nombre: 'Benjamín Soto', email: 'benjamin.soto@correo.cl' },
  { id: 5, nombre: 'Isidora Pérez', email: 'isidora.perez@correo.cl' },
  { id: 6, nombre: 'Tomás Contreras', email: 'tomas.contreras@correo.cl' },
  { id: 7, nombre: 'Florencia Díaz', email: 'florencia.diaz@correo.cl' },
  { id: 8, nombre: 'Joaquín Silva', email: 'joaquin.silva@correo.cl' },
];

// Préstamos actuales: qué usuario tiene cada copia y las fechas
const prestamo = (id, libroId, usuarioId, fechaPrestamo, fechaDevolucion) => ({
  id,
  libroId,
  usuarioId,
  fechaPrestamo,
  fechaDevolucion,
});

export const prestamos = [
  prestamo(1, 1, 1, '2026-12-01', '2026-12-22'),
  prestamo(2, 1, 3, '2026-12-05', '2026-12-26'),
  prestamo(3, 3, 1, '2026-12-10', '2026-12-31'),
  prestamo(4, 3, 4, '2026-12-11', '2027-01-01'), // Rayuela: sin copias disponibles
  prestamo(5, 5, 2, '2026-12-02', '2026-12-23'),
  prestamo(6, 8, 5, '2026-12-08', '2026-12-29'),
  prestamo(7, 11, 6, '2026-12-03', '2026-12-24'), // Madame Bovary: sin copias disponibles
  prestamo(8, 13, 2, '2026-12-04', '2026-12-25'),
  prestamo(9, 13, 7, '2026-12-09', '2026-12-30'),
  prestamo(10, 15, 3, '2026-12-12', '2027-01-02'),
  prestamo(11, 18, 4, '2026-12-06', '2026-12-27'),
  prestamo(12, 20, 1, '2026-12-14', '2027-01-04'),
  prestamo(13, 21, 5, '2026-12-07', '2026-12-28'),
  prestamo(14, 22, 7, '2026-12-13', '2027-01-03'),
  prestamo(15, 24, 6, '2026-12-15', '2027-01-05'),
  prestamo(16, 27, 3, '2026-12-16', '2027-01-06'),
];
// Joaquín Silva (id 8) no tiene préstamos activos
