use("flores");

db.rosas.updateMany(
  { nombre: { $in: ["Rosa Roja", "Rosa Blanca"] } },
  { $set: { fragancia: "Muy Fuerte", temporada: "Todo el Año" } }
);

db.lirios.updateMany(
  { nombre: { $in: ["Lirio Blanco", "Lirio Morado"] } },
  { $set: { fragancia: "Suave", temporada: "Todo el Año" } }
);

db.margaritas.updateMany(
  { nombre: { $in: ["Margarita Roja", "Margarita Amarilla"] } },
  { $set: { fragancia: "Moderada", temporada: "Primavera" } }
);

db.tulipanes.updateMany(
  { nombre: { $in: ["Tulipán Rojo", "Tulipán Rosa"] } },
  { $set: { fragancia: "Dulce", temporada: "Otoño" } }
);

db.girasoles.updateMany(
  { nombre: { $in: ["Girasol Rojo", "Girasol Naranja"] } },
  { $set: { fragancia: "Fresca", temporada: "Verano" } }
);
