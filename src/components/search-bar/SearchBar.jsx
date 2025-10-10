import React, { useState, useEffect, useRef } from 'react';
import './SearchBar.sass';

export default function SearchBar({ onSearch }) {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [loading, setLoading] = useState(false);
    const searchRef = useRef(null);

    // Close suggestions when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Fetch suggestions as user types
    useEffect(() => {
        const fetchSuggestions = async () => {
            if (query.length < 2) {
                setSuggestions([]);
                setShowSuggestions(false);
                return;
            }

            setLoading(true);
            try {
                const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
                const data = await response.json();
                setSuggestions(data.meals ? data.meals.slice(0, 5) : []);
                setShowSuggestions(true);
            } catch (error) {
                console.error('Error fetching suggestions:', error);
                setSuggestions([]);
            }
            setLoading(false);
        };

        // Debounce the API call
        const timeoutId = setTimeout(() => {
            fetchSuggestions();
        }, 300);

        return () => clearTimeout(timeoutId);
    }, [query]);

    const handleInputChange = (e) => {
        setQuery(e.target.value);
    };

    const handleSearch = (searchTerm) => {
        setQuery(searchTerm);
        setShowSuggestions(false);
        onSearch(searchTerm);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch(query);
        }
    };

    const handleSuggestionClick = (meal) => {
        setQuery(meal.strMeal);
        setShowSuggestions(false);
        onSearch(meal.strMeal);
    };

    return (
        <div className="search-bar" ref={searchRef}>
            <input
                type="text"
                placeholder="Search..."
                value={query}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                className="search-bar__input"
            />

            {showSuggestions && suggestions.length > 0 && (
                <div className="search-bar__suggestions">
                    {suggestions.map((meal) => (
                        <div
                            key={meal.idMeal}
                            className="search-bar__suggestion-item"
                            onClick={() => handleSuggestionClick(meal)}
                        >
                            <img 
                                src={meal.strMealThumb} 
                                alt={meal.strMeal}
                                className="search-bar__suggestion-img"
                            />
                            <div className="search-bar__suggestion-info">
                                <span className="search-bar__suggestion-name">{meal.strMeal}</span>
                                {meal.strCategory && (
                                    <span className="search-bar__suggestion-category">{meal.strCategory}</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showSuggestions && query.length >= 2 && suggestions.length === 0 && !loading && (
                <div className="search-bar__suggestions">
                    <div className="search-bar__no-results">No recipes found</div>
                </div>
            )}
        </div>
    );
}