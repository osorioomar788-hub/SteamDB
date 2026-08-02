# SteamDB — Catálogo de videojuegos (NestJS + MySQL + React)

Proyecto full-stack de práctica: un catálogo de videojuegos estilo SteamDB,
con backend en **NestJS** (patrón Controller/Service) sobre **MySQL**
(vía TypeORM), y frontend en **React** con filtro en vivo, orden, paginación,
y gráfica de historial de precios.

## Índice

- [Stack tecnológico](#stack-tecnológico)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Requisitos previos](#requisitos-previos)
- [Inicio rápido](#inicio-rápido)
- [1. Base de datos (MySQL)](#1-base-de-datos-mysql)
- [2. Backend (NestJS)](#2-backend-nestjs)
- [3. Frontend (React + Vite)](#3-frontend-react--vite)
- [Referencia de la API](#referencia-de-la-api)
- [Modelo de base de datos](#modelo-de-base-de-datos)
- [Variables de entorno](#variables-de-entorno)
- [Solución de problemas](#solución-de-problemas)

## Stack tecnológico

| Capa            | Tecnología                                              |
|-----------------|----------------------------------------------------------|
| Base de datos   | MySQL (administrado con MySQL Workbench)                  |
| Backend         | NestJS 10, TypeORM 0.3, class-validator, class-transformer |
| Frontend        | React 18, Vite 5, Recharts (gráficas)                      |
| Pruebas de API  | Postman                                                    |

## Estructura del proyecto

```
steamdb-project/
├── README.md                      
├── .gitignore
│
├── backend/                       # API NestJS
│   ├── .env.example                # Plantilla de variables de entorno
│   ├── nest-cli.json
│   ├── package.json
│   ├── tsconfig.json
│   ├── database/
│   │   └── seed.sql                # Crea las tablas e inserta 100 juegos + historial
│   └── src/
│       ├── main.ts                 # Punto de entrada (CORS, ValidationPipe)
│       ├── app.module.ts           # Conexión a MySQL (TypeORM)
│       └── games/                  # Módulo de juegos
│           ├── games.module.ts
│           ├── games.controller.ts # Rutas GET/POST/PATCH/PUT/DELETE
│           ├── games.service.ts    # Lógica de negocio y acceso a datos
│           ├── dto/
│           │   ├── create-game.dto.ts
│           │   ├── update-game.dto.ts
│           │   └── find-games-query.dto.ts
│           └── entities/
│               ├── game.entity.ts
│               └── price-history.entity.ts
│
└── frontend/                      # React + Vite
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx                 # Componente raíz: estado, filtros, paginación
        ├── App.css                 # Estilos
        ├── api/
        │   └── gamesApi.js         # Llamadas fetch al backend
        └── components/
            ├── SearchBar.jsx        # Buscador con filtro en vivo
            ├── PriceFilter.jsx      # Filtro por rango de precio
            ├── Pagination.jsx       # Controles de paginación
            ├── GameList.jsx         # Tabla con encabezados ordenables
            ├── GameForm.jsx         # Modal de crear/editar
            ├── GameDetailModal.jsx  # Modal de detalle (imagen + historial)
            └── PriceHistoryChart.jsx # Gráfica de historial de precios
```

## Requisitos previos

- [Node.js](https://nodejs.org/) 18 o superior (incluye `npm`)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/) + [MySQL Workbench](https://dev.mysql.com/downloads/workbench/)
- Git

## Inicio rápido

Para alguien que clona el repositorio por primera vez:

```bash
git clone https://github.com/osorioomar788-hub/SteamDB.git
cd SteamDB
```

Luego sigue las tres secciones de abajo, en orden: **base de datos → backend
→ frontend**.

## 1. Base de datos (MySQL)

1. Abre **MySQL Workbench** y conéctate a tu servidor local.
2. Abre el archivo `backend/database/seed.sql` como script SQL (File → Open SQL Script).
3. Ejecútalo completo (ícono de rayo amarillo / "Execute"). Esto:
   - Crea la base de datos `steamdb`.
   - **Borra y vuelve a crear** las tablas `games` y `price_history` (si ya
     habías agregado juegos a mano desde la app, se perderán al re-ejecutar
     este script — es para arrancar limpio).
   - Inserta 100 juegos de ejemplo, cada uno con una imagen placeholder y
     6 puntos de historial de precio (aprox. uno por mes).

## 2. Backend (NestJS)

```bash
cd backend
npm install
cp .env.example .env      # en Windows (CMD): copy .env.example .env
```

Edita `backend/.env` con tus credenciales reales de MySQL:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=tu_password
DB_DATABASE=steamdb
PORT=3000
```

Levanta el servidor en modo desarrollo (con recarga automática):

```bash
npm run start:dev
```

Debe salir en consola: `Backend corriendo en http://localhost:3000`

Otros scripts disponibles:

```bash
npm run build       # compila TypeScript a dist/
npm run start        # corre la versión ya compilada (sin watch)
npm run start:prod   # corre dist/main.js
```

## 3. Frontend (React + Vite)

En **otra terminal** (deja el backend corriendo):

```bash
cd frontend
npm install
npm run dev
```

Abre la URL que te muestre la terminal (normalmente `http://localhost:5173`).

Otros scripts disponibles:

```bash
npm run build       # genera la build de producción en dist/
npm run preview      # sirve esa build para probarla localmente
```

## Referencia de la API

Base URL local: `http://localhost:3000`

| Método | Ruta                          | Descripción                                                        |
|--------|-------------------------------|---------------------------------------------------------------------|
| GET    | `/games`                      | Lista juegos (paginado)                                              |
| GET    | `/games?search=zelda`         | Filtra por nombre (usado por el buscador en vivo del front)          |
| GET    | `/games?genre=RPG`            | Filtra por género                                                    |
| GET    | `/games?minPrice=100&maxPrice=500` | Filtra por rango de precio                                      |
| GET    | `/games?sortBy=price&order=DESC`   | Ordena por columna: `id`, `name`, `genre`, `price`, `lowestPrice`, `rating` |
| GET    | `/games?page=2&limit=10`      | Paginación                                                           |
| GET    | `/games/:id`                  | Un juego por id                                                      |
| GET    | `/games/:id/price-history`    | Historial de precios de ese juego (usado por la gráfica)             |
| POST   | `/games`                      | Crea un juego nuevo                                                  |
| PATCH  | `/games/:id`                  | Actualiza campos parciales                                           |
| PUT    | `/games/:id`                  | Reemplaza el registro completo                                       |
| DELETE | `/games/:id`                  | Elimina un juego                                                     |

Todos los query params de `GET /games` se pueden combinar entre sí:

```
GET /games?genre=RPG&minPrice=200&maxPrice=800&sortBy=rating&order=DESC&page=1&limit=10
```

**Respuesta de `GET /games`:**

```json
{
  "data": [
    { "id": 1, "name": "Grand Theft Auto V", "genre": "Accion", "price": 799, "lowestPrice": 679.15, "rating": 8.8, "imageUrl": "https://placehold.co/..." }
  ],
  "total": 100,
  "page": 1,
  "limit": 10,
  "totalPages": 10
}
```

**Body esperado para `POST` / `PUT` / `PATCH`:**

```json
{
  "name": "Half-Life 3",
  "genre": "Accion",
  "price": 599.00,
  "lowestPrice": 399.00,
  "rating": 9.5,
  "imageUrl": "https://placehold.co/400x300?text=Half-Life+3"
}
```

> `imageUrl` es opcional. Si no la mandas, el frontend muestra una portada
> placeholder genérica. En `PATCH` todos los campos son opcionales (solo
> mandas los que quieras cambiar); en `PUT` se espera el objeto completo.

**Historial de precios:** cada vez que el `price` de un juego cambia (por
`PATCH` o `PUT`), el backend guarda automáticamente un registro en
`price_history` con la fecha de hoy — no hay que hacer nada extra desde el
cliente.

## Modelo de base de datos

- **`games`**: `id` (PK), `name`, `genre`, `price`, `lowest_price`, `rating`, `image_url`
- **`price_history`**: `id` (PK), `game_id` (FK → `games.id`, `ON DELETE CASCADE`), `price`, `recorded_at`

Relación: un juego tiene **muchos** puntos de historial de precio (1:N).

## Variables de entorno

Archivo `backend/.env` (plantilla en `backend/.env.example`):

| Variable      | Descripción                         | Ejemplo       |
|---------------|--------------------------------------|---------------|
| `DB_HOST`     | Host del servidor MySQL               | `localhost`   |
| `DB_PORT`     | Puerto de MySQL                       | `3306`        |
| `DB_USERNAME` | Usuario de MySQL                      | `root`        |
| `DB_PASSWORD` | Contraseña de MySQL                   | `tu_password` |
| `DB_DATABASE` | Nombre de la base de datos             | `steamdb`     |
| `PORT`        | Puerto en el que corre el backend      | `3000`        |

El frontend no necesita archivo `.env`: la URL del backend está fija en
`frontend/src/api/gamesApi.js` (`http://localhost:3000/games`). Si cambias
el puerto del backend, actualiza esa constante también.

## Solución de problemas

- **`Error: connect ECONNREFUSED` al levantar el backend** → MySQL no está
  corriendo, o los datos de `backend/.env` no coinciden con tu servidor.
- **El frontend carga pero la tabla sale vacía / error de red** → revisa que
  el backend esté corriendo en el puerto 3000 y que hayas corrido
  `seed.sql`.
- **Error de CORS en el navegador** → confirma que el backend siga teniendo
  `app.enableCors()` en `main.ts` (ya viene así por defecto).
- **`npm install` tira muchos `npm warn deprecated`** → es normal, son
  advertencias de dependencias internas de NestJS/TypeORM, no rompen nada.
  Evita correr `npm audit fix --force`, puede romper versiones compatibles.
