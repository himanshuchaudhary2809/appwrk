# Node.js Express MySQL Server

A RESTful API server built with Node.js, Express.js, and MySQL, following best practices.

## Features

- Express.js framework
- MySQL database integration with connection pooling
- Environment configuration
- Error handling middleware
- Security headers with helmet
- CORS enabled
- Request body parsing
- MVC architecture
- API routing
- Basic user CRUD operations

## Project Structure

```
src/
├── config/         # Configuration files
├── controllers/    # Route controllers
├── models/        # Database models
├── routes/        # API routes
├── middleware/    # Custom middleware
└── app.js         # Application entry point
```

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and update the values:
   ```bash
   cp .env.example .env
   ```
4. Create your MySQL database and update the `.env` file with your database credentials

## Running the Application

Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

- GET /api/users - Get all users
- GET /api/users/:id - Get a user by ID
- POST /api/users - Create a new user

## Database Setup

Create a users table in your MySQL database:

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Security Features

- Helmet.js for security headers
- CORS protection
- Body parsing limits
- Error handling middleware
- Database query parameterization

## Environment Variables

- `PORT` - Server port (default: 3000)
- `DB_HOST` - Database host
- `DB_USER` - Database user
- `DB_PASSWORD` - Database password
- `DB_NAME` - Database name
- `NODE_ENV` - Environment (development/production)
