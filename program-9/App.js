import React, { useState } from 'react';

function App() {
  const [query, setQuery] = useState('');
  const items = ["Apple", "Banana", "Orange", "Mango", "Grapes", "Pineapple", "Strawberry", "Watermelon"];

  // Filter items based on the search query (case-insensitive)
  const filteredItems = items.filter(item =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Search Filter Functionality</h2>
      <input
        type="text"
        placeholder="Search fruits..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: '10px', width: '250px', marginBottom: '20px' }}
      />
      <h3>Results:</h3>
      <ul>
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
            <li key={index} style={{ fontSize: '18px', padding: '5px 0' }}>{item}</li>
          ))
        ) : (
          <p>No results found matching "{query}"</p>
        )}
      </ul>
    </div>
  );
}

export default App;
