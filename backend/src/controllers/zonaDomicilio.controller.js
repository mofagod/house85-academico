const ZonaDomicilio = require('../models/ZonaDomicilio');

const crearZonaDomicilio = async (req, res) => {
  try {
    const {
      nombre,
      distanciaMinKm,
      distanciaMaxKm,
      valorDomicilio,
      activo
    } = req.body;

    if (distanciaMaxKm < distanciaMinKm) {
      return res.status(400).json({
        mensaje: 'La distancia máxima no puede ser menor que la distancia mínima'
      });
    }

    const nuevaZona = await ZonaDomicilio.create({
      nombre,
      distanciaMinKm,
      distanciaMaxKm,
      valorDomicilio,
      activo
    });

    res.status(201).json({
      mensaje: 'Zona de domicilio creada correctamente',
      zona: nuevaZona
    });
  } catch (error) {
    res.status(400).json({
      mensaje: 'Error al crear la zona de domicilio',
      error: error.message
    });
  }
};

const obtenerZonasDomicilio = async (req, res) => {
  try {
    const zonas = await ZonaDomicilio.find().sort({ createdAt: -1 });

    res.status(200).json({
      mensaje: 'Zonas de domicilio consultadas correctamente',
      total: zonas.length,
      zonas
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al consultar las zonas de domicilio',
      error: error.message
    });
  }
};

const obtenerZonaDomicilioPorId = async (req, res) => {
  try {
    const { id } = req.params;

    const zona = await ZonaDomicilio.findById(id);

    if (!zona) {
      return res.status(404).json({
        mensaje: 'Zona de domicilio no encontrada'
      });
    }

    res.status(200).json({
      mensaje: 'Zona de domicilio consultada correctamente',
      zona
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al consultar la zona de domicilio',
      error: error.message
    });
  }
};

const actualizarZonaDomicilio = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      nombre,
      distanciaMinKm,
      distanciaMaxKm,
      valorDomicilio,
      activo
    } = req.body;

    if (
      distanciaMinKm !== undefined &&
      distanciaMaxKm !== undefined &&
      distanciaMaxKm < distanciaMinKm
    ) {
      return res.status(400).json({
        mensaje: 'La distancia máxima no puede ser menor que la distancia mínima'
      });
    }

    const zonaActualizada = await ZonaDomicilio.findByIdAndUpdate(
      id,
      {
        nombre,
        distanciaMinKm,
        distanciaMaxKm,
        valorDomicilio,
        activo
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!zonaActualizada) {
      return res.status(404).json({
        mensaje: 'Zona de domicilio no encontrada'
      });
    }

    res.status(200).json({
      mensaje: 'Zona de domicilio actualizada correctamente',
      zona: zonaActualizada
    });
  } catch (error) {
    res.status(400).json({
      mensaje: 'Error al actualizar la zona de domicilio',
      error: error.message
    });
  }
};

const eliminarZonaDomicilio = async (req, res) => {
  try {
    const { id } = req.params;

    const zonaEliminada = await ZonaDomicilio.findByIdAndDelete(id);

    if (!zonaEliminada) {
      return res.status(404).json({
        mensaje: 'Zona de domicilio no encontrada'
      });
    }

    res.status(200).json({
      mensaje: 'Zona de domicilio eliminada correctamente',
      zona: zonaEliminada
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al eliminar la zona de domicilio',
      error: error.message
    });
  }
};

module.exports = {
  crearZonaDomicilio,
  obtenerZonasDomicilio,
  obtenerZonaDomicilioPorId,
  actualizarZonaDomicilio,
  eliminarZonaDomicilio
};