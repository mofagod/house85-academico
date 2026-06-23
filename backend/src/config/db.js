const mongoose = require('mongoose');

const conectarDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      throw new Error('No se encontró la variable MONGODB_URI en el archivo .env');
    }

    if (
      mongoUri.includes('USUARIO') ||
      mongoUri.includes('PASSWORD') ||
      mongoUri.includes('CLUSTER')
    ) {
      console.log('MongoDB no conectado: falta configurar la URI real en el archivo .env');
      return;
    }

    await mongoose.connect(mongoUri);

    console.log('MongoDB conectado correctamente');
  } catch (error) {
    console.error('Error al conectar con MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = conectarDB;