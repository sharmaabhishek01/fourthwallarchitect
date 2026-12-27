# Fourth Wall Architect: Frontend

React website built with Create React App.

## Run

    npm install
    npm start

Opens http://localhost:3000. The chatbot needs the backend running on port 8000.

## Environment

Copy `.env.example` to `.env.local`. Set `REACT_APP_CHAT_API_URL` to the backend `/api/chat` address, then restart or rebuild.

## Build and test

    npm run build
    npm test

## Structure

- `src/App.js`: routes and home page sections
- `src/Pages/`: Interior, Exterior and Construction pages
- `src/Components/`: one folder per section (JSX and CSS)
- `src/assets/`: images and videos
- `public/`: HTML template and brochure PDF
