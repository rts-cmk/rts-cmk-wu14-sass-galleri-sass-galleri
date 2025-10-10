import { useState } from 'react'
import SearchBar from './components/search-bar/SearchBar.jsx'
import NavBar from './components/nav/NavBar.jsx'
import FoodList from './components/food-list/FoodList.jsx'
import Footer from './components/footer/Footer.jsx'

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setSelectedCategory(null); // Clear category when searching
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSearchQuery(''); // Clear search when selecting category
  };

  return (
    <>
      {/* Food recipe app */}
      
      {/* searchbar on top */}
      <SearchBar onSearch={handleSearch} />

      {/* nav on categories of food, trending and such */}
      <NavBar onCategorySelect={handleCategorySelect} />

      {/* list of different photos, that are modals, using the api to generate */}
      <FoodList searchQuery={searchQuery} selectedCategory={selectedCategory} />

      {/* footer with only social links in the bottom */}
      <Footer />
    </>
  )
}

export default App