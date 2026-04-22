# Prospect Ready

A modern web application built with React, TypeScript, and Tailwind CSS.

## Technologies

This project is built with:

- **Vite** - Lightning-fast build tool and dev server
- **TypeScript** - Typed JavaScript for better development
- **React** - UI library for building interactive components
- **shadcn-ui** - High-quality, customizable component library
- **Tailwind CSS** - Utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js (or Bun)
- npm/yarn/bun package manager

### Installation

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd prospect-ready-dev-main

# Install dependencies
npm install
# or with bun
bun install
```

### Development

Start the development server with hot reload:

```sh
npm run dev
# or with bun
bun run dev
```

The application will be available at `http://localhost:5173`

### Building

Build the project for production:

```sh
npm run build
# or with bun
bun run build
```

Preview the production build locally:

```sh
npm run preview
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## Project Structure

- `/src` - Source code
  - `/components` - React components
  - `/pages` - Page components
  - `/hooks` - Custom React hooks
  - `/lib` - Utility functions
  - `/integrations` - External service integrations
- `/public` - Static assets
- `/supabase` - Supabase configuration and functions
