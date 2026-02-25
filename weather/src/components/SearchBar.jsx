export default function SearchBar({ city, setCity, onSearch, loading }) {
    return (
        <div className="search-wrap">
            <span className="search-icon-left">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
            </span>
            <input
                className="search-input"
                type="text"
                placeholder="Search a city… e.g. Tokyo, Paris"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && onSearch()}
                disabled={loading}
                aria-label="City name"
            />
            <button
                className="search-btn"
                onClick={onSearch}
                disabled={loading || !city.trim()}
                aria-label="Search"
            >
                {loading ? <span className="btn-spin" /> : (
                    <>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <span>Search</span>
                    </>
                )}
            </button>
        </div>
    );
}
