const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Publicacion = sequelize.define('Publicacion', {
  titulo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  contenido: {
    type: DataTypes.TEXT
  }
}, {
  timestamps: false
});

module.exports = Publicacion;