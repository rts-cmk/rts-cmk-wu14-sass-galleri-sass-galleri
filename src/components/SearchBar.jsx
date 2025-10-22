import "./SearchBar.sass"

export default function SearchBar(){
    return(
        <section className="search-sec">
            <input type="text" className="search-sec__input" placeholder="Search..." />
            <hr className="search-sec__hr" />
        </section>
    )
}