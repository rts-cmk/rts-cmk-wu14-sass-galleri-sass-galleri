import "./Navigation.sass"

export default function Navigation() {
    return(
        <section className="sec-navigation">
            <h1 className="sec-navigation_title">Explore</h1>
            <nav className="sec-navigation_nav">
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
    )
}