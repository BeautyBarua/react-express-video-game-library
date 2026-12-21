
import { useState } from "react";

function Search({ onSearch }) {
    const [searchText, setSearchText] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        onSearch(searchText);
    }

    return (
        <div className="game-search">
            <h3>Search by Game Title</h3>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter a game title"
                    value={searchText}
                    onChange={event => setSearchText(event.target.value)}
                />

                <button type="submit">Search</button>
            </form>
        </div>
    );
}

export default Search;
