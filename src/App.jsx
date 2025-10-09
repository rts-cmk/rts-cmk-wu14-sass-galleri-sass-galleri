import { useState } from 'react'
import SearchBar from './components/search-bar/SearchBar.jsx'
import NavBar from './components/nav/NavBar.jsx'
import FoodList from './components/food-list/FoodList.jsx'
import Footer from './components/footer/Footer.jsx'

function App() {
  // include react-routing

  return (
    <>
      {/* Food recipe app */}
      {/* searchbar on top */}
      <SearchBar />

      {/* nav on categories of food, trending and such */}
      <NavBar />

      {/* list of different photos, that are modals, using the api to generate */}
      <FoodList />

      {/* footer with only social links in the bottom */}
      <Footer />

    </>
  )
}

export default App
