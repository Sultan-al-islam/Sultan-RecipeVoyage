import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';

function RecipeCard({ recipe }) {
    const { toggleFavorite, isFavorite } = useFavorites();
    const isFav = isFavorite(recipe.idMeal);

    const handleFavoriteClick = (e) => {
        e.preventDefault();
        toggleFavorite({
            idMeal: recipe.idMeal,
            strMeal: recipe.strMeal,
            strMealThumb: recipe.strMealThumb,
            strCategory: recipe.strCategory || 'Unknown'
        });
    };

    return (
        <Link to={`/recipe/${recipe.idMeal}`} className="recipe-card">
            <button
                className={`fav-btn ${isFav ? 'active' : ''}`}
                onClick={handleFavoriteClick}
                title={isFav ? "Remove from favorites" : "Add to favorites"}
            >
                <Heart size={20} fill={isFav ? "currentColor" : "none"} />
            </button>

            <div className="recipe-card-img-wrap">
                <img
                    src={recipe.strMealThumb}
                    alt={recipe.strMeal}
                    className="recipe-card-img"
                    loading="lazy"
                />
            </div>

            <div className="recipe-card-content">
                {recipe.strCategory && (
                    <span className="recipe-category">{recipe.strCategory}</span>
                )}
                <h3 className="recipe-title">{recipe.strMeal}</h3>

                <div className="recipe-meta">
                    <span>View Recipe &rarr;</span>
                </div>
            </div>
        </Link>
    );
}

export default RecipeCard;
