import { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const search = async () => {
    const res = await fetch("http://localhost:8000/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query }),
    });

    const data = await res.json();
    setResults(data.results || []);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h2>🔍 Semantic Search</h2>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search something..."
        style={{ width: "300px", marginRight: "10px" }}
      />

      <button onClick={search}>Search</button>

      <ul>
        {results.map((r, i) => (
          <li key={i}>
            <strong>{r.score.toFixed(3)}</strong> — {r.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;