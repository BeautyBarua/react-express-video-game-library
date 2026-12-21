import Platform from "./Platform";
import Genre from "./Genre";

function Game({ game, onBack }) {
    return (
        <div className="game-details">
            <button onClick={onBack}>Back to Games</button>

            <h2>{game.title}</h2>

            <p><strong>Year:</strong> {game.year}</p>

            <p><strong>Developer:</strong> {game.developer}</p>

            <p>
                <strong>Sales:</strong> {game.sales} million copies
            </p>

            <Platform platforms={game.platforms} />

            <Genre genres={game.genres} />
        </div>
    );
}

export default Game;
