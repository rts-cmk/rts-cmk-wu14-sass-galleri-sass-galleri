export default function App() {

  function toggleMenu() {
  const nav = document.querySelector(".gallery__nav")
      nav.classList.toggle("open")
  }

  function modal(image) {
    const dialog = document.getElementById("dialog")
    const dialogImg = document.getElementById("dialog-img")
      dialogImg.src = image.src

    dialog.showModal()
  }

  function closeDialog() {
    const dialog = document.getElementById("dialog")

    if (dialog.open) dialog.close()
  }

  return (
    <>
      <section className="gallery">

        <div className="search-box">
          <input type="text" placeholder="Search..." className="search-box__input" />
        </div>

        <div className="border"></div>

        <header className="gallery__header">
          <h1 className="gallery__title">Explore</h1>

          <button className="burger-btn" onClick={toggleMenu}>
            <img src="public/icons/burger.png" />
          </button>

          <nav className="gallery__nav">
            <ul className="gallery__ul">
              <li><a href="#">Lifestyle</a></li>
              <li><a href="#">Food</a></li>
              <li><a href="#">Home</a></li>
              <li><a href="#">Travel</a></li>
              <li><a href="#">More</a></li>
            </ul>
          </nav>
        </header>

        <div className="gallery__grid">
          {[
            "dreamstimefree_119442625.jpg",
            "dreamstimefree_125745924.jpg",
            "dreamstimefree_126109347.jpg",
            "dreamstimefree_134109576.jpg",
            "dreamstimefree_144242489.jpg",
            "dreamstimefree_146349470.jpg",
            "dreamstimefree_146511517.jpg",
            "dreamstimefree_149980847.jpg",
            "dreamstimefree_150370254.jpg",
            "dreamstimefree_159715282.jpg",
            "11.jpg", "22.jpg", "33.jpg", "44.jpg"
          ]
          .map((src, index) => (
            <figure className="gallery__fig" key={index}>

              <img className="gallery__img" src={`public/${src}`}
                onClick={(event) => modal(event.target)}
              />

            </figure>
          ))}
        </div>

        <dialog className="gallery__dialog" id="dialog">
          <button className="gallery__close-btn"
            onClick={closeDialog}
          > × </button>

          <figure>
            <img id="dialog-img" className="gallery__dialog-img" src="#" />
          </figure>
        </dialog>

        <div className="border"></div>

        <footer className="gallery__footer">
          <ul className="gallery__social">
            <li><a href="#"><img src="public/icons/facebook-app-symbol.png" /></a></li>
            <li><a href="#"><img src="public/icons/twitter.png" /></a></li>
            <li><a href="#"><img src="public/icons/instagram.png" /></a></li>
            <li><a href="#"><img src="public/icons/google-plus.png" /></a></li>
          </ul>
        </footer>
      </section>
    </>
  )
}
