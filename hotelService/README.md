# Hotel Service

The Hotel Service is the hotel-domain microservice in the
[Airbnb Scalable Project](https://github.com/Anurag07-07/Airbnb_Scalable_Project).
It provides a versioned HTTP API for creating, reading, updating, and soft deleting
hotel records, backed by MySQL through Sequelize.

## Technology Stack

- Node.js
- TypeScript
- Express 5
- Sequelize 6
- MySQL and `mysql2`
- Zod
- Winston and `winston-daily-rotate-file`
- `async_hooks` for correlation IDs
- UUID for correlation ID generation
- dotenv
- ts-node and Nodemon
- Sequelize CLI

## Architecture

The service follows a layered request flow:

```text
Router -> Validator -> Controller -> Service -> Repository -> Sequelize Model
```

- **Routers** register API paths.
- **Validators** validate request bodies with Zod.
- **Controllers** handle HTTP status codes and response envelopes.
- **Services** contain application-level operations.
- **Repositories** execute database operations.
- **Models** map application objects to the `hotels` MySQL table.
- **Middleware** adds correlation IDs and handles application errors.

## Project Structure

```text
hotelService/
|-- src/
|   |-- config/
|   |   |-- db.config.js
|   |   |-- index.ts
|   |   |-- logger.config.ts
|   |   `-- sequelize.config.js
|   |-- controllers/
|   |   |-- hotel.controller.ts
|   |   `-- ping.controller.ts
|   |-- db/
|   |   |-- migrations/
|   |   `-- models/
|   |-- dtos/
|   |   `-- hotel.dtos.ts
|   |-- middlewares/
|   |   |-- correlation.middleware.ts
|   |   `-- error.middleware.ts
|   |-- repository/
|   |   `-- hotel.repo.ts
|   |-- routers/
|   |   |-- v1/
|   |   `-- v2/
|   |-- services/
|   |   `-- hotel.service.ts
|   |-- utils/
|   |   |-- errors/
|   |   `-- helpers/
|   |-- validators/
|   `-- server.ts
|-- .sequelizerc
|-- .gitignore
|-- package.json
`-- tsconfig.json
```

## Prerequisites

- Node.js and npm
- MySQL 8 or a compatible MySQL server
- A MySQL database for development

## Local Setup

1. Enter the service directory:

   ```powershell
   cd C:\AJ\Project\airBnb\hotelService
   ```

2. Install dependencies:

   ```powershell
   npm install
   ```

3. Create a `.env` file in `hotelService/`:

   ```env
   PORT=3001
   DB_HOST=localhost
   DB_USER=your_mysql_user
   DB_PASSWORD=your_mysql_password
   DB_NAME=airbnb_dev
   ```

   `.env` is ignored by Git. Do not commit database credentials.

4. Create the database:

   ```sql
   CREATE DATABASE airbnb_dev;
   ```

5. Apply migrations:

   ```powershell
   npm run migrate
   ```

6. Start the service:

   ```powershell
   npm run dev
   ```

   `npm start` runs the server once with `ts-node`.

The default URL is `http://localhost:3001`.

## Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3001` | HTTP server port |
| `DB_HOST` | `localhost` | MySQL host |
| `DB_USER` | `root` | MySQL username |
| `DB_PASSWORD` | `root` | MySQL password |
| `DB_NAME` | `test_db` | MySQL database name |

The application and Sequelize CLI both read these variables from `.env`.

## Running Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start once with `ts-node` |
| `npm run dev` | Start with Nodemon and reload on file changes |
| `npm run migrate` | Apply pending Sequelize migrations |
| `npm run rollback` | Undo the latest Sequelize migration |
| `.\node_modules\.bin\tsc.cmd --noEmit` | Run strict TypeScript validation |

## API Routes

All hotel routes are mounted under `/api/v1`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/v1/ping/` | Ping endpoint; expects the body to contain a `message` field because body validation is applied |
| `GET` | `/api/v1/ping/health` | Returns `OK` |
| `POST` | `/api/v1/hotels/` | Create a hotel |
| `GET` | `/api/v1/hotels/` | Get all hotels whose `deleted_at` value is null |
| `GET` | `/api/v1/hotels/:id` | Get a hotel by numeric ID |
| `PUT` | `/api/v1/hotels/:id` | Update a hotel |
| `DELETE` | `/api/v1/hotels/:id` | Soft delete a hotel by setting `deleted_at` |
| `GET` | `/api/v2/*` | No v2 routes are currently implemented |

### Hotel Payload

The create and update validators accept:

```json
{
  "name": "Ocean View Hotel",
  "address": "123 Beach Road",
  "location": "Goa",
  "rating": "4.5",
  "ratingCount": "120"
}
```

`name`, `address`, and `location` are required and must be non-empty strings.
`rating` and `ratingCount` are optional strings in the current Zod validator.

### Successful Create Response

```json
{
  "message": "Hotel Created Successfully",
  "success": true,
  "data": {
    "id": 1,
    "name": "Ocean View Hotel",
    "address": "123 Beach Road",
    "location": "Goa",
    "rating": "4.5",
    "ratingCount": "120"
  }
}
```

## API Examples

Health check:

```powershell
curl http://localhost:3001/api/v1/ping/health
```

Create a hotel:

```powershell
curl -X POST http://localhost:3001/api/v1/hotels/ `
  -H "Content-Type: application/json" `
  -d '{\"name\":\"Ocean View Hotel\",\"address\":\"123 Beach Road\",\"location\":\"Goa\",\"rating\":\"4.5\",\"ratingCount\":\"120\"}'
```

Get all active hotels:

```powershell
curl http://localhost:3001/api/v1/hotels/
```

Get a hotel by ID:

```powershell
curl http://localhost:3001/api/v1/hotels/1
```

Update a hotel:

```powershell
curl -X PUT http://localhost:3001/api/v1/hotels/1 `
  -H "Content-Type: application/json" `
  -d '{\"name\":\"Updated Ocean View Hotel\",\"address\":\"123 Beach Road\",\"location\":\"Goa\",\"rating\":\"4.7\",\"ratingCount\":\"125\"}'
```

Soft delete a hotel:

```powershell
curl -X DELETE http://localhost:3001/api/v1/hotels/1
```

## Database and Migrations

The migration chain creates and evolves the `hotels` table:

| Migration | Change |
| --- | --- |
| `20261226164239-create-table-hotel.ts` | Creates `id`, `name`, `address`, `location`, `created_at`, and `updated_at` |
| `20261227193732-add-rating-column.ts` | Adds `rating` and `rating_count` |
| `20261228214110-add-column-deletedAt.ts` | Adds nullable `deleted_at` |

Sequelize CLI paths are configured in `.sequelizerc`:

```text
models     -> src/db/models
migrations -> src/db/migrations
seeders    -> src/db/seeders
config     -> src/config/sequelize.config.js
```

Generate a migration:

```powershell
npx sequelize-cli migration:generate --name describe-the-change
```

Apply migrations:

```powershell
npm run migrate
```

Undo the latest migration:

```powershell
npm run rollback
```

## Logging and Correlation IDs

- Each request receives an `x-correlation-id` header value.
- The ID is stored in `AsyncLocalStorage` and attached to Winston JSON logs.
- The console and daily rotating file transports are enabled.
- Logs are written to `logs/YYYY-MM-DD-app.log`.
- Rotated files are retained for 14 days.
- The maximum log file size is 20 MB.

## Error Handling

Application errors use custom classes for common HTTP statuses, including 400,
401, 403, 404, 409, 500, and 501. A typical application error response is:

```json
{
  "success": false,
  "message": "Hotel not Found!!"
}
```

Invalid Zod request bodies return HTTP 400 with:

```json
{
  "message": "Invalid request body",
  "success": false,
  "error": {}
}
```

## Current Implementation Notes

- The ping route currently runs Zod body validation on a `GET` request.
- The hotel route for `GET /:id` is registered before `GET /health`, so
  `GET /api/v1/hotels/health` may be interpreted as a request for hotel ID
  `health`; no hotel health route is currently functional.
- The hotel validator declares ratings as strings, while the DTO declares
  ratings as numbers and the Sequelize model declares them as integers.
- The database migration declares `rating` as `DECIMAL(3,2)`, while the model
  declares it as an integer; align these types before adding stricter data
  validation or decimal ratings.
- A soft delete sets `deleted_at` instead of removing the row.
- The delete controller responds with HTTP 301. This is nonstandard for delete
  operations and should be changed to an appropriate success status.
- `getAllHotels()` checks `deleted_at IS NULL`; an empty result is returned as
  an empty array rather than as a not-found error.
- The v2 router is an empty scaffold.
- No automated test suite is configured.
- MongoDB-backed log storage is not implemented.
- Authentication and authorization are not implemented.
- The service authenticates the Sequelize connection inside `app.listen` and
  does not configure a production shutdown or reconnect lifecycle.

## Development Status

Implemented:

- [x] Express and TypeScript server setup
- [x] API v1 ping and hotel routing
- [x] Zod request validation
- [x] Correlation ID middleware
- [x] Winston console and rotating-file logging
- [x] Custom application error classes
- [x] MySQL and Sequelize configuration
- [x] Hotel create, read, update, and soft-delete operations
- [x] Hotel rating and soft-delete migrations
- [x] Controller, service, and repository layers

Not yet implemented:

- [ ] API v2 routes
- [ ] Automated tests
- [ ] Authentication and authorization
- [ ] Docker/container setup
- [ ] MongoDB log storage
- [ ] Production connection lifecycle handling
