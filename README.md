# Sistema Backend de Turnos y Reservas · Endpoints REST para servicios

Preentrega 2 del curso de Backend de Coderhouse: API REST con Express para gestionar el recurso `services` del Sistema Backend de Turnos y Reservas. Las rutas usan el `ServiceManager` de la entrega anterior, que guarda los datos en un archivo JSON.

## Tecnologías

- Node.js v24 con ESM (import / export)
- Express 5
- dotenv (variables de entorno)
- FileSystem (persistencia en `src/data/services.json`)

## Estructura

```
src/
├── config/
│   └── env.config.js
├── managers/
│   └── ServiceManager.js
├── routes/
│   └── services.router.js
├── data/
│   └── services.json
├── app.js
└── server.js
package.json
.env.example
.gitignore
README.md
```

- `env.config.js`: carga y valida las variables de entorno.
- `ServiceManager.js`: toda la lógica de servicios (leer, filtrar, validar, crear, actualizar y eliminar).
- `services.router.js`: define los endpoints con `express.Router()` y lee `req.params`, `req.query` y `req.body`.
- `app.js`: arma la aplicación (JSON, router, 404 y manejo de errores). No contiene lógica de servicios.
- `server.js`: enciende el servidor en el puerto del `.env`.

## Instalación

1. Clonar el repositorio:

```
git clone https://github.com/Marcelo-german/preentrega2-backend-endpoints.git
cd preentrega2-backend-endpoints
```

2. Instalar dependencias:

```
npm install
```

3. Crear el archivo `.env` copiando la plantilla `.env.example`:

```
Copy-Item .env.example .env
```

4. Completar los valores en `.env`:

```
PORT=8080
NODE_ENV=development
```

## Variables de entorno

| Variable   | Obligatoria | Valores posibles                      | Para qué sirve                     |
| ---------- | ----------- | ------------------------------------- | ---------------------------------- |
| `PORT`     | Sí          | Un número entero mayor a 0 (ej: 8080) | Puerto donde escucha el servidor   |
| `NODE_ENV` | Sí          | `development`, `production` o `test`  | Indica en qué entorno corre la app |

El archivo `.env` no se sube al repositorio (está en `.gitignore`). En su lugar se sube `.env.example`, con los nombres de las variables sin valores.

`src/config/env.config.js` valida las variables al iniciar. Si falta alguna, si `PORT` no es un número válido o si `NODE_ENV` no es un valor permitido, la app no arranca y muestra un mensaje claro, por ejemplo:

```
[env.config] ERROR: Faltan variables de entorno: PORT, NODE_ENV. Copiá .env.example como .env y completá los valores.
```

## Ejecución

Modo desarrollo (se reinicia solo al guardar):

```
npm run dev
```

Modo producción:

```
npm start
```

El servidor queda en http://localhost:8080 (o en el puerto definido en `PORT`).

## Recurso `services`

Cada servicio tiene esta forma:

```json
{
  "id": "0bc5d7cf-f628-4de9-a1a0-6d90611326ef",
  "name": "Corte de pelo",
  "description": "Corte clásico para hombre o mujer",
  "duration": 30,
  "price": 6500,
  "category": "peluqueria",
  "available": true
}
```

| Campo         | Tipo    | Regla                                             |
| ------------- | ------- | ------------------------------------------------- |
| `id`          | string  | Se genera automáticamente; no se envía en el body |
| `name`        | string  | Obligatorio, no vacío                             |
| `description` | string  | Obligatorio, no vacío                             |
| `duration`    | number  | Obligatorio, mayor a 0 (minutos)                  |
| `price`       | number  | Obligatorio, mayor o igual a 0                    |
| `category`    | string  | Obligatorio, no vacío                             |
| `available`   | boolean | Obligatorio, `true` o `false`                     |

## Endpoints

Todas las respuestas tienen el mismo formato:

- Éxito: `{ "status": "success", "payload": ... }`
- Error: `{ "status": "error", "message": "..." }`

| Método | Ruta                 | Qué hace                                          | Códigos       |
| ------ | -------------------- | ------------------------------------------------- | ------------- |
| GET    | `/api/services`      | Devuelve todos los servicios (acepta filtros)     | 200, 400      |
| GET    | `/api/services/:sid` | Devuelve un servicio por id                       | 200, 404      |
| POST   | `/api/services`      | Crea un servicio (el id se genera solo)           | 201, 400      |
| PUT    | `/api/services/:sid` | Actualiza un servicio (no se puede cambiar el id) | 200, 400, 404 |
| DELETE | `/api/services/:sid` | Elimina un servicio                               | 200, 404      |

### GET /api/services

Devuelve todos los servicios. Acepta filtros opcionales por query params (`req.query`):

- `category`: filtra por categoría (no distingue mayúsculas).
- `available`: `true` o `false`. Cualquier otro valor responde 400.

Ejemplos:

```
GET http://localhost:8080/api/services
GET http://localhost:8080/api/services?category=salud
GET http://localhost:8080/api/services?available=true
GET http://localhost:8080/api/services?category=salud&available=true
```

### GET /api/services/:sid

Devuelve el servicio con ese id (`req.params.sid`). Responde 404 si no existe.

```
GET http://localhost:8080/api/services/0bc5d7cf-f628-4de9-a1a0-6d90611326ef
```

### POST /api/services

Crea un servicio con los datos de `req.body`. El `id` se genera automáticamente: si se envía un `id` en el body, se ignora. Responde 201 si se crea y 400 si falta algún campo o tiene un tipo incorrecto.

```
POST http://localhost:8080/api/services
```

Body:

```json
{
  "name": "Consulta médica general",
  "description": "Control clínico de rutina",
  "duration": 30,
  "price": 12000,
  "category": "salud",
  "available": true
}
```

### PUT /api/services/:sid

Actualiza solo los campos enviados en `req.body`. El `id` no se puede modificar. Responde 200 si existe, 404 si no y 400 si algún campo es inválido.

```
PUT http://localhost:8080/api/services/0bc5d7cf-f628-4de9-a1a0-6d90611326ef
```

Body:

```json
{
  "price": 7000,
  "available": false
}
```

### DELETE /api/services/:sid

Elimina el servicio y devuelve el servicio eliminado. Responde 200 si existe y 404 si no.

```
DELETE http://localhost:8080/api/services/0bc5d7cf-f628-4de9-a1a0-6d90611326ef
```

## Uso de los métodos de ServiceManager

Las rutas usan estos métodos. También se pueden usar directamente:

```js
import ServiceManager from "./src/managers/ServiceManager.js";

const manager = new ServiceManager();

// Todos los servicios
const services = await manager.getServices();

// Con filtros
const disponiblesDeSalud = await manager.getServices({
  category: "salud",
  available: true,
});

// Uno por id (si no existe, lanza un error con status 404)
const service = await manager.getServiceById(
  "0bc5d7cf-f628-4de9-a1a0-6d90611326ef",
);

// Crear (el id se genera solo; si falta un campo, lanza un error con status 400)
const nuevo = await manager.addService({
  name: "Corte de pelo",
  description: "Corte clásico",
  duration: 30,
  price: 5000,
  category: "peluqueria",
  available: true,
});

// Actualizar (no cambia el id; 404 si no existe)
const actualizado = await manager.updateService(nuevo.id, { price: 7000 });

// Eliminar (devuelve el servicio eliminado; 404 si no existe)
const eliminado = await manager.deleteService(nuevo.id);
```
