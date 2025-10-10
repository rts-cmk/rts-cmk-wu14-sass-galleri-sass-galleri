import React, { useState, useEffect } from 'react';
import './FoodList.sass';
import FoodCards from './FoodCards.jsx';

export default function FoodList({ searchQuery, selectedCategory }) {
    const [meals, setMeals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedMeal, setSelectedMeal] = useState(null);

    // Fetch meals based on search, category, or initial load
    useEffect(() => {
        if (searchQuery && searchQuery.length > 0) {
            searchMeals(searchQuery);
        } else if (selectedCategory) {
            fetchMealsByCategory(selectedCategory);
        } else {
            fetchRandomMeals();
        }
    }, [searchQuery, selectedCategory]);

    const fetchRandomMeals = async () => {
        setLoading(true);
        try {
            // Fetch 20 random meals
            const promises = Array(20).fill().map(() =>
                fetch('https://www.themealdb.com/api/json/v1/1/random.php')
                    .then(res => res.json())
            );
            const results = await Promise.all(promises);
            const mealsData = results.map(result => result.meals[0]);
            setMeals(mealsData);
        } catch (error) {
            console.error('Error fetching random meals:', error);
        }
        setLoading(false);
    };

    const searchMeals = async (query) => {
        setLoading(true);
        try {
            const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
            const data = await response.json();
            setMeals(data.meals || []);
        } catch (error) {
            console.error('Error searching meals:', error);
        }
        setLoading(false);
    };

    const fetchMealsByCategory = async (category) => {
        setLoading(true);
        try {
            const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
            const data = await response.json();
            
            // Get full details for first 20 meals
            const detailedMeals = await Promise.all(
                (data.meals || []).slice(0, 20).map(async (meal) => {
                    const detailRes = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`);
                    const detailData = await detailRes.json();
                    return detailData.meals[0];
                })
            );
            setMeals(detailedMeals);
        } catch (error) {
            console.error('Error fetching category meals:', error);
        }
        setLoading(false);
    };

    const handleCardClick = (meal) => {
        setSelectedMeal(meal);
    };

    const closeModal = () => {
        setSelectedMeal(null);
    };

    if (loading) {
        return <div className="food-list__loading">Loading delicious recipes...</div>;
    }

    return (
        <>
            <div className="food-list">
                <FoodCards meals={meals} onCardClick={handleCardClick} />
            </div>

            {selectedMeal && (
                <RecipeModal meal={selectedMeal} onClose={closeModal} />
            )}
        </>
    );
}

// Recipe Modal Component
function RecipeModal({ meal, onClose }) {
    // Get ingredients list
    const getIngredients = () => {
        const ingredients = [];
        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];
            if (ingredient && ingredient.trim()) {
                ingredients.push(`${measure} ${ingredient}`);
            }
        }
        return ingredients;
    };

    return (
        <div className="modal" onClick={onClose}>
            <div className="modal__content" onClick={(e) => e.stopPropagation()}>
                <button className="modal__close" onClick={onClose}>×</button>
                
                <div className="modal__body">
                    <div className="modal__image-container">
                        <img src={meal.strMealThumb} alt={meal.strMeal} className="modal__image" />
                    </div>
                    
                    <div className="modal__info">
                        <h2 className="modal__title">{meal.strMeal}</h2>
                        
                        <div className="modal__tags">
                            {meal.strCategory && <span className="modal__tag">{meal.strCategory}</span>}
                            {meal.strArea && <span className="modal__tag">{meal.strArea}</span>}
                        </div>

                        <div className="modal__section">
                            <h3>Ingredients</h3>
                            <ul className="modal__ingredients">
                                {getIngredients().map((ingredient, index) => (
                                    <li key={index}>{ingredient}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="modal__section">
                            <h3>Instructions</h3>
                            <p className="modal__instructions">{meal.strInstructions}</p>
                        </div>

                        {meal.strYoutube && (
                            <div className="modal__section">
                                <a 
                                    href={meal.strYoutube} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="modal__video-link"
                                >
                                    Watch Video Tutorial →
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}