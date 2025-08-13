module.exports = (sequelize, Sequelize) => {
 
  const Cancion = sequelize.define("cancion", {
    Nombre: {
      type: Sequelize.STRING
    },
    descripcion: {
      type: Sequelize.STRING
    },
    artista: {
      type: Sequelize.STRING
    },
    extension: {
      type: Sequelize.STRING
    },
    album: {
      type: Sequelize.STRING
    },
    duracion: {
      type: Sequelize.INTEGER
    },
    aniolanzamiento: {
      type: Sequelize.INTEGER
    }
  });

  return Cancion;
}