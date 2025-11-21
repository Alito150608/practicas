use("flores");

db.rosas.find({ nombre: "Rosa Roja" });
db.rosas.find({ color: "Rojo" });
db.rosas.find({ fragancia: "Fuerte" });
db.rosas.find({ temporada: "Primavera" });
db.rosas.find({ nombre: { $in: ["Rosa Roja", "Rosa Amarilla"] } });
db.rosas.find({ nombre: { $regex: "^Rosa" } });
db.rosas.find({ fragancia: "Suave", temporada: "Verano" });
db.rosas.find({ color: { $in: ["Blanco", "Rosa"] } });
db.rosas.find({ nombre: "Rosa Roja" }).limit(1);
db.rosas.find().sort({ color: 1 }).limit(5);


db.lirios.find({ nombre: "Lirio Blanco" });
db.lirios.find({ color: "Naranja" });
db.lirios.find({ fragancia: "Suave" });
db.lirios.find({ temporada: "Primavera" });
db.lirios.find({ nombre: { $in: ["Lirio Naranja", "Lirio Morado"] } });
db.lirios.find({ nombre: { $regex: "^Lirio" } });
db.lirios.find({ fragancia: "Moderada", temporada: "Verano" });
db.lirios.find({ color: { $in: ["Blanco", "Rojo"] } });
db.lirios.find({ nombre: "Lirio Rojo" }).limit(1);
db.lirios.find().sort({ color: -1 }).limit(5);


db.margaritas.find({ nombre: "Margarita Blanca" });
db.margaritas.find({ color: "Amarillo" });
db.margaritas.find({ fragancia: "Fresca" });
db.margaritas.find({ temporada: "Primavera" });
db.margaritas.find({ nombre: { $in: ["Margarita Roja", "Margarita Amarilla"] } });
db.margaritas.find({ nombre: { $regex: "^Margarita" } });
db.margaritas.find({ fragancia: "Moderada", temporada: "Verano" });
db.margaritas.find({ color: { $in: ["Blanco", "Rosa"] } });
db.margaritas.find({ nombre: "Margarita Amarilla" }).limit(1);
db.margaritas.find().sort({ temporada: 1 }).limit(5);


db.tulipanes.find({ nombre: "Tulipán Rojo" });
db.tulipanes.find({ color: "Amarillo" });
db.tulipanes.find({ fragancia: "Suave" });
db.tulipanes.find({ temporada: "Primavera" });
db.tulipanes.find({ nombre: { $in: ["Tulipán Naranja", "Tulipán Blanco"] } });
db.tulipanes.find({ nombre: { $regex: "^Tulipán" } });
db.tulipanes.find({ fragancia: "Dulce", temporada: "Otoño" });
db.tulipanes.find({ color: { $in: ["Rojo", "Amarillo"] } });
db.tulipanes.find({ nombre: "Tulipán Rojo" }).limit(1);
db.tulipanes.find().sort({ color: -1 }).limit(5);


db.girasoles.find({ nombre: "Girasol Amarillo" });
db.girasoles.find({ color: "Naranja" });
db.girasoles.find({ fragancia: "Moderada" });
db.girasoles.find({ temporada: "Verano" });
db.girasoles.find({ nombre: { $in: ["Girasol Rojo", "Girasol Naranja"] } });
db.girasoles.find({ nombre: { $regex: "^Girasol" } });
db.girasoles.find({ fragancia: "Fresca", temporada: "Primavera" });
db.girasoles.find({ color: { $in: ["Amarillo", "Rojo"] } });
db.girasoles.find({ nombre: "Girasol Rojo" }).limit(1);
db.girasoles.find().sort({ color: 1 }).limit(5);
