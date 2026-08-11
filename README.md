# GuíaSanGil API

API REST para "GuíaSanGil": los turistas se registran, se autentican y consultan a un
asistente de IA (Gemini) recomendaciones de planes turísticos en San Gil, Santander
y su región (Curití, Barichara, Mogotes, río Fonce, río Suárez).

## Stack

Node.js · Express · MongoDB + Mongoose · dotenv · express-validator · bcryptjs ·
jsonwebtoken · Gemini API

## Instalación

```bash
npm install
cp .env.example .env
```

Completa `.env` con tus valores reales:

| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor |
| `MONGODB_URI` | Cadena de conexión a MongoDB Atlas |
| `SECRETORPRIVATEKEY` | Clave secreta para firmar el JWT |
| `JWT_EXPIRES_IN` | Expiración del token (ej. `4h`) |
| `GEMINI_API_KEY` | API key de Gemini |
| `GEMINI_API_URL` | Endpoint del modelo de Gemini a usar |

## Ejecutar

```bash
npm start
```

Si `node_modules` no existe todavía o hubo cambios en las dependencias, corre
`npm install` antes de `npm start`. Evita instalar el proyecto dentro de una
carpeta sincronizada por OneDrive/Google Drive: puede corromper archivos de
`node_modules` durante la sincronización.

## Endpoints

Rutas protegidas requieren el header `x-token` con el JWT obtenido en el login.

### Auth (`/api/auth`)

| Método | Ruta | Protegida | Descripción |
|---|---|---|---|
| POST | `/register` | No | Registra un turista (nombre, correo, password) |
| POST | `/login` | No | Autentica y devuelve el JWT |
| PUT | `/profile` | Sí | Actualiza intereses y presupuesto del perfil de viajero |

**Registro** - reglas de password: mínimo 8 caracteres, una mayúscula y un número.

```json
POST /api/auth/register
{
  "nombre": "Mariana Gómez",
  "correo": "mariana@correo.com",
  "password": "Segura123"
}
```

**Login**

```json
POST /api/auth/login
{
  "correo": "mariana@correo.com",
  "password": "Segura123"
}
```

**Actualizar perfil** - `intereses` acepta: `aventura`, `naturaleza`, `gastronomia`, `cultura`.

```json
PUT /api/auth/profile
{
  "intereses": ["aventura", "gastronomia"],
  "presupuesto": 150000
}
```

### Planes (`/api/planes`) — todas protegidas

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/` | Envía una consulta a la IA y guarda la recomendación |
| GET | `/` | Lista el historial de planes del usuario autenticado |
| DELETE | `/:id` | Elimina un plan propio del historial |

**Crear plan**

```json
POST /api/planes
{
  "tipoActividad": "algo de adrenalina",
  "presupuesto": 100000,
  "tiempoDisponible": "medio dia",
  "nivelAdrenalina": "alto"
}
```

El perfil de viajero (intereses y presupuesto) se incluye automáticamente en el
prompt enviado a Gemini.
