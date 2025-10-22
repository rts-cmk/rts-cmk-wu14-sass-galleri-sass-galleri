import SearchBar from "./components/SearchBar"
import Navigation from "./components/Navigation"
import LinksFooter from "./components/LinksFooter"
import GalleryMain from "./components/GalleryMain"
import "./style/main.sass"



function App() {

  return (
    <>
      <header>
        <SearchBar />
        <Navigation />
      </header>
      <main>
        <GalleryMain />
      </main>
      <footer>
        <LinksFooter />
      </footer>
    </>
  )
}

export default App
