# Eneba Marketplace – Internship Assignment 2027

## Project Overview

A full-stack gaming marketplace inspired by Eneba, developed as part of the 2027 internship assignment.

The application allows users to browse digital games, compare seller offers, create an account and purchase games through a simulated checkout process.

## Live Demo

https://eneba-marketplace-npmk.onrender.com/

## Features

- Dynamic homepage with promotional banners, best sellers and best deals
- Game catalog with product images
- Search with partial matching and basic typo tolerance
- Price, platform and region filters
- Price sorting
- Individual product pages
- Multiple seller offers
- Shopping cart
- User registration and authentication
- Protected checkout
- Simulated payments
- Demonstration digital game keys
- Order history
- Responsive design

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- CSS

### Backend
- PHP
- REST API
- SQLite
- PDO

### Deployment
- Docker
- Apache
- Render
- Git and GitHub

## Running Locally

Requirements: Node.js, npm and PHP with SQLite support.

Clone the repository:

    git clone https://github.com/EvaldasE/eneba-marketplace.git
    cd eneba-marketplace

Install frontend dependencies:

    npm install

Start the PHP backend:

    php -S localhost:8000 -t backend

Start the frontend in a separate terminal:

    npm run dev

Open http://localhost:5173 in your browser.

## Architecture

The application uses a React frontend that communicates with a PHP backend through API requests.

SQLite is used to store application data. The database is initialized automatically by the backend.

Vite provides a development proxy for local API communication. In production, Apache serves both the frontend and backend within a Docker container.

## Technical Decisions

- React and TypeScript were selected to support reusable components and type safety.
- PHP was selected to implement the backend API.
- SQLite was chosen for simplicity and to reduce development and configuration time.
- Local storage is used for shopping cart persistence.
- Docker simplifies deployment by packaging the frontend and backend into a single service.
- Render was selected as a free hosting solution.

## Testing

The application was manually tested during development.

The following commands were used to validate the frontend:

    npm run build
    npm run lint

## Known Limitations

- Payments are simulated. No real financial transactions take place.
- Digital game keys are generated for demonstration purposes only.
- The marketplace uses a limited sample product catalog.
- Search uses a simplified implementation.
- The free Render instance may require additional time to start after inactivity.
- SQLite data may be lost when the free hosting instance restarts or redeploys.
- Additional security hardening and automated testing would be required before a commercial release.

## AI Usage

ChatGPT was used extensively throughout development, including project planning, code generation, implementation guidance, debugging, deployment configuration and documentation.

The project was developed through an iterative process involving local implementation, manual testing and troubleshooting.

The AI conversation history is provided separately as part of the assignment submission.

## Disclaimer

This is an unofficial educational project created for an internship assignment. It is not affiliated with or operated by Eneba. No real products or payments are processed.
