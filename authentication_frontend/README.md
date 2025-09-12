# MediCore Authentication Frontend

A React.js authentication frontend for the MediCore Hospital Management System.

## Features

- **Login Page**: Secure user authentication with email and password validation
- **Forgot Password**: Password reset functionality
- **Responsive Design**: Built with Tailwind CSS for modern, mobile-friendly UI
- **Form Validation**: Client-side validation with user-friendly error messages
- **Routing**: React Router for seamless navigation

## Tech Stack

- **React 19**: Latest React with modern hooks
- **Vite**: Fast build tool and development server
- **React Router DOM**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **Bootstrap Icons**: Icon library for UI elements

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Navigate to the authentication frontend directory:
   ```bash
   cd authentication_frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
authentication_frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   └── ForgotPassword.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## API Integration

The authentication frontend connects to the MediCore backend API:

- **Login Endpoint**: `POST http://localhost:9090/auth/login`
- **Authentication**: JWT token-based authentication
- **Local Storage**: Stores user session data

## Styling

The project uses Tailwind CSS for styling with:
- Custom color scheme matching MediCore branding
- Responsive design patterns
- Modern UI components with hover effects
- Form validation styling

## Development

The project is configured with:
- ESLint for code quality
- Vite for fast development and building
- Hot module replacement for instant updates
- TypeScript support ready (if needed)

## Deployment

To build for production:

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment to any static hosting service.
