const request = require('supertest');
const app = require('../src/app');

describe('API House85 Académico', () => {
  test('GET /api/status debe responder información del servidor', async () => {
    const response = await request(app).get('/api/status');

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      mensaje: 'Servidor activo',
      proyecto: 'House85 Académico',
      modulo: 'Zonas de domicilio'
    });
  });

  test('GET / debe responder mensaje de funcionamiento', async () => {
    const response = await request(app).get('/');

    expect(response.statusCode).toBe(200);
    expect(response.text).toBe('API House85 Académico funcionando');
  });
});