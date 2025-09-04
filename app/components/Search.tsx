"use client";

import { useState, useEffect } from "react";

interface City {
  name: string;
  country: string;
  state?: string;
}

const Search = ({ onSelect }: { onSelect: (city: string) => void }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.length < 2) return;

    const fetchCities = async () => {
      setLoading(true);
      const res = await fetch(`/api/geocode?city=${query}`);
      const data = await res.json();
      setResults(data);
      setLoading(false);
    };

    const delay = setTimeout(fetchCities, 500); // debounce 0.5s
    return () => clearTimeout(delay);
  }, [query]);

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="search for a city"
        className="border rounded-md px-6 py-4 w-full"
      />


      <div className="min-h-44">
        {results.length > 0 ? (
          <ul className="min-h-44 bg-gray-100 dark:bg-gray-950">
            {results.map((city, i) => (
              <li
                key={i}
                onClick={() => {
                  setQuery(`${city.name}, ${city.country}`);
                  onSelect(`${city.name}, ${city.country}`);
                }}
                className="py-1.5 px-6 dark:even:bg-gray-950 even:bg-gray-100 dark:odd:bg-gray-900 odd:bg-white cursor-pointer"
              >
                {city.name}, {city.country} {city.state && `(${city.state})`}
              </li>
            ))}
          </ul>
        ): (loading && <p className="dark:bg-gray-950">Loading...</p>)}
      </div>
    </div>
  );
};

export default Search;
