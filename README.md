🚀 Backend API – Node.js & MongoDB

Backend REST API desarrollada con Node.js, Express y MongoDB, enfocada en buenas prácticas, seguridad y arquitectura profesional.
Incluye autenticación con JWT, control de acceso y CRUD protegido por usuario.

🧩 Características:

Autenticación JWT (Register / Login)

Hash de contraseñas con bcrypt

Middleware de protección de rutas

Control de permisos por usuario

CRUD completo de recursos

Arquitectura en capas (routes, controllers, services)

Manejo centralizado de errores

Variables de entorno

🛠️ Stack Tecnológico

Node.js

Express

MongoDB + Mongoose

JSON Web Tokens (JWT)

bcrypt

dotenv

nodemon

📂 Estructura del Proyecto
src/
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── services/
├── utils/
├── app.js
└── server.js

🔐 Autenticación
Register
POST /api/auth/register

{
  "name": "Jose",
  "email": "jose@test.com",
  "password": "123456"
}

Login
POST /api/auth/login

👤 Usuario autenticado
GET /api/users/me
Authorization: Bearer <TOKEN>

📦 Services (CRUD protegido)
POST   /api/services
GET    /api/services
PUT    /api/services/:id
DELETE /api/services/:id


🔒 Todas las rutas requieren JWT.

▶️ Ejecutar el proyecto localmente:
git clone https://github.com/tu-usuario/backend-api.git
cd backend-api
npm install
npm run dev

Variables de entorno (.env)
PORT=3000
MONGO_URI=mongodb://localhost:27017/backend-api
JWT_SECRET=your_secret_key

🎯 Objetivo del Proyecto:

Este proyecto fue desarrollado como parte de mi portfolio para demostrar conocimientos en:

Desarrollo backend con Node.js

APIs REST

Seguridad y autenticación

Arquitectura escalable y limpia

📬 Contacto:
José Ignacio Piva
📧 joseignaciopiva05@gmail.com

🔗 LinkedIn: https://www.linkedin.com/in/jose-piva-476172322/