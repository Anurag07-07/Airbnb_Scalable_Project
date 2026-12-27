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
- The migration includes an undo operation that drops the `hotels` table
- Initial `.env` setup is present for local development

## Project Structure

```text
hotelService/
|-- src/
|   |-- config/
|   |   |-- config.ts                 # Sequelize environment configuration
|   |   |-- index.ts                  # Application environment configuration
|   |   |-- logger.config.ts          # Winston configuration
|   |   `-- sequelize.config.js       # Sequelize TypeScript bootstrap
|   |-- controllers/
|   |   `-- ping.controller.ts
|   |-- db/
|   |   |-- migrations/
|   |   |   `-- create-table-hotel.ts
|   |   `-- models/
|   |       `-- index.js
|   |-- middlewares/
|   |   |-- correlation.middleware.ts
|   |   `-- error.middleware.ts
|   |-- routers/
|   |   |-- v1/
|   |   `-- v2/
|   |-- utils/
|   |   |-- errors/
|   |   `-- helpers/
|   `-- validators/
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
   PORT=3000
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

The default server URL is `http://localhost:3000`, unless `PORT` is changed in `.env`.

## Database and Sequelize Workflow

Sequelize ORM provides JavaScript and TypeScript representations for database communication, while `mysql2` is the MySQL driver used by Sequelize.

The `.sequelizerc` file maps Sequelize CLI paths to this project's structure:

```text
seeders     -> src/db/seeders
migrations  -> src/db/migrations
models      -> src/db/models
config      -> src/config/config.ts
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
curl http://localhost:3000/api/v1/ping/health
```

Expected response:

```text
OK
```

Ping endpoint:

```bash
curl http://localhost:3000/api/v1/ping/
```

The route has Zod body validation, so body requirements and validation behavior should be verified before relying on this route.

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
- [x] Sequelize CLI path configuration

Not yet implemented:

- [ ] Hotel CRUD API
- [ ] Sequelize hotel model
- [ ] Hotel service and repository layers
- [ ] API v2 routes
- [ ] Automated tests
- [ ] Docker/container setup
- [ ] MongoDB-backed log storage
- [ ] Authentication and authorization
- [ ] Production-ready database connection lifecycle

## Known Implementation Notes

- The ping route currently applies body validation to a `GET` request. This may need to be changed to an appropriate HTTP method or validation target.
- The v2 router is currently only a scaffold.
- Log storage in MongoDB is marked as future work.
- The existing `.env` file contains local credentials and is ignored by Git; a fresh setup should use environment-specific credentials instead.
- The TypeScript project has been checked with `tsc --noEmit` successfully.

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
- Added `rating` and `rating_count` columns to the database.

- Added `hotel Models`  
- and setup the `database connection` 