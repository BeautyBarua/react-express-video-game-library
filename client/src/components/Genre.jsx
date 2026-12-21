function Genre({ genres }) {
    return (
        <div>
            <h3>Genres</h3>

            <ul>
                {genres.map((genre, index) => (
                    <li key={index}>{genre}</li>
                ))}
            </ul>
        </div>
    );
}

export default Genre;
