
import { useState } from "react";

function GameAdd({ onAddGame }) {
    const [title, setTitle] = useState("");
    const [year, setYear] = useState("");
    const [developer, setDeveloper] = useState("");
    const [platforms, setPlatforms] = useState("");
    const [genres, setGenres] = useState("");
    const [sales, setSales] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        const newGame = {
            title: title,
            year: Number(year),
            developer: developer,
            platforms: platforms.split(",")
                .map(platform => platform.trim())
                .filter(platform => platform !== ""),

            genres: genres.split(",")
                .map(genre => genre.trim())
                .filter(genre => genre !== ""),
            sales: Number(sales)
        };

        onAddGame(newGame);
    }

    return (
        <div className="game-add">
            <h2>Add a New Game</h2>

            <form onSubmit={handleSubmit}>
                <label>Title:</label>
                <input
                    type="text"
                    value={title}
                    onChange={event => setTitle(event.target.value)}
                    required
                />

                <label>Year:</label>
                <input
                    type="number"
                    value={year}
                    onChange={event => setYear(event.target.value)}
                    required
                />

                <label>Developer:</label>
                <input
                    type="text"
                    value={developer}
                    onChange={event => setDeveloper(event.target.value)}
                    required
                />

                <label>Platforms (comma-separated):</label>
                <input
                    type="text"
                    value={platforms}
                    onChange={event => setPlatforms(event.target.value)}
                    placeholder="PC, PS5, Xbox Series X"
                    required
                />

                <label>Genres (comma-separated):</label>
                <input
                    type="text"
                    value={genres}
                    onChange={event => setGenres(event.target.value)}
                    placeholder="Action, Adventure"
                    required
                />

                <label>Sales (millions):</label>
                <input
                    type="number"
                    step="any"
                    value={sales}
                    onChange={event => setSales(event.target.value)}
                    required
                />

                <button type="submit">Add Game</button>
            </form>
        </div>
    );
}

export default GameAdd;
