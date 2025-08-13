const db = require("../models");
const Cancion = db.cancion;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  // Validate request
  if (!req.body.Nombre ) {
    res.status(400).send({
      message: "Content cannot be empty!"
    });
    return;
  }

  
  // Create a Cancion
  const cancion = {
    Nombre: req.body.Nombre,
    descripcion: req.body.descripcion,
    artista: req.body.artista,
    extension: req.body.extension,
    album: req.body.album,
    duracion: req.body.duracion,
    aniolanzamiento: req.body.aniolanzamiento
  };

  // Save Cancion in the database
  Cancion.create(cancion)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while creating the Cancion."
      });
    });
}

exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { Nombre: { [Op.like]: `%${nombre}%` } } : null;
    
    Cancion.findAll({ where: condition })
        .then(data => {
        res.send(data);
        })
        .catch(err => {
        res.status(500).send({
            message:
            err.message || "Some error occurred while retrieving canciones."
        });
        });
    }

exports.findOne = (req, res) => {
  const id = req.params.id;

  Cancion.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Cancion with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Cancion with id=" + id
      });
    });
}

exports.update = (req, res) => {
  const id = req.params.id;

  Cancion.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Cancion was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update Cancion with id=${id}. Maybe Cancion was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating Cancion with id=" + id
      });
    });
}

exports.delete = (req, res) => {
  const id = req.params.id;

  Cancion.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Cancion was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete Cancion with id=${id}. Maybe Cancion was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete Cancion with id=" + id
      });
    });
}





