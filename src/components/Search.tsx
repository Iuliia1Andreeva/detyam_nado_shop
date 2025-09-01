// components/SearchApi.tsx
import { useState } from 'react';
import "../styles/Search.css";
import Image from 'next/image';

const ALGOLIA_APP_ID = 'YP0TD9VJ01';
const ALGOLIA_API_KEY = 'fd0ae6222e2da2f8ea626c7e23b44159';
const INDEX_NAME = 'test'; // или твой актуальный индекс

export default function SearchApi() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);

  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (!value) {
      setResults([]);
      return;
    }

    const res = await fetch(`https://${ALGOLIA_APP_ID}-dsn.algolia.net/1/indexes/${INDEX_NAME}/query`, {
      method: 'POST',
      headers: {
        'X-Algolia-API-Key': ALGOLIA_API_KEY,
        'X-Algolia-Application-Id': ALGOLIA_APP_ID,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: value,
        hitsPerPage: 10,
      }),
    });

    const data = await res.json();
    setResults(data.hits);
  };

  return (
    <div className="search-wrapper">
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="🔍 Искать в магазине"
        className="search-input"
      />

      <div className="search-results">
        {results.map((item, index) => (
          <div key={index} className="search-card">
            <Image src={item.image} alt={item.name} className="card-image" />
            <div className="card-info">
              <h3 className="card-title">{item.name}</h3>
              <p className="card-desc">{item.description}</p>
              <p className="card-price">{item.price} ₽</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
