import { useState } from "react";

function SearchBar({ onSearch, onFocus }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const cityName = city.trim();

    if (!cityName) {
      onSearch("");
      return;
    }

    onSearch(cityName);
    setCity("");
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex gap-3 w-full">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onFocus={onFocus}
          placeholder="Search for cities..."
          className="flex-1 bg-slate-800 text-white px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
        >
          Search
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
