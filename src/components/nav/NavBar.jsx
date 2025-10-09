import React from 'react';
import './NavBar.sass';


export default function NavBar() {
    return (
        <nav className="nav-bar">
            <ul>
                <li>Categories</li>
                <li>Trending</li>
                <li>Random</li>
            </ul>
        </nav>
    );
}