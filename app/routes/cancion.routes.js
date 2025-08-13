module.exports = (app) => {
    const cancion = require("../controllers/cancion.controller.js");
    
    var router = require("express").Router();
    
    // Create a new Cancion
    router.post("/create", cancion.create);
    
    // Retrieve all Canciones
    router.get("/", cancion.findAll);
    
    // Retrieve a single Cancion with id
    router.get("/:id", cancion.findOne);
    
    // Update a Cancion with id
    router.put("/:id", cancion.update);
    
    // Delete a Cancion with id
    router.delete("/:id", cancion.delete);
    
    app.use('/api/canciones', router);
    };
