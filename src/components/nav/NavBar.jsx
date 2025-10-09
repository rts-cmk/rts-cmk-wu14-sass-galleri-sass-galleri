import React from 'react';
import './NavBar.sass';


export default function NavBar() {
    return (
        <>
            <h1 className='title-main'>FOODIE</h1>
            <nav className="nav-bar">
                <ul className='nav-links'>
                    <li>Categories</li>
                    <li>Trending</li>
                    <li>Random</li>
                </ul>
            </nav>
        </>
    );
}