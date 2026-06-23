# Backend - House85 Académico

API REST académica para la gestión de zonas de domicilio del proyecto House85 Académico.

## Descripción

Este backend permite administrar zonas de domicilio mediante operaciones CRUD. Está desarrollado con Node.js, Express, MongoDB Atlas y Mongoose.

La API es consumida por el frontend Angular ubicado en:

```text
frontend/house85-zonas-app
```

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- CORS
- dotenv
- Jest
- Supertest

## Estructura principal

```text
backend/
├── src/
│   ├── app.js
│   └── index.js
├── tests/
│   ├── app.test.js
│   └── zonaDomicilio.model.test.js
├── .env.example
├── package.json
└── README.md
```

## Variables de entorno

El proyecto usa un archivo `.env` local para configurar el puerto y la conexión con MongoDB.

Por seguridad, el archivo `.env` no se debe subir al repositorio.

Ejemplo de configuración:

```env
PORT=4000
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/house85_academico
```

El archivo de referencia es:

```text
.env.example
```

## Instalación

```bash
npm install
```

## Ejecutar en desarrollo

```bash
npm run dev
```

El servidor queda disponible en:

```text
http://localhost:4000
```

## Endpoint principal

```http
GET /api/zonas-domicilio
```

URL completa local:

```text
http://localhost:4000/api/zonas-domicilio
```

## Funcionalidades

La API permite:

- Consultar zonas de domicilio.
- Crear una nueva zona.
- Actualizar una zona existente.
- Eliminar una zona.
- Guardar los datos en MongoDB.

## Pruebas

Para ejecutar las pruebas:

```bash
npm test
```

Resultado esperado:

```text
Test Suites: 2 passed
Tests: 6 passed
```

## Relación con el frontend

El frontend Angular consume esta API mediante el servicio:

```text
frontend/house85-zonas-app/src/app/services/zona-domicilio.service.ts
```

Ese servicio usa HttpClient para enviar peticiones HTTP al backend.
