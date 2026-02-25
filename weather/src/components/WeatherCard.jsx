export default function WeatherCard({ weather, unit, onUnitToggle }) {
    const { location, current } = weather;
    const { name, country, region, localtime } = location;

    // Parse "YYYY-MM-DD HH:MM" → "Monday, 3:00 pm"
    const [datePart, timePart] = localtime.split(" ");
    const localDate = new Date(`${datePart}T${timePart}`);
    const dayName = localDate.toLocaleDateString("en-US", { weekday: "long" });
    const timeStr = localDate.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }).toLowerCase();
    const {
        temp_c, temp_f, feelslike_c, feelslike_f,
        condition, wind_kph, wind_mph,
        humidity, vis_km, vis_miles,
    } = current;

    const isC = unit === "C";
    const temp = Math.round(isC ? temp_c : temp_f);
    const feels = Math.round(isC ? feelslike_c : feelslike_f);
    const wind = isC ? `${wind_kph.toFixed(1)} km/h` : `${wind_mph.toFixed(1)} mph`;
    const vis = isC ? `${vis_km.toFixed(1)} km` : `${vis_miles.toFixed(1)} mi`;
    const unitSym = isC ? "°C" : "°F";
    const togLabel = isC ? "Switch to °F" : "Switch to °C";

    const iconUrl = condition.icon.startsWith("//") ? `https:${condition.icon}` : condition.icon;
    const condText = condition.text.charAt(0).toUpperCase() + condition.text.slice(1);

    return (
        <div className="weather-card">

            {/* ── Hero section ── */}
            <div className="card-hero">

                {/* Location + unit toggle */}
                <div className="card-location">
                    <div className="location-left">
                        <h2 className="city">{name}{region ? <span className="city-region"> ({region})</span> : ""}</h2>
                        <p className="country">{country}</p>
                    </div>
                    <button className="unit-btn" onClick={onUnitToggle}>{togLabel}</button>
                </div>

                {/* Date / time strip */}
                <div className="card-datetime">
                    <span className="datetime-day">{dayName}, {timeStr}</span>
                    <span className="datetime-dot">·</span>
                    <span className="datetime-cond">{condText}</span>
                </div>

                {/* Temp + floating icon */}
                <div className="temp-row">
                    <div className="temp-main">
                        <span className="temp-number">{temp}</span>
                        <span className="temp-unit-sup">{unitSym}</span>
                    </div>
                    <img src={iconUrl} alt={condText} className="weather-icon" />
                </div>

                {/* Condition + feels like */}
                <p className="condition-text">{condText}</p>
                <div className="feels-row">
                    <span className="feels-dot" />
                    <span className="feels-text">Feels like {feels}{unitSym}</span>
                </div>

            </div>

            {/* ── Stats row ── */}
            <div className="card-stats">
                <div className="stat">
                    <span className="stat-emoji">💧</span>
                    <span className="stat-val">{humidity}%</span>
                    <span className="stat-key">Humidity</span>
                </div>
                <div className="stat">
                    <span className="stat-emoji">💨</span>
                    <span className="stat-val">{wind}</span>
                    <span className="stat-key">Wind</span>
                </div>
                <div className="stat">
                    <span className="stat-emoji">👁</span>
                    <span className="stat-val">{vis}</span>
                    <span className="stat-key">Visibility</span>
                </div>
            </div>

        </div>
    );
}
