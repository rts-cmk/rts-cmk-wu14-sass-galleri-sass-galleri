import React from 'react';
import './FoodCards.sass';

export default function FoodCards({ meals, onCardClick }) {
    if (!meals || meals.length === 0) {
        return <div className="food-cards__empty">No recipes found. Try a different search!</div>;
    }

    return (
        <div className="food-cards">
            {meals.map((meal) => (
                <div 
                    key={meal.idMeal} 
                    className="food-card"
                    onClick={() => onCardClick(meal)}
                >
                    <img 
                        className='food-card__image' 
                        src={meal.strMealThumb} 
                        alt={meal.strMeal} 
                    />
                    <div className="food-card__overlay">
                        <h3 className="food-card__title">{meal.strMeal}</h3>
                        {meal.strCategory && (
                            <span className="food-card__category">{meal.strCategory}</span>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}