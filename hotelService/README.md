# Hotel Service

The Hotel Service is the hotel-domain microservice in the Airbnb Scalable Project. It is being developed with Node.js, Express, TypeScript, Sequelize, and MySQL.

This README reflects the implementation currently present in this service. Features not listed here should be considered planned or not yet implemented.

## Technology Stack

- Node.js
- TypeScript
- Express.js
- Sequelize ORM
- MySQL and `mysql2`
- Zod for request validation
- Winston and Winston Daily Rotate File for logging
- UUID for correlation IDs
- dotenv for environment configuration
- Nodemon and ts-node for development
- Sequelize CLI for migrations
- `http-status-codes` for named HTTP response codes

## Completed Features

### Application setup

- Express server configured in TypeScript
- API versioned routing for `/api/v1` and `/api/v2`
- JSON request body parsing
- Environment-based server and database configuration
- Strict TypeScript compilation with the existing source configuration

### API routes

| Method | Endpoint | Current behavior |
| --- | --- | --- |
| `GET` | `/api/v1/ping/` | Runs Zod validation and then returns `Pong!` |
| `GET` | `/api/v1/ping/health` | Returns `OK` with HTTP 200 |
| `POST` | `/api/v1/hotels/` | Validates and creates a hotel |
| `GET` | `/api/v1/hotels/` | Returns all hotels that have not been soft deleted |
| `GET` | `/api/v1/hotels/:id` | Finds a hotel by ID |
| `DELETE` | `/api/v1/hotels/:id` | Soft deletes a hotel by setting `deleted_at` |
| `GET` | `/api/v1/hotels/health` | A hotel health route is defined, but `/:id` may match it first |
| `ALL` | `/api/v2/*` | Router scaffold exists; no routes are implemented yet |

The ping response is:

```json
{
  "message": "Pong!"
}
```

### Request handling

- Correlation IDs are generated with UUID
- Correlation IDs are stored in `AsyncLocalStorage` and available to the logger
- JSON request-body and query-parameter Zod validators are available
- Custom HTTP error types are defined for 400, 401, 403, 404, 409, 500, and 501 responses
- Application and generic error middleware are registered

### Logging

- Console logging
- JSON-formatted log output
- Correlation ID included in log entries
- Daily rotated log files under `logs/`
- Log retention is configured for 14 days
- Maximum log file size is configured for 20 MB

### Database setup

- MySQL is configured through Sequelize
- `.sequelizerc` directs Sequelize CLI to the service configuration, migrations, models, and seeders directories
- A hotel migration creates the `hotels` table with:
  - `id`
  - `name`
  - `address`
  - `location`
  - `created_at`
  - `updated_at`
- An add-rating migration adds `rating` and `rating_count` columns
- A deleted-at migration adds `deleted_at` to support soft deletion
- A Sequelize `Hotel` model maps the hotel table to the TypeScript application
- The service authenticates the Sequelize database connection during server startup
- Hotel request data is described by a Zod validator and a TypeScript DTO
- `getAllHotels()` excludes records with a non-null `deleted_at` value
- `DELETE /api/v1/hotels/:id` sets `deleted_at` instead of removing the database record
- The migration includes an undo operation that drops the `hotels` table
- Initial `.env` setup is present for local development

## Project Structure

```text
hotelService/
|-- src/
|   |-- config/
|   |   |-- db.config.js             # Sequelize CLI database configuration
|   |   |-- index.ts                 # Application environment configuration
|   |   |-- logger.config.ts         # Winston configuration
|   |   `-- sequelize.config.js      # Sequelize TypeScript bootstrap
|   |-- controllers/
|   |   |-- hotel.controller.ts
|   |   `-- ping.controller.ts
|   |-- db/
|   |   |-- migrations/
|   |   |   |-- 20261226164239-create-table-hotel.ts
|   |   |   |-- 20261227193732-add-rating-column.ts
|   |   |   `-- 20261228214110-add-column-deletedAt.ts
|   |   `-- models/
|   |       |-- hotel.ts
|   |       |-- index.js
|   |       `-- sequelize.ts
|   |-- dtos/
|   |   `-- hotel.dtos.ts
|   |-- middlewares/
|   |   |-- correlation.middleware.ts
|   |   `-- error.middleware.ts
|   |-- repository/
|   |   `-- hotel.repo.ts
|   |-- routers/
|   |   |-- v1/
|   |   |   |-- hotel.router.ts
|   |   |   |-- index.router.ts
|   |   |   `-- ping.router.ts
|   |   `-- v2/
|   |-- services/
|   |   `-- hotel.service.ts
|   |-- utils/
|   |   |-- errors/
|   |   `-- helpers/
|   `-- validators/
|       |-- hotel.validator.ts
|       |-- index.ts
|       `-- ping.validator.ts
|-- .sequelizerc
|-- .env
|-- package.json
`-- tsconfig.json
```

## Prerequisites

- Node.js and npm
- A running MySQL server
- A database created for local development

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file at `hotelService/.env`:

   ```env
   PORT=3001
   DB_USER=your_mysql_user
   DB_NAME=airbnb_dev
   DB_PASSWORD=your_mysql_password
   DB_HOST=localhost
   ```

   `.env` is ignored by Git and must not be committed.

3. Create the MySQL database:

   ```sql
   CREATE DATABASE airbnb_dev;
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

   Or run it once with:

   ```bash
   npm start
   ```

The default server URL is `http://localhost:3001`, unless `PORT` is changed in `.env`.

## Database and Sequelize Workflow

Sequelize ORM provides JavaScript and TypeScript representations for database communication, while `mysql2` is the MySQL driver used by Sequelize.

The `.sequelizerc` file maps Sequelize CLI paths to this project's structure:

```text
seeders     -> src/db/seeders
migrations  -> src/db/migrations
models      -> src/db/models
config      -> src/config/sequelize.config.js
```

Generate a migration:

```bash
npx sequelize-cli migration:generate --name create-table-hotel
```

Apply pending migrations:

```bash
npx sequelize-cli db:migrate
```

Undo the most recent migration:

```bash
npx sequelize-cli db:migrate:undo
```

### Migration vs. Seeder vs. Model

- **Migrations** version database structure changes such as creating or altering tables.
- **Seeders** add or update sample/database seed data.
- **Models** represent database tables and the application-side Sequelize data structure.
- Models describe application representation; migrations are used to change database structure.

## API Examples

Health check:

```bash
curl http://localhost:3001/api/v1/ping/health
```

Expected response:

```text
OK
```

Ping endpoint:

```bash
curl http://localhost:3001/api/v1/ping/
```

The route has Zod body validation, so body requirements and validation behavior should be verified before relying on this route.

Create a hotel:

```bash
curl -X POST http://localhost:3001/api/v1/hotels/ \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ocean View Hotel",
    "address": "123 Beach Road",
    "location": "Goa",
    "rating": "4.5",
    "ratingCount": "120"
  }'
```

Get a hotel by ID:

```bash
curl http://localhost:3001/api/v1/hotels/1
```

Get all active hotels:

```bash
curl http://localhost:3001/api/v1/hotels/
```

Soft delete a hotel:

```bash
curl -X DELETE http://localhost:3001/api/v1/hotels/1
```

## Current Development Status

Implemented:

- [x] TypeScript Express application
- [x] API v1 and v2 router structure
- [x] Ping health endpoint
- [x] Ping handler
- [x] Zod request validators
- [x] Correlation ID middleware
- [x] Winston console and file logging
- [x] Custom application error classes
- [x] MySQL/Sequelize configuration
- [x] Hotel table migration
- [x] Hotel rating migration
- [x] Sequelize hotel model
- [x] Hotel DTO and Zod validator
- [x] Hotel controller, service, and repository layers
- [x] Create hotel endpoint
- [x] Get hotel by ID endpoint
- [x] Get all active hotels endpoint
- [x] Soft-delete hotel endpoint
- [x] `deleted_at` database column
- [x] Sequelize CLI path configuration

Not yet implemented:

- [ ] Complete Hotel CRUD API
- [ ] Update hotel endpoint
- [ ] API v2 routes
- [ ] Automated tests
- [ ] Docker/container setup
- [ ] MongoDB-backed log storage
- [ ] Authentication and authorization
- [ ] Production-ready database connection lifecycle

## Known Implementation Notes

- The ping route currently applies body validation to a `GET` request. This may need to be changed to an appropriate HTTP method or validation target.
- The hotel validator currently accepts `rating` and `ratingCount` as strings, while the DTO and repository use numbers.
- The hotel router defines `/:id` before `/health`, so `/api/v1/hotels/health` may be captured as an ID request.
- Soft deletion is manual in the repository; Sequelize does not yet have a configured `paranoid` model option.
- The delete handler currently responds with HTTP `301 MOVED PERMANENTLY`, which is not the usual HTTP status for a successful deletion.
- The update hotel handler is only a `501 Not Implemented` placeholder.
- The repository's `getAllHotels()` checks `deleted_at`, but an empty array is truthy, so it will not trigger the not-found error.
- The v2 router is currently only a scaffold.
- Log storage in MongoDB is marked as future work.
- The existing `.env` file contains local credentials and is ignored by Git; a fresh setup should use environment-specific credentials instead.
- The TypeScript project has been checked with `tsc --noEmit` successfully.
- The migration adds `rating` as a DECIMAL column, while the current Sequelize model declares it as an integer.

## Validation

Run the TypeScript compiler:

```bash
./node_modules/.bin/tsc.cmd --noEmit
```

On systems where the npm PowerShell scripts are allowed, the equivalent npm/npx workflow can also be used:

```bash
npx tsc --noEmit
```

## Day 2

- Added `sequelize.config.js` to register TypeScript code.
- Added a migration for the `rating` and `rating_count` columns.
- Added the Sequelize `Hotel` model.
- Added hotel DTO and Zod validation.
- Set up the Sequelize MySQL database connection.
- Added controller, service, and repository layers for hotels.
- Added `POST /api/v1/hotels/` and `GET /api/v1/hotels/:id` routes.

# Day 3

- Added a migration for the `deleted_at` column.
- Added `deletedAt` to the Sequelize `Hotel` model.
- Added the get-all-hotels handler and repository query.
- Get-all-hotels now filters out records whose `deleted_at` value is set.
- Implemented a hotel soft-delete handler using the controller, service, and repository layers.
- Soft deletion sets `deleted_at` to the current date instead of removing the database row.
