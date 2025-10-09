import React from 'react';
import './FoodCards.sass';

export default function FoodCards() {
    //Generate from api with modals for photos and recipes
    return (
        <>
            <div className="food-card">
                <img className='food-pic' src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Food 1" />
                <h3>Delicious Pasta</h3>
            </div>
            <div className="food-card">
                <img className='food-pic' src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Food 2" />
                <h3>Fresh Salad</h3>
            </div>
            <div className="food-card">
                <img className='food-pic' src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Food 3" />
                <h3>Grilled Steak</h3>
            </div>
            <div className="food-card">
                <img className='food-pic' src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Food 4" />
                <h3>Chocolate Cake</h3>
            </div>
        </>
    );
}