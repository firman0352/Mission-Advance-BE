# Mission Advance Backend

REST API for movie management and user authentication.

## Quick Start

```bash
npm install
npm run dev
```

## Environment Variables

Create a `.env` file in the root directory:

```env
# Application
PORT=3000
APP_URL=http://localhost:3000

# Database
DB_HOST=
DB_USERNAME=
DB_PASSWORD=
DB_NAME=

# JWT
JWT_SECRET=

# SMTP (Email)
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
```

## API Endpoints

**Base URL:** `http://localhost:3000/api`

### Auth Routes

#### POST `/register`
Register a new user.

**Request Body:**
```json
{
  "fullName": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `201 Created`
```json
{
  "message": "User registered successfully",
  "user": { ... }
}
```

---

#### POST `/login`
Authenticate user and get JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

---

#### GET `/verify`
Verify user email address.

**Query Parameters:**
- `token` (required) - Email verification token

**Example:** `/verify?token=verification_token_here`

**Response:** `200 OK`
```json
{
  "message": "Email verified successfully"
}
```

---

#### GET `/profile`
Get authenticated user's profile.

**Authentication:** Required (JWT Token)

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:** `200 OK`
```json
{
  "user": {
    "id": 1,
    "fullName": "John Doe",
    "username": "johndoe",
    "email": "john@example.com",
    "avatar": "url_to_avatar",
    ...
  }
}
```

---

#### PATCH `/upload-avatar`
Upload user avatar image.

**Authentication:** Required (JWT Token)

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Form Data:**
- `avatar` (required) - Image file

**Response:** `200 OK`
```json
{
  "message": "Avatar uploaded successfully"
}
```

---

### Movie Routes

#### GET `/movies`
Get all movies with optional filters.

**Query Parameters:**
- `genre` (optional) - Filter by genre
- `search` (optional) - Search by title or description
- `sortBy` (optional) - Sort field (e.g., "title", "createdAt")
- `order` (optional) - Sort order ("ASC" or "DESC")

**Example:** `/movies?genre=action&sortBy=title&order=ASC&search=Batman`

**Response:** `200 OK`
```json
{
  "movies": [
    {
      "id": 1,
      "title": "Movie Title",
      "description": "Movie description",
      "genre": "action",
      ...
    }
  ]
}
```

---

### Authentication

Protected endpoints require JWT token in header:
```
Authorization: Bearer <jwt_token>
```

## Tech Stack

- Node.js + Express.js
- MySQL + Sequelize ORM
- JWT + bcrypt
- Nodemailer + Multer
