import React from 'react'
import './FoodList.sass';
import FoodCards from './FoodCards.jsx';


export default function FoodList() {
    //Generate from api with modals for photos and recipes


    return (
        <>
            <div className="food-list">
                <div className="food-cards">
                    <FoodCards />
                </div>
            </div>
                    
        </>
    )
}