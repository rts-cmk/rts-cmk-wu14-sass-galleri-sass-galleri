import { useState, useEffect } from "react";

export default function Gallery() {
  const [data, setData] = useState(null);
  const Url = "../img.json";

  useEffect(() => {
    async function fetching() {
      const res = await fetch(Url);
      const dataImg = await res.json();
      setData(dataImg);
    }
    fetching();
  }, []);

  if (!data) return <h1>Loading...</h1>;

  function filterImages(category) {
    console.log(category);
    
  }

  return (
    <>
      <nav className="nav-links">
        <ul>
          <li onClick={() => filterImages("all")}>All</li>
          <li onClick={() => filterImages("Lifestyle")}>Lifestyle</li>
          <li onClick={() => filterImages("Food")}>Food</li>
          <li onClick={() => filterImages("Home")}>Home</li>
          <li onClick={() => filterImages("Travel")}>Travel</li>
          <li onClick={() => filterImages("More")}>More</li>
        </ul>
      </nav>

      <ul className="griddy">
        {data.map((card) => (
          <li key={card.id}>
            <img src={`../${card.img}`} alt={card.title} />
          </li>
        ))}
      </ul>
    </>
  );
}
