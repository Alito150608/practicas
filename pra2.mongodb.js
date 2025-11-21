use("flores");

db.rosas.insertMany([
  { nombre: "Rosa Roja", color: "Rojo", fragancia: "Fuerte", temporada: "Primavera" },
  { nombre: "Rosa Blanca", color: "Blanco", fragancia: "Suave", temporada: "Verano" },
  { nombre: "Rosa Amarilla", color: "Amarillo", fragancia: "Moderada", temporada: "Otoño" },
  { nombre: "Rosa Rosa", color: "Rosa", fragancia: "Suave", temporada: "Primavera" },
  { nombre: "Rosa Naranja", color: "Naranja", fragancia: "Fuerte", temporada: "Verano" },
  { nombre: "Rosa Morada", color: "Morado", fragancia: "Suave", temporada: "Primavera" },
  { nombre: "Rosa Púrpura", color: "Púrpura", fragancia: "Moderada", temporada: "Verano" },
  { nombre: "Rosa Celeste", color: "Celeste", fragancia: "Fresca", temporada: "Primavera" },
  { nombre: "Rosa Blanca Clásica", color: "Blanco", fragancia: "Muy suave", temporada: "Otoño" },
  { nombre: "Rosa de Té", color: "Amarillo", fragancia: "Dulce", temporada: "Verano" }
]);

// Insertar 10 documentos en la colección "lirios"
db.lirios.insertMany([
  { nombre: "Lirio Blanco", color: "Blanco", fragancia: "Suave", temporada: "Primavera" },
  { nombre: "Lirio Naranja", color: "Naranja", fragancia: "Fuerte", temporada: "Verano" },
  { nombre: "Lirio Morado", color: "Morado", fragancia: "Moderada", temporada: "Verano" },
  { nombre: "Lirio Amarillo", color: "Amarillo", fragancia: "Suave", temporada: "Otoño" },
  { nombre: "Lirio Rosa", color: "Rosa", fragancia: "Dulce", temporada: "Primavera" },
  { nombre: "Lirio Rojo", color: "Rojo", fragancia: "Fuerte", temporada: "Primavera" },
  { nombre: "Lirio Azul", color: "Azul", fragancia: "Fresca", temporada: "Verano" },
  { nombre: "Lirio Blanco Clásico", color: "Blanco", fragancia: "Sutil", temporada: "Primavera" },
  { nombre: "Lirio Crema", color: "Crema", fragancia: "Suave", temporada: "Otoño" },
  { nombre: "Lirio Fruta", color: "Verde", fragancia: "Dulce", temporada: "Primavera" }
]);

// Insertar 10 documentos en la colección "margaritas"
db.margaritas.insertMany([
  { nombre: "Margarita Blanca", color: "Blanco", fragancia: "Fresca", temporada: "Primavera" },
  { nombre: "Margarita Amarilla", color: "Amarillo", fragancia: "Suave", temporada: "Otoño" },
  { nombre: "Margarita Rosa", color: "Rosa", fragancia: "Suave", temporada: "Verano" },
  { nombre: "Margarita Roja", color: "Rojo", fragancia: "Dulce", temporada: "Primavera" },
  { nombre: "Margarita Púrpura", color: "Púrpura", fragancia: "Moderada", temporada: "Verano" },
  { nombre: "Margarita Naranja", color: "Naranja", fragancia: "Fuerte", temporada: "Otoño" },
  { nombre: "Margarita Doble", color: "Blanco", fragancia: "Suave", temporada: "Primavera" },
  { nombre: "Margarita de Jardín", color: "Amarillo", fragancia: "Fresca", temporada: "Verano" },
  { nombre: "Margarita de Campo", color: "Blanco", fragancia: "Ligera", temporada: "Primavera" },
  { nombre: "Margarita Roja Clásica", color: "Rojo", fragancia: "Suave", temporada: "Verano" }
]);

// Insertar 10 documentos en la colección "tulipanes"
db.tulipanes.insertMany([
  { nombre: "Tulipán Rojo", color: "Rojo", fragancia: "Suave", temporada: "Primavera" },
  { nombre: "Tulipán Amarillo", color: "Amarillo", fragancia: "Fuerte", temporada: "Primavera" },
  { nombre: "Tulipán Blanco", color: "Blanco", fragancia: "Moderada", temporada: "Otoño" },
  { nombre: "Tulipán Rosa", color: "Rosa", fragancia: "Dulce", temporada: "Primavera" },
  { nombre: "Tulipán Púrpura", color: "Púrpura", fragancia: "Suave", temporada: "Verano" },
  { nombre: "Tulipán Naranja", color: "Naranja", fragancia: "Fuerte", temporada: "Primavera" },
  { nombre: "Tulipán Blanco Clásico", color: "Blanco", fragancia: "Fresca", temporada: "Otoño" },
  { nombre: "Tulipán Crema", color: "Crema", fragancia: "Suave", temporada: "Primavera" },
  { nombre: "Tulipán de Jardín", color: "Rojo", fragancia: "Moderada", temporada: "Verano" },
  { nombre: "Tulipán Multicolor", color: "Multicolor", fragancia: "Dulce", temporada: "Primavera" }
]);

// Insertar 10 documentos en la colección "girasoles"
db.girasoles.insertMany([
  { nombre: "Girasol Amarillo", color: "Amarillo", fragancia: "Suave", temporada: "Verano" },
  { nombre: "Girasol Naranja", color: "Naranja", fragancia: "Fuerte", temporada: "Verano" },
  { nombre: "Girasol Rojo", color: "Rojo", fragancia: "Moderada", temporada: "Primavera" },
  { nombre: "Girasol Blanco", color: "Blanco", fragancia: "Fresca", temporada: "Otoño" },
  { nombre: "Girasol Morado", color: "Morado", fragancia: "Suave", temporada: "Primavera" },
  { nombre: "Girasol Púrpura", color: "Púrpura", fragancia: "Moderada", temporada: "Verano" },
  { nombre: "Girasol Doble", color: "Amarillo", fragancia: "Fuerte", temporada: "Primavera" },
  { nombre: "Girasol Gigante", color: "Amarillo", fragancia: "Suave", temporada: "Verano" },
  { nombre: "Girasol Miniatura", color: "Amarillo", fragancia: "Dulce", temporada: "Primavera" },
  { nombre: "Girasol de Campo", color: "Amarillo", fragancia: "Fresca", temporada: "Otoño" }
]);