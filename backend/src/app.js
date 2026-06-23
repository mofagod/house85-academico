const express = require('express');
const cors = require('cors');

const zonaDomicilioRoutes = require('./routes/zonaDomicilio.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/zonas-domicilio', zonaDomicilioRoutes);

app.get('/', (req, res) => {
  res.send('API House85 Académico funcionando');
});

app.get('/api/status', (req, res) => {
  res.json({
    mensaje: 'Servidor activo',
    proyecto: 'House85 Académico',
    modulo: 'Zonas de domicilio'
  });
});

module.exports = app;