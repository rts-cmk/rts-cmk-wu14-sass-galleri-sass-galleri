import { useState } from "react";
import "./Navigation.sass";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="sec-navigation">
      <h1 className="sec-navigation_title">Explore</h1>
      <button
        className={`burger-menu ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="24px"
          viewBox="0 -960 960 960"
          width="24px"
          fill="#000000"
        >
          <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z" />
        </svg>
      </button>

      <nav className={`sec-navigation_nav ${menuOpen ? "open" : ""}`}>
        <ul className="sec-navigation_ul">
          <li className="sec-navigation_li">Lifestyle</li>
          <li className="sec-navigation_li">Food</li>
          <li className="sec-navigation_li">Home</li>
          <li className="sec-navigation_li">Travel</li>
          <li>
            <select className="sec-navigation_inputli">
              <option>More</option>
              <option>MoreMore</option>
            </select>
          </li>
        </ul>
      </nav>
    </section>
  );
}
