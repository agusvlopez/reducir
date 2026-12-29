# Reducir ♻️

Aplicación web para medir la huella de carbono, sumar hábitos sostenibles y compartir los avances con una comunidad.

## ✨ Funcionalidades

- Registro e inicio de sesión con email o Google
- Test para estimar la huella de carbono anual
- Catálogo de acciones sostenibles, con favoritas
- Seguimiento mensual de hábitos según la frecuencia elegida
- Meta anual de reducción de CO₂
- Comunidad: publicaciones, comentarios, likes y seguidores
- Vista para móvil y escritorio

Pendiente: instalación como PWA, recordatorios, tests automáticos y administración.

## 🧮 Cómo se calcula el CO₂

- **Huella anual:** el resultado del test. Las acciones no la modifican.
- **Huella mensual:** huella anual ÷ 12, menos lo reducido por los hábitos del mes.
- **Reducción de un hábito:** CO₂ de la acción × veces marcadas.
- **Cambio de mes:** el progreso de los hábitos vuelve a cero (hora de Argentina).
- **Meta:** acumula lo ahorrado durante 12 meses, sin reiniciarse cada mes.

## 🛠 Tecnologías

- **Frontend:** React, Vite, Redux Toolkit (RTK Query), Tailwind CSS y HeroUI
- **Backend:** Node.js, Express y Mongoose
- **Base de datos:** MongoDB
- **Servicios:** Google OAuth (inicio de sesión) y Cloudinary (imágenes)

## 🚀 Cómo levantar el proyecto

### Requisitos

- Node.js 20.19 o superior
- Una base MongoDB en [Atlas](https://cloud.mongodb.com), o local (versión 5 o superior)
- Credenciales OAuth de Google y una cuenta de Cloudinary

### 1. Backend

```bash
cd server
cp .env.example .env   # en PowerShell: Copy-Item .env.example .env
npm ci
npm run dev
```

Completá el `.env` antes de `npm run dev`. Queda en `http://localhost:3000`.

### 2. Frontend (en otra terminal)

```bash
cd client
npx pnpm@9 install --frozen-lockfile
npx pnpm@9 dev
```

Abrí `http://localhost:5173`. Para usar otro backend, copiá `client/.env.example` a `client/.env`.

El frontend se instala con **pnpm**: con `npm` se ignoran las versiones fijadas y puede fallar el build.

## 🔑 Variables de entorno

| Dónde | Variable | Para qué |
|---|---|---|
| server | `MONGO_URI` | Conexión a MongoDB (usa la base `reducir`) |
| server | `SESSION_SECRET`, `ACCESS_TOKEN_SECRET`, `REFRESH_TOKEN_SECRET` | Textos largos y aleatorios, distintos entre sí |
| server | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Inicio de sesión con Google |
| server | `GOOGLE_CALLBACK_URL` | `http://localhost:3000/auth/google/callback` en local |
| server | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Subida de imágenes |
| server | `CLIENT_URL` | URL del frontend (CORS y redirecciones) |
| server | `PORT` | Puerto del backend (3000 por defecto) |
| client | `VITE_API_URL` | URL del backend |

Para generar un secreto:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

La URL de `GOOGLE_CALLBACK_URL` tiene que estar, idéntica, en las **URI de redireccionamiento autorizadas** de Google Cloud Console.

## 🧯 Problemas frecuentes

- **`OAuth2Strategy requires a clientID option`:** falta `server/.env` o las claves de Google.
- **`redirect_uri_mismatch`:** la URL de callback no coincide con la de Google Cloud.
- **`querySrv ENOTFOUND`:** la dirección del cluster en `MONGO_URI` no existe.
- **No se pudo conectar a la base:** revisá usuario, contraseña y la IP autorizada en Atlas.

## 📁 Estructura

```
reducir/
├── client/   # React + Vite
└── server/   # API REST (Express)
    └── src/data/actions.json   # catálogo de acciones (única fuente)
```

## 🎨 Diseño

- [Prototipo mobile en Figma](https://www.figma.com/proto/hXLdrNPaP5iHCABIJFSBjO/Reducir-App?node-id=2003-22&t=nTqJ5FgR3jDXflpz-1)
- [Prototipo desktop en Figma](https://www.figma.com/proto/hXLdrNPaP5iHCABIJFSBjO/Reducir-App?node-id=2428-735&p=f&t=svWC7NXsbQTKJxq6-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1)
