const mongoose = require('mongoose');

const zonaDomicilioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre de la zona es obligatorio'],
      trim: true
    },

    distanciaMinKm: {
      type: Number,
      required: [true, 'La distancia mínima es obligatoria'],
      min: [0, 'La distancia mínima no puede ser negativa']
    },

    distanciaMaxKm: {
      type: Number,
      required: [true, 'La distancia máxima es obligatoria'],
      min: [0, 'La distancia máxima no puede ser negativa']
    },

    valorDomicilio: {
      type: Number,
      required: [true, 'El valor del domicilio es obligatorio'],
      min: [0, 'El valor del domicilio no puede ser negativo']
    },

    activo: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

const ZonaDomicilio = mongoose.model('ZonaDomicilio', zonaDomicilioSchema);

module.exports = ZonaDomicilio;