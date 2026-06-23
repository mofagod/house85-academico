const express = require('express');

const {
  crearZonaDomicilio,
  obtenerZonasDomicilio,
  obtenerZonaDomicilioPorId,
  actualizarZonaDomicilio,
  eliminarZonaDomicilio
} = require('../controllers/zonaDomicilio.controller');

const router = express.Router();

router.get('/', obtenerZonasDomicilio);

router.get('/:id', obtenerZonaDomicilioPorId);

router.post('/', crearZonaDomicilio);

router.put('/:id', actualizarZonaDomicilio);

router.delete('/:id', eliminarZonaDomicilio);

module.exports = router;