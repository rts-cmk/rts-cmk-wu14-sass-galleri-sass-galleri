import React from 'react';
import './Footer.sass';

export default function Footer () {
    return (
        <footer className="footer">
            <div className="social-links">
                <a href="#"><img src="./src/assets/instagram.png" alt="" /></a>
                <a href="#"><img src="./src/assets/facebook.png" alt="" /></a>
                <a href="#"><img src="./src/assets/twitter.png" alt="" /></a>
            </div>
        </footer>
    );
}