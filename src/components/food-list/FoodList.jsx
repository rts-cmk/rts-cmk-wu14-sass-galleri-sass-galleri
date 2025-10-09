import React from 'react'
import './FoodList.sass';
import FoodCards from './FoodCards.jsx';


export default function FoodList() {
    //Generate from api with modals for photos and recipes
    const FetchAPI = async () => {
        const response = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
        const data = await response.json();
        return data;
    }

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