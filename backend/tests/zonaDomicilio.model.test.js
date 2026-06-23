const ZonaDomicilio = require('../src/models/ZonaDomicilio');

describe('Modelo ZonaDomicilio', () => {
  test('debe validar una zona de domicilio correcta', async () => {
    const zona = new ZonaDomicilio({
      nombre: 'Zona norte',
      distanciaMinKm: 0,
      distanciaMaxKm: 5,
      valorDomicilio: 7000,
      activo: true
    });

    await expect(zona.validate()).resolves.toBeUndefined();
  });

  test('debe rechazar una zona sin nombre', async () => {
    const zona = new ZonaDomicilio({
      distanciaMinKm: 0,
      distanciaMaxKm: 5,
      valorDomicilio: 7000,
      activo: true
    });

    await expect(zona.validate()).rejects.toThrow();
  });

  test('debe rechazar distancia mínima negativa', async () => {
    const zona = new ZonaDomicilio({
      nombre: 'Zona inválida',
      distanciaMinKm: -1,
      distanciaMaxKm: 5,
      valorDomicilio: 7000,
      activo: true
    });

    await expect(zona.validate()).rejects.toThrow();
  });

  test('debe rechazar valor de domicilio negativo', async () => {
    const zona = new ZonaDomicilio({
      nombre: 'Zona inválida',
      distanciaMinKm: 0,
      distanciaMaxKm: 5,
      valorDomicilio: -7000,
      activo: true
    });

    await expect(zona.validate()).rejects.toThrow();
  });
});