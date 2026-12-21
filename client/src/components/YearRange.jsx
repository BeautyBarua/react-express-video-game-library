import { useState } from "react";

function YearRange({ onSearchYears }) {
    const [startYear, setStartYear] = useState("");
    const [endYear, setEndYear] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        onSearchYears(startYear, endYear);
    }

    return (
        <div className="year-range">
            <h3>Search by Year Range</h3>

            <form onSubmit={handleSubmit}>
                <label htmlFor="startYear">Start Year:</label>

                <input
                    type="number"
                    id="startYear"
                    value={startYear}
                    onChange={event => setStartYear(event.target.value)}
                />

                <label htmlFor="endYear">End Year:</label>

                <input
                    type="number"
                    id="endYear"
                    value={endYear}
                    onChange={event => setEndYear(event.target.value)}
                />

                <button type="submit">Search</button>
            </form>
        </div>
    );
}

export default YearRange;
