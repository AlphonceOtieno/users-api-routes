# User APIs Guide

## Project Structure

```
UserApis/
├── index.js              # Main server file
├── package.json          # Dependencies
├── routes/
│   └── users.js          # Users API routes
└── middleware/           # (for future use)
```

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run the server
```bash
node index.js
```

Server will start on `http://localhost:5000`

---

## Available Endpoints

### Users API (`/api/users`)

#### 1. Get All Users
```
GET /api/users
```
**Response:**
```json
[
  { "id": 1, "name": "John Doe", "email": "john@example.com" },
  { "id": 2, "name": "Jane Smith", "email": "jane@example.com" }
]
```

#### 2. Get User by ID
```
GET /api/users/1
```
**Response:**
```json
{ "id": 1, "name": "John Doe", "email": "john@example.com" }
```

#### 3. Create New User
```
POST /api/users
Content-Type: application/json

{
  "name": "Alice Johnson",
  "email": "alice@example.com"
}
```
**Response (201 Created):**
```json
{ "id": 3, "name": "Alice Johnson", "email": "alice@example.com" }
```

#### 4. Update User
```
PUT /api/users/1
Content-Type: application/json

{
  "name": "John Updated",
  "email": "john.updated@example.com"
}
```
**Response:**
```json
{ "id": 1, "name": "John Updated", "email": "john.updated@example.com" }
```

#### 5. Delete User
```
DELETE /api/users/1
```
**Response:**
```json
{
  "message": "User deleted",
  "user": { "id": 1, "name": "John Doe", "email": "john@example.com" }
}
```

---

## How to Add More Routes

### Step 1: Create a new route file
Create a file like `routes/products.js`:

```javascript
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Get all products' });
});

router.post('/', (req, res) => {
  res.json({ message: 'Create product' });
});

module.exports = router;
```

### Step 2: Import and mount in `index.js`
```javascript
const productsRoutes = require('./routes/products');
app.use('/api/products', productsRoutes);
```

### Step 3: Restart the server
```bash
node index.js
```

---

## Testing Your API

### Using cURL
```bash
# Get all users
curl http://localhost:5000/api/users

# Create a user
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob","email":"bob@example.com"}'

# Get user by ID
curl http://localhost:5000/api/users/1

# Update user
curl -X PUT http://localhost:5000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob Updated"}'

# Delete user
curl -X DELETE http://localhost:5000/api/users/1
```

### Using VS Code REST Client Extension
Install the [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) extension and create a `requests.http` file in your project:

```http
### Get all users
GET http://localhost:5000/api/users

### Get user by ID
GET http://localhost:5000/api/users/1

### Create user
POST http://localhost:5000/api/users
Content-Type: application/json

{
  "name": "Alice",
  "email": "alice@example.com"
}

### Update user
PUT http://localhost:5000/api/users/1
Content-Type: application/json

{
  "name": "Alice Updated",
  "email": "alice.new@example.com"
}

### Delete user
DELETE http://localhost:5000/api/users/1
```

---

## Next Steps

1. **Add Database**: Connect to MongoDB, PostgreSQL, or MySQL instead of mock data
2. **Add Validation**: Use libraries like `joi` or `express-validator`
3. **Add Authentication**: Implement JWT for protecting routes
4. **Add More Routes**: Follow the same pattern to add Products, Orders, etc.
5. **Environment Variables**: Use `dotenv` for sensitive configurations

---

## Project Structure Examples

### Example: Adding Products Route
After creating `routes/products.js`, your structure becomes:

```
routes/
├── users.js
└── products.js
```

Mount it in `index.js`:
```javascript
const productsRoutes = require('./routes/products');
app.use('/api/products', productsRoutes);
```

### Example: Adding Orders Route
Same pattern:

```
routes/
├── users.js
├── products.js
└── orders.js
```

---

## Troubleshooting

**Port already in use?**
- Change `PORT` in `index.js` or kill the process using port 5000

**Module not found?**
- Make sure you ran `npm install`
- Check file paths are correct

**Cannot POST/PUT?**
- Ensure `app.use(express.json())` is in `index.js`
- Check your request has `Content-Type: application/json` header
