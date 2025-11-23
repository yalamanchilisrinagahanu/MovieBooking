export default function Upcoming() {
    const upcomingMovies = [
      { title: "Deadpool 3", release: "2025-11-08" },
      { title: "Avengers: Secret Wars", release: "2026-05-01" },
      { title: "The Batman 2", release: "2026-10-02" },
    ];
  
    return (
      <div className="page">
        <h2>Upcoming Movies</h2>
        <ul>
          {upcomingMovies.map((m, i) => (
            <li key={i}>{m.title} – Release: {m.release}</li>
          ))}
        </ul>
      </div>
    );
  }
  