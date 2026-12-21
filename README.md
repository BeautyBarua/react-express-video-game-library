# Video Game Library

A full-stack web application for browsing, searching, filtering, sorting, and adding video games.

## About the Project

This project was created for **420-H30-HR – Web Programming III, Assignment 2**.

The application uses React for the frontend and Node.js with Express for the backend. Game information is stored in a JSON file.

## Features

- Browse a video game library.
- Search games by title.
- Filter games by platform.
- Filter games by year range.
- Sort games by sales, release year, and title.
- View individual game details.
- Add new games to the library.
- Validate game information before submission.

## Technologies Used

- JavaScript
- React
- Vite
- Node.js
- Express
- HTML and CSS
- JSON
- REST API
- Git and GitHub

## Project Structure

```text
react-express-video-game-library/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── data/
│   │   └── games.json
│   ├── package.json
│   └── server.js
├── package.json
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/games` | Get the game list |
| GET | `/games/all` | Get all games |
| GET | `/games/:id` | Get one game |
| GET | `/platforms` | Get available platforms |
| GET | `/platforms/:name` | Filter games by platform |
| GET | `/years/:start/:end` | Filter games by year range |
| POST | `/games` | Add a new game |

## Installation

Clone the repository:

```bash
git clone https://github.com/BeautyBarua/react-express-video-game-library.git
cd react-express-video-game-library
```

Install the root dependencies:

```bash
npm install
```

Install the client dependencies:

```bash
cd client
npm install
```

## Run the Application

Start the backend from the project root:

```bash
node server/server.js
```

The backend runs on port `8888`.

Open a second terminal and start the frontend:

```bash
cd client
npm run dev
```

Vite will show the local development address in the terminal.

## Build for Production

From the client folder:

```bash
npm run build
```

The production build is created in `client/dist`.

## Author

**Beauty Barua**

GitHub: [BeautyBarua](https://github.com/BeautyBarua)

---

This project was developed as part of a college programming assignment.