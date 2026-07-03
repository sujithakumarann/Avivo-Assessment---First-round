# User Management Backend

This project is the backend service for the User Management application built as part of a full-stack assessment. It is developed using Node.js, Express.js, and MySQL and provides APIs to fetch user data stored in a MySQL database.

## Tech Stack

- Node.js
- Express.js
- MySQL
- MySQL2
- dotenv
- Nodemon

## Getting Started

### 1. Install dependencies

```bash
cd server
npm install
```

### 2. Configure environment variables

Create a `.env` file by copying `.env.example` and update it with your MySQL credentials.

```env
PORT=4000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=user_management
```

### 3. Create the database

Run the SQL script inside the `sql` folder.

```bash
mysql -u root -p < sql/schema.sql
```

This will create the required database and users table.

### 4. Seed sample data

```bash
npm run seed
```

This command inserts sample user records into the database.

### 5. Start the server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server runs on:

```
http://localhost:3000
```

## API Endpoints

### Get all users

```
GET /users
```

Returns all users stored in the database.

### Health check

```
GET /health
```

Returns a simple response to verify that the server is running.

## Project Structure

```
server/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── app.js
│   ├── server.js
│   └── seed.js
├── sql/
│   └── schema.sql
├── .env
├── package.json
└── README.md
```

## Notes

- Database configuration is managed using environment variables.
- Parameterized queries are used to avoid SQL injection.
- Mock data is included to make testing easier.
- The project follows a simple folder structure to keep the code organized and easy to maintain.

## Author

**Sujitha Kumaran**

GitHub: https://github.com/sujithakumarann

LinkedIn: https://www.linkedin.com/in/sujithakumaran