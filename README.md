# Node.js Bulletin Board API

NestJS backend API for the Angular Bulletin Board application.

## Features

- **Categories** - Listing categories with hierarchical structure
- **Search** - Full-text search with filters (price, location, condition)
- **Favorites** - Save and manage favorite listings
- **Messages** - User-to-user messaging system
- **Profiles** - User profile management with ratings

## Tech Stack

- NestJS
- TypeScript
- Class Validator / Class Transformer
- Swagger/OpenAPI documentation

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run start:dev

# Build for production
npm run build
npm run start:prod
```

## API Documentation

Swagger UI available at: `http://localhost:8080/api`

## Environment Variables

Create a `.env` file:

```
PORT=8080
```

## Endpoints

| Resource | Endpoints |
|----------|-----------|
| Categories | GET /api/categories |
| Search | GET/POST /api/search |
| Favorites | GET/POST/DELETE /api/favorites |
| Messages | GET/POST /api/messages |
| Profiles | GET/PUT /api/profiles |

## Related

- Frontend: [angular-bulletin-board](../angular-bulletin-board)
