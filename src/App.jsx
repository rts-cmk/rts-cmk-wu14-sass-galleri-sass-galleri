import Gallery from "./components/gallery";
import "./style/_gallery.scss"
import "./style/main.scss"


export default function App() {
  return (
    <div className="page-wrapper">
      <input className="input" type="text"  placeholder="Search..."/>
      <h1 className="page-title">Explore</h1>
      
      <Gallery />
    </div>
  );
}
