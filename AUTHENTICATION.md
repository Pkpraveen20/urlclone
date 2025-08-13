# Authentication System

This application now uses a proper authentication system with user registration and login functionality.

## Features

- **User Registration**: New users can create accounts with username, email, and password
- **User Login**: Existing users can log in with username and password
- **Password Authentication**: Secure password-based authentication
- **Demo Account**: A demo account is available for testing
- **Dual Storage**: Uses JSON server when available, falls back to localStorage

## Demo Account

- **Username**: demo
- **Password**: demo123

## Database Structure

The application uses a JSON server with the following structure:

```json
{
  "users": [
    {
      "id": "1",
      "username": "demo",
      "password": "demo123",
      "email": "demo@example.com",
      "createdAt": "2025-01-01T00:00:00.000Z"
    }
  ],
  "urls": [...]
}
```

## Storage Options

### Option 1: JSON Server (Recommended)

- Start the JSON server: `npm run server` or `npx json-server --watch db.json --port 3001`
- Data persists in the db.json file
- Supports full CRUD operations

### Option 2: LocalStorage (Fallback)

- Works immediately without any server setup
- Data persists in browser localStorage
- Automatically initializes with demo user
- Perfect for development and testing

## API Endpoints

- `GET /users` - Get all users
- `POST /users` - Create a new user

## Security Notes

- Passwords are stored in plain text for demo purposes
- In production, passwords should be hashed using bcrypt or similar
- Consider implementing JWT tokens for session management
- Add input validation and sanitization

## Usage

### Quick Start (LocalStorage)

1. Start the React application: `npm run dev`
2. Navigate to the login page
3. Use the demo account or create a new account
4. All data will be stored in browser localStorage

### Full Setup (JSON Server)

1. Start the JSON server: `npm run server` or run `start-server.bat`
2. Start the React application: `npm run dev`
3. Navigate to the login page
4. Use the demo account or create a new account
5. Data will be stored in db.json file

## Troubleshooting

- If login/registration doesn't work, check the browser console for errors
- The system automatically falls back to localStorage if JSON server is unavailable
- Clear browser localStorage to reset all user data
