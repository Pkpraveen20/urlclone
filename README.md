# URL Shortener Clone

A modern URL shortening application built with React, TypeScript, and TanStack Router.

## Features

- 🔗 URL shortening with custom short codes
- 📱 QR code generation for shortened URLs
- 👤 User authentication (login/logout)
- 📊 Analytics and link management
- 🎨 Modern UI with Tailwind CSS
- 📱 Responsive design

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

You need to run both the frontend and backend servers:

1. **Start the backend server** (JSON Server):

   ```bash
   npm run server
   ```

   This will start the backend on `http://localhost:3000`

2. **Start the frontend development server** (in a new terminal):
   ```bash
   npm run dev
   ```
   This will start the frontend on `http://localhost:5173`

### Usage

1. Open your browser and navigate to `http://localhost:5173`
2. You'll be redirected to the login page if not authenticated
3. Enter a username and select a role (user/admin) to log in
4. Use the application to create short URLs and QR codes
5. Click the logout button to sign out

## Project Structure

```
src/
├── api/           # API functions
├── auth/          # Authentication store
├── components/    # Reusable components
├── pages/         # Page components
├── router/        # Routing configuration
├── sidebar/       # Sidebar page components
└── type/          # TypeScript type definitions
```

## Technologies Used

- **Frontend**: React, TypeScript, Vite
- **Routing**: TanStack Router
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **Backend**: JSON Server (mock API)
- **QR Codes**: qrcode.react
- **Icons**: FontAwesome
- **Animations**: Framer Motion

## API Endpoints

The application uses JSON Server with the following endpoints:

- `GET /urls` - Get all URLs
- `POST /urls` - Create a new short URL
- `DELETE /urls/:id` - Delete a URL
- `PATCH /urls/:id` - Update a URL

## Authentication

The application uses a simple client-side authentication system with Zustand for state management. User sessions are persisted in localStorage.
