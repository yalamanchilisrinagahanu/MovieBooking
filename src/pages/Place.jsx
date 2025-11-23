export default function Place() {
    const places = ["New York", "London", "Mumbai", "Tokyo", "Los Angeles", "Paris"];
    return (
      <div className="page">
        <h2>Select a Place</h2>
        <ul>
          {places.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </div>
    );
  }
  