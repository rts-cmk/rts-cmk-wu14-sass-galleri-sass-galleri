import { useState, useEffect } from "react";

export default function Gallery() {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetch("/img.json")
      .then((res) => res.json())
      .then((info) => setData(info));
  }, []);

  const filteredData =
    filter === "All"
      ? data
      : data.filter(
          (item) => item.category.toLowerCase() === filter.toLowerCase()
        );

  return (
    <div className="gallery">
      <nav className="gallery__filters">
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Lifestyle")}>Lifestyle</button>
        <button onClick={() => setFilter("Food")}>Food</button>
        <button onClick={() => setFilter("Home")}>Home</button>
        <button onClick={() => setFilter("Travel")}>Travel</button>

        <select
          onChange={(e) => setFilter(e.target.value)}
          className="gallery__select"
        >
          <option value="All">All</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Food">Food</option>
          <option value="Home">Home</option>
          <option value="Travel">Travel</option>

        </select>
      </nav>

      {!data.length ? (
        <h2>Loading...</h2>
      ) : (
        <ul className="gallery__grid">
          {filteredData.map((item) => (
            <li key={item.id}>
              <img src={`../${item.img}`} alt={item.title} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
