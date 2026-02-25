import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import { resolveToCapital } from "./capitals";
import "./App.css";

const API_KEY = "adf3fc869c434c52a5293744262302";
const BASE_URL = "https://api.weatherapi.com/v1/current.json";
const MAX_RECENT = 5;

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("C");
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("weatherRecentSearches")) || [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("weatherRecentSearches", JSON.stringify(recentSearches));
  }, [recentSearches]);

  const fetchWeather = async (searchCity) => {
    const trimmed = searchCity.trim();
    if (!trimmed) return;

    // Auto-redirect country/state names to their capital city
    const capital = resolveToCapital(trimmed);
    const queryCity = capital || trimmed;

    setLoading(true);
    setError("");
    setWeather(null);
    try {
      const res = await fetch(
        `${BASE_URL}?key=${API_KEY}&q=${encodeURIComponent(queryCity)}&aqi=no`
      );
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        const msg = errData?.error?.message || "";
        if (res.status === 400 || res.status === 404 || msg.toLowerCase().includes("no matching"))
          throw new Error("City not found. Please check the spelling and try again.");
        if (res.status === 401 || res.status === 403)
          throw new Error("Invalid API key. Please check your WeatherAPI key.");
        if (res.status === 429)
          throw new Error("Too many requests. Please wait a moment and try again.");
        throw new Error(`Error ${res.status}: Failed to fetch weather. Please try again.`);
      }
      const data = await res.json();
      setWeather(data);
      setRecentSearches((prev) => {
        const filtered = prev.filter((c) => c.toLowerCase() !== trimmed.toLowerCase());
        return [trimmed, ...filtered].slice(0, MAX_RECENT);
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => fetchWeather(city);
  const handleUnitToggle = () => setUnit((u) => (u === "C" ? "F" : "C"));
  const handleRecentClick = (rc) => { setCity(rc); fetchWeather(rc); };
  const handleClearRecent = () => setRecentSearches([]);

  return (
    <div className="app">
      {/* Ambient orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Hero header */}
      <header className="hero">
        <div className="hero-badge">� Live Weather</div>
        <h1 className="hero-title">
          Weather<span>Now</span>
        </h1>
        <p className="hero-sub">Search any city to get real-time weather, temperature & conditions.</p>
      </header>

      {/* Main content */}
      <main className="main">

        {/* Search */}
        <SearchBar
          city={city}
          setCity={setCity}
          onSearch={handleSearch}
          loading={loading}
        />

        {/* Recent searches */}
        {recentSearches.length > 0 && (
          <div className="recent-wrap">
            <div className="recent-row">
              <span className="recent-label">🕒 Recent</span>
              <button className="clear-btn" onClick={handleClearRecent}>Clear all</button>
            </div>
            <div className="recent-chips">
              {recentSearches.map((rc) => (
                <button key={rc} className="chip" onClick={() => handleRecentClick(rc)}>
                  📍 {rc}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="loader">
            <div className="loader-ring" />
            <p className="loader-text">Fetching weather data…</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="err-card">
            <span className="err-icon">⚠️</span>
            <div>
              <p className="err-title">Something went wrong</p>
              <p className="err-msg">{error}</p>
            </div>
          </div>
        )}

        {/* Weather result */}
        {!loading && weather && (
          <WeatherCard weather={weather} unit={unit} onUnitToggle={handleUnitToggle} />
        )}
      </main>
    </div>
  );  
}
