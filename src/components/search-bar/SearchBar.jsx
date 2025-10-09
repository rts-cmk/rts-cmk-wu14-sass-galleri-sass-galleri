import React from 'react';
import './SearchBar.sass';

export default function SearchBar({ onSearch }) {



    return (
        <div className="search-bar">
        <input
            type="text"
            placeholder="Search for a recipe..."
            onChange={(e) => onSearch(e.target.value)}
        />
        </div>
    );
}