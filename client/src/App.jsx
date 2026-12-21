import { useEffect, useState } from "react";
import List from "./components/List";
import Game from "./components/Game";
import PlatformSelect from "./components/PlatformSelect";
import YearRange from "./components/YearRange";
import GameAdd from "./components/GameAdd";
import Search from "./components/Search";

function App() {
    const [games, setGames] = useState([]);
    const [allGames, setAllGames] = useState([]);
    const [sortOption, setSortOption] = useState("");
    const [selectedGame, setSelectedGame] = useState(null);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [showGameAdd, setShowGameAdd] = useState(false);

    useEffect(() => {
        fetch("/games/all")
            .then(response => response.json())
            .then(data => {
                setAllGames(data);

                const sortedGames = [...data];
                sortedGames.sort((a, b) =>
                    a.title.localeCompare(b.title)
                );

                setGames(sortedGames);
            })
            .catch(error => console.log(error));
    }, []);
    function selectGame(id) {
        fetch(`/games/${id}`)
            .then(response => response.json())
            .then(data => setSelectedGame(data))
            .catch(error => console.log(error));
    }

    function selectPlatform(platform) {
        setError("");
        setMessage("");
        setSelectedGame(null);

        let url = "/games";

        if (platform !== "") {
            url = `/platforms/${encodeURIComponent(platform)}`;
        }

        fetch(url)
            .then(response => response.json())
            .then(data => setGames(data))
            .catch(error => console.log(error));
    }

    function searchYears(startYear, endYear) {
        setError("");
        setMessage("");
        setSelectedGame(null);

        fetch(`/years/${startYear}/${endYear}`)
            .then(async response => {
                const data = await response.json();

                if (!response.ok) {
                    setError(data.error);
                    setGames([]);
                } else {
                    setGames(data);
                }
            })
            .catch(error => {
                console.log(error);
                setError("Something went wrong.");
            });
    }
    function searchGames(searchText) {
        setError("");
        setMessage("");
        setSelectedGame(null);

        const filteredGames = allGames.filter(game =>
            game.title.toLowerCase().includes(searchText.toLowerCase())
        );

        setGames(filteredGames);
    }

    function addGame(game) {
        setError("");
        setMessage("");

        fetch("/games", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(game)
        })
            .then(async response => {
                const data = await response.json();

                if (!response.ok) {
                    setError(data.error);
                } else {
                    setMessage(data.message);
                    setShowGameAdd(false);

                    return fetch("/games/all");
                }
            })
            .then(response => {
                if (response) {
                    return response.json();
                }
            })
            .then(data => {
                if (data) {
                    setGames(data);
                    setAllGames(data)
                }
            })
            .catch(error => {
                console.log(error);
                setError("Something went wrong while adding the game.");
            });
    }
    function sortGames(option) {
        setSortOption(option);
        setError("");
        setMessage("");
        setSelectedGame(null);

        let sortedGames = [...allGames];

        if (option === "sales") {
            sortedGames.sort((a, b) => b.sales - a.sales);
        } else if (option === "year") {
            sortedGames.sort((a, b) => a.year - b.year);
        } else if (option === "title") {
            sortedGames.sort((a, b) => a.title.localeCompare(b.title));
        }

        setGames(sortedGames);
    }

    function backToGames() {
        setSelectedGame(null);
    }

    return (
        <div>
            <h1>Video Game Library</h1>

            {selectedGame ? (
                <Game
                    game={selectedGame}
                    onBack={backToGames}
                />
            ) : (
                <>
                    <PlatformSelect
                        onSelectPlatform={selectPlatform}
                    />

                    <YearRange
                        onSearchYears={searchYears}
                    />
                    <Search onSearch={searchGames} />
                    <div className="sort-games">
                        <label htmlFor="sort">Sort Games:</label>

                        <select
                            id="sort"
                            value={sortOption}
                            onChange={event => sortGames(event.target.value)}
                        >
                            <option value="">Choose sorting option</option>
                            <option value="sales">Sales (Highest to Lowest)</option>
                            <option value="year">Year (Oldest to Newest)</option>
                            <option value="title">Title (A to Z)</option>
                        </select>
                    </div>

                    <div className="add-game-button">
                        <button onClick={() => setShowGameAdd(!showGameAdd)}>
                            {showGameAdd ? "Close Add Game Form" : "Add a Game"}
                        </button>
                    </div>

                    {showGameAdd && (
                        <GameAdd onAddGame={addGame} />
                    )}

                    {error && <p className="error">{error}</p>}
                    {message && <p className="success-message">{message}</p>}

                    <List
                        games={games}
                        onSelectGame={selectGame}
                    />
                </>
            )}
        </div>
    );
}

export default App;
