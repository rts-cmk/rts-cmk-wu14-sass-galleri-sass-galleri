import "./GalleryMain.sass";
import photos from "../data/photos.json";

export default function GalleryMain() {
  return (
    <section className="gallery">
      {photos.map((photo) => (
        <div key={photo.id} className="gallery__item">
          <img src={photo.src} alt={photo.title} loading="lazy" />
        </div>
      ))}
    </section>
  );
}
