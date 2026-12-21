const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();
const PORT = 8888;
app.use(express.json());

app.use(express.static(path.join(__dirname, "../client/dist")));
const DATA_FILE = path.join(__dirname, "data", "games.json");

app.get("/games", (req, res) => {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    const games = JSON.parse(data);

    const gameList = games.map(game => {
        return {
            id: game.id,
            title: game.title,
            year: game.year
        };
    });
    gameList.sort((a, b) => a.title.localeCompare(b.title));
    res.json(gameList);
});

app.get("/games/all", (req, res) => {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    const games = JSON.parse(data);

    res.json(games);
});


app.get("/games/:id", (req, res) => {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    const games = JSON.parse(data);
    const id = Number(req.params.id);
    const game = games.find(game => game.id === id);

    if (!game) {
        return res.status(404).json({
            error: "Game not found"
        });
    }
    res.json(game);
});


app.get("/platforms", (req, res) => {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    const games = JSON.parse(data);

    const platforms = games.flatMap(game => game.platforms);

    const uniquePlatforms = [...new Set(platforms)];

    uniquePlatforms.sort();

    res.json(uniquePlatforms);
});

app.get("/platforms/:name", (req, res) => {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    const games = JSON.parse(data);

    const platformName = req.params.name.toLowerCase();

    const platformGames = games.filter(game => {
        return game.platforms.some(platform => {
            return platform.toLowerCase() === platformName;
        });
    });

    platformGames.sort((a, b) => {
        if (b.year !== a.year) {
            return b.year - a.year;
        }

        return a.title.localeCompare(b.title); 
    });

    const result = platformGames.map(game => {
    return {
        id: game.id,
        title: game.title,
        year: game.year
    };
});

    res.json(result);
});


app.get("/years/:start/:end", (req, res) => {
    const start = Number(req.params.start);
    const end = Number(req.params.end);

    if (
        !Number.isInteger(start) ||
        !Number.isInteger(end) ||
        start > end
    ) {
        return res.status(400).json({
            error: "Invalid year range"
        });
    }

    const data = fs.readFileSync(DATA_FILE, "utf8");
    const games = JSON.parse(data);

    const yearGames = games.filter(game => {
        return game.year >= start && game.year <= end;
    });

    yearGames.sort((a, b) => {
        if (a.year !== b.year) {
            return a.year - b.year;
        }

        return a.title.localeCompare(b.title);
    });

    const result = yearGames.map(game => {
        return {
            id: game.id,
            title: game.title,
            year: game.year
        };
    });

    res.json(result);
});


app.post("/games", (req, res) => {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    const games = JSON.parse(data);
    const newGame = req.body;
    const duplicate = games.find(game => {
        return game.title === newGame.title &&
               game.year === newGame.year;
    });

    if (duplicate) {
        return res.status(409).json({
            error: "A game with this title and year already exists."
        });
    }

    let maxId = 0;

    for (let game of games) {
        if (game.id > maxId) {
            maxId = game.id;
        }
    }

    newGame.id = maxId + 1;
    games.push(newGame);

    try {
        fs.writeFileSync(
            DATA_FILE,
            JSON.stringify(games, null, 4),
            "utf8"
        );

        res.status(201).json({
            message: "Game added successfully!",
            game: newGame
        });

    } catch (error) {
        res.status(500).json({
            error: "Failed to save the game."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
