function List({ games, onSelectGame }) {
    return (
        <div className="game-list">
            <h2>Video Games</h2>

            {games.map(game => (
                <div className="game-item" key={game.id}>
                    <button onClick={() => onSelectGame(game.id)}>
                        {game.title}
                    </button>

                    <span>{game.year}</span>
                </div>
            ))}
        </div>
    );
}

export default List;
