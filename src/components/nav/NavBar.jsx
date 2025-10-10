import React, { useState, useEffect, useRef } from 'react';
import './NavBar.sass';

export default function NavBar({ onCategorySelect }) {
    const [showDropdown, setShowDropdown] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [categories, setCategories] = useState([]);
    const dropdownRef = useRef(null);

    // Fetch categories from API
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
                const data = await response.json();
                setCategories(data.categories || []);
            } catch (error) {
                console.error('Error fetching categories:', error);
            }
        };
        fetchCategories();
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleCategoryClick = (category) => {
        onCategorySelect(category);
        setShowDropdown(false);
        setShowMobileMenu(false);
    };

    const handleRandomClick = () => {
        // Trigger a fresh random load by passing null
        onCategorySelect(null);
        setShowMobileMenu(false);
    };

    const toggleDropdown = () => {
        setShowDropdown(!showDropdown);
    };

    const toggleMobileMenu = () => {
        setShowMobileMenu(!showMobileMenu);
    };

    return (
        <>
            <div className="nav-header">
                <h1 className='title-main'><a href="#">
                    <span className='title-logo-part-one'>FO</span>
                    <span className='title-logo-part-two'>ODIE</span>
                    </a>
                </h1>
                
                {/* Burger menu button for mobile */}
                <button 
                    className="nav-header__burger"
                    onClick={toggleMobileMenu}
                    aria-label="Toggle menu"
                >
                    <span className={`nav-header__burger-line ${showMobileMenu ? 'open' : ''}`}></span>
                    <span className={`nav-header__burger-line ${showMobileMenu ? 'open' : ''}`}></span>
                    <span className={`nav-header__burger-line ${showMobileMenu ? 'open' : ''}`}></span>
                </button>
            </div>

            <nav className={`nav-bar ${showMobileMenu ? 'nav-bar--mobile-open' : ''}`}>
                <ul className='nav-links'>
                    <li onClick={handleRandomClick}>New</li>
                    <li onClick={handleRandomClick}>Trending</li>
                    <li onClick={handleRandomClick}>Random</li>
                    
                    {/* Dropdown for categories */}
                    <li 
                        className="nav-links__dropdown"
                        ref={dropdownRef}
                    >
                        <span 
                            className="nav-links__dropdown-trigger"
                            onClick={toggleDropdown}
                        >
                            Category
                            <svg 
                                className={`nav-links__dropdown-icon ${showDropdown ? 'rotate' : ''}`}
                                width="12" 
                                height="12" 
                                viewBox="0 0 12 12"
                            >
                                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="2" fill="none"/>
                            </svg>
                        </span>

                        {showDropdown && (
                            <div className="nav-links__dropdown-menu">
                                {categories.slice(0, 10).map((cat) => (
                                    <div
                                        key={cat.idCategory}
                                        className="nav-links__dropdown-item"
                                        onClick={() => handleCategoryClick(cat.strCategory)}
                                    >
                                        {cat.strCategory}
                                    </div>
                                ))}
                            </div>
                        )}
                    </li>
                </ul>
            </nav>
        </>
    );
}