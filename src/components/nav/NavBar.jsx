import React from 'react';
import './NavBar.sass';


export default function NavBar() {
    return (
        <>
            <h1 className='title-main'>
                <span className='title-logo-part-one'>FO</span><span className='title-logo-part-two'>ODIE</span>
                </h1>
            <nav className="nav-bar">
                <ul className='nav-links'>
                    <li>New</li>
                    <li>Trending</li>
                    <li>Random</li>
                    <li>Category</li>
                </ul>
            </nav>
        </>
    );
}