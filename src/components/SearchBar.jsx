
import React from "react";

function SearchBar({ city, setCity, getWeather, loading }) {
  return (
    <form onSubmit={getWeather} className="search-box">
      <input type="text"placeholder="Enter city name..." value={city} onChange={(e) => setCity(e.target.value)}/>
     <button type="submit" disabled={loading}> {loading ? "Loading..." : "Search"}</button>
    </form>
  );
}
export default SearchBar;
