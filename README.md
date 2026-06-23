# House85 Académico - Gestión de Zonas de Domicilio

Proyecto académico desarrollado como evidencia final del módulo técnico. La aplicación permite administrar zonas de domicilio mediante un CRUD conectado a una API REST y una base de datos MongoDB.

## Descripción

House85 Académico está dividido en dos partes:

- Backend: API REST desarrollada con Node.js, Express, Mongoose y MongoDB Atlas.
- Frontend: aplicación web desarrollada con Angular, TypeScript, Bootstrap y formularios reactivos.

El usuario puede consultar, crear, editar y eliminar zonas de domicilio desde la interfaz Angular. Cada operación se comunica con el backend y los datos se almacenan en MongoDB.

## Tecnologías utilizadas

### Backend

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- CORS
- dotenv
- Jest
- Supertest

### Frontend

- Angular 22
- TypeScript
- Bootstrap 5
- Reactive Forms
- HttpClient
- Vitest

## Estructura del proyecto

```text
house85-academico/
├── backend/
│   ├── src/
│   ├── tests/
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── frontend/
│   └── house85-zonas-app/
│       ├── src/
│       ├── package.json
│       └── README.md
├── .gitignore
└── README.md
```

## Configuración del backend

El backend usa variables de entorno. El archivo real `.env` no se debe subir al repositorio.

Archivo de ejemplo:

```text
backend/.env.example
```

Ejemplo:

```env
PORT=4000
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/house85_academico
```

## Ejecutar backend

```bash
cd backend
npm install
npm run dev
```

El backend queda disponible en:

```text
http://localhost:4000
```

Endpoint principal:

```text
http://localhost:4000/api/zonas-domicilio
```

## Ejecutar frontend

```bash
cd frontend/house85-zonas-app
npm install
npm start
```

El frontend queda disponible en:

```text
http://localhost:4200
```

## Funcionalidades implementadas

- Consultar zonas de domicilio.
- Crear zonas de domicilio.
- Editar zonas existentes.
- Eliminar zonas.
- Validar campos del formulario.
- Consumir una API REST desde Angular.
- Guardar información en MongoDB.

## Archivos importantes del frontend

Modelo TypeScript:

```text
frontend/house85-zonas-app/src/app/models/zona-domicilio.ts
```

Servicio Angular:

```text
frontend/house85-zonas-app/src/app/services/zona-domicilio.service.ts
```

Componente principal:

```text
frontend/house85-zonas-app/src/app/app.ts
frontend/house85-zonas-app/src/app/app.html
frontend/house85-zonas-app/src/app/app.css
```

## Pruebas del backend

```bash
cd backend
npm test
```

Resultado validado:

```text
Test Suites: 2 passed
Tests: 6 passed
```

## Pruebas y build del frontend

```bash
cd frontend/house85-zonas-app
npm run build
npm test -- --watch=false
```

Resultado validado:

```text
Build generado correctamente
Test Files: 1 passed
Tests: 2 passed
```

## Flujo general de la aplicación

```text
Formulario Angular
→ Servicio Angular con HttpClient
→ API REST Express
→ MongoDB
→ Respuesta al frontend
→ Actualización de la tabla
```

## Seguridad

El archivo `backend/.env` contiene variables locales y no debe subirse al repositorio ni incluirse en el ZIP final.

El proyecto incluye `backend/.env.example` como referencia segura de configuración.
