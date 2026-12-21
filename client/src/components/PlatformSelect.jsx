import { useEffect, useState } from "react";

function PlatformSelect({ onSelectPlatform }) {
    const [platforms, setPlatforms] = useState([]);

    useEffect(() => {
        fetch("/platforms")
            .then(response => response.json())
            .then(data => setPlatforms(data))
            .catch(error => console.log(error));
    }, []);

    return (
        <div className="platform-select">
            <label htmlFor="platform">Select Platform: </label>

            <select
                id="platform"
                onChange={event => onSelectPlatform(event.target.value)}
            >
                <option value="">Choose a platform</option>

                {platforms.map((platform, index) => (
                    <option key={index} value={platform}>
                        {platform}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default PlatformSelect;
