import { useState } from 'react'
import './data/foodAPI.jsx'
import SearchBar from './components/search-bar/SearchBar.jsx'
import NavBar from './components/nav/NavBar.jsx'

function App() {

  return (
    <>
      {/* Food recipe app */}
      {/* searchbar on top */}
      <SearchBar />
      {/* nav on categories of food, trending and such */}
      <NavBar />

      {/* list of different photos, that are modals, using the api to generate */}
      <div className="food-list">
        <div className="food-item">
          <img src="https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg" alt="Food" />
          <h3>Meal Name</h3>
        </div>
        <div className="food-item">
          <img src="https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg" alt="Food" />
          <h3>Meal Name</h3>
        </div>
        <div className="food-item">
          <img src="https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg" alt="Food" />
          <h3>Meal Name</h3>
        </div>
      </div>

      {/* footer with only social links in the bottom */}
      <footer>
        
        <div className="social-links">
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
          <a href="#">Instagram</a>
        </div>
      </footer>

    </>
  )
}

export default App
