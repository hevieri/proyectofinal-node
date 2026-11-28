# API REST Vinilos Aurora

API REST para la administración del catálogo de vinilos de la tienda de música **Vinilos Aurora**. Permite listar, consultar, crear, editar y eliminar vinilos, con autenticación de usuarios mediante Firebase Auth y JSON Web Tokens.

## Tecnologías

- **Node.js** + **Express 5** (ESModules, `express.json()` para los bodies)
- **Firebase / Firestore** (base de datos en la nube) y **Firebase Auth** (usuarios)
- **jsonwebtoken** (firma y verificación del Bearer token)
- **cors** (peticiones de origen cruzado)
- **dotenv** (variables de entorno)

## Arquitectura

Capas separadas, cada una con una responsabilidad:

```
index.js                    → configuración del servidor, CORS, 404 y rutas
src/
├── config/firebase.js      → inicializa Firebase y exporta db/auth
├── models/vinyls.model.js  → acceso directo a Firestore (colección vinyls)
├── services/               → lógica de negocio y validaciones
│   ├── vinyls.service.js
│   └── auth.service.js     → login + firma del JWT
├── controllers/            → recibe la request y delega en los services
│   ├── vinyls.controller.js
│   └── auth.controller.js
├── routes/                 → define los endpoints
│   ├── vinyls.routes.js
│   └── auth.routes.js
└── middlewares/
    └── auth.middleware.js  → verifyToken (Bearer) y isAdmin (rol admin)
```

## Instalación

```bash
git clone <repositorio>
cd entrega-node
npm install
```

## Configuración

Copiá el archivo de ejemplo y completalo con tus credenciales:

```bash
cp .env.example .env
```

| Variable | Descripción |
|----------|-------------|
| `PORT` | Puerto del servidor (defecto 3000) |
| `FIREBASE_API_KEY` | SDK web de Firebase |
| `FIREBASE_AUTH_DOMAIN` | `proyecto.firebaseapp.com` |
| `FIREBASE_PROJECT_ID` | ID del proyecto |
| `FIREBASE_STORAGE_BUCKET` | Bucket del proyecto |
| `FIREBASE_MESSAGING_SENDER_ID` | ID del remitente |
| `FIREBASE_APP_ID` | ID de la app web |
| `JWT_SECRET` | Clave secreta para firmar el token |

**Importante:** el `.env` está ignorado por git, nunca se sube.

En la consola de Firestore debe existir:
- Colección **`vinyls`** con al menos un documento de ejemplo (`name`: string, `price`: number, `genre`: string).
- Colección **`usuarios`** con el campo `rol` (`admin` o `user`) para cada usuario de Firebase Auth.

## Ejecución

```bash
npm run start      # producción
npm run dev        # con recarga automática (node --watch)
```

El servidor queda en `http://localhost:3000`.

## Prueba rápida

```bash
# 1. Listar vinilos (público)
curl http://localhost:3000/api/vinyls

# 2. Login como admin
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@proyectofinal.com","password":"TU_CONTRASENA"}'

# 3. Crear un vinilo con el token devuelto en el paso 2
curl -X POST http://localhost:3000/api/vinyls/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"name":"Rumores","price":12500,"genre":"rock nacional"}'
```

**Usuario de prueba:** `admin@proyectofinal.com` (rol `admin` en la colección `usuarios` de Firestore).

## Endpoints

| Método | Ruta | Acceso | Descripción |
|--------|------|--------|-------------|
| GET | `/` | Público | Estado del servicio |
| GET | `/api/vinyls` | Público | Todos los vinilos |
| GET | `/api/vinyls/:id` | Público | Vinilo por ID |
| POST | `/api/vinyls/create` | Admin | Crea un vinilo |
| PUT | `/api/vinyls/:id` | Admin | Actualiza un vinilo |
| DELETE | `/api/vinyls/:id` | Admin | Elimina un vinilo |
| POST | `/auth/login` | Público | Devuelve el Bearer token |

### POST `/auth/login`

```json
{ "email": "admin@vinilosaurora.com", "password": "secreto123" }
```

Respuesta `200`:

```json
{
  "token": "eyJhbGciOi...",
  "user": { "uid": "abc123", "email": "admin@vinilosaurora.com", "rol": "admin" }
}
```

Credenciales inválidas → `401 { "error": "Credenciales inválidas" }`.

### Uso del token

En las rutas protegidas se envía el header:

```
Authorization: Bearer <token>
```

### POST `/api/vinyls/create`

```json
{ "name": "Rumores", "price": 12500, "genre": "rock nacional" }
```

Respuesta `201`:

```json
{ "id": "kX9p2...", "name": "Rumores", "price": 12500, "genre": "rock nacional" }
```

### PUT `/api/vinyls/:id`

```json
{ "price": 14000 }
```

Respuesta `200` con el vinilo actualizado.

### DELETE `/api/vinyls/:id`

```json
{ "mensaje": "Vinilo eliminado correctamente" }
```

## Códigos de estado

| Código | Significado |
|--------|-------------|
| 200 / 201 | Operación exitosa / recurso creado |
| 400 | Faltan campos o datos inválidos (validaciones del service) |
| 401 | Token faltante, inválido o expirado / credenciales incorrectas |
| 403 | El usuario no tiene rol `admin` |
| 404 | Ruta desconocida o recurso inexistente |
| 500 | Error interno del servidor |

## Autor

**Hevieri** — TP final de Node.js.
