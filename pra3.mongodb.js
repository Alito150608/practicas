use("flores");

db.rosas.deleteMany({ nombre: { $in: ["Rosa Roja", "Rosa Amarilla"] } });

db.lirios.deleteMany({ nombre: { $in: ["Lirio Naranja", "Lirio Rosa"] } });

db.margaritas.deleteMany({ nombre: { $in: ["Margarita Blanca", "Margarita Rosa"] } });

db.tulipanes.deleteMany({ nombre: { $in: ["Tulipán Rojo", "Tulipán Blanco"] } });

db.girasoles.deleteMany({ nombre: { $in: ["Girasol Amarillo", "Girasol Naranja"] } });
