import Gallery from "./components/gallery";
//
import "./style/main.scss";

export default function App() {
  return (
    <div className="page-wrapper">
      <div className="input-div"><input type="text" placeholder="Search..." /></div>
      <hr className="header_hr" />
      <h1 className="page-title">Explore</h1>
      <Gallery />
    </div>
  );
}
