import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChefHat, Heart, ArrowLeft, Share2, Tag, Globe } from 'lucide-react';
import { fetchRecipeDetails } from '../services/api';
import { useFavorites } from '../hooks/useFavorites';

function RecipeDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);
    const { toggleFavorite, isFavorite } = useFavorites();

    useEffect(() => {
        const getRecipe = async () => {
            setLoading(true);
            try {
                const data = await fetchRecipeDetails(id);
                if (data) {
                    setRecipe(data);
                } else {
                    setError('Recipe not found.');
                }
            } catch (err) {
                setError('An error occurred while fetching the recipe details.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        getRecipe();
    }, [id]);

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (loading) {
        return (
            <div className="text-center pt-4">
                <div className="loader"></div>
                <p>Loading recipe details...</p>
            </div>
        );
    }

    if (error || !recipe) {
        return (
            <div className="pt-4">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ArrowLeft size={20} />
                    Go Back
                </button>
                <div className="empty-state">
                    <ChefHat className="empty-state-icon" />
                    <h3>Oops!</h3>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    // Extract ingredients and measurements
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ingredient = recipe[`strIngredient${i}`];
        const measure = recipe[`strMeasure${i}`];

        if (ingredient && ingredient.trim() !== '') {
            ingredients.push({
                ingredient,
                measure: measure ? measure.trim() : ''
            });
        }
    }

    const isFav = isFavorite(recipe.idMeal);

    // Format instructions
    // TheMealDB often returns \r\n
    const formatInstructions = (text) => {
        return text.replace(/\r\n/g, '\n').split('\n').filter(step => step.trim() !== '');
    };

    return (
        <div className="pt-4">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <ArrowLeft size={20} />
                Go Back
            </button>

            <div className="recipe-hero">
                <img
                    src={recipe.strMealThumb}
                    alt={recipe.strMeal}
                    className="recipe-hero-img"
                />
            </div>

            <div className="recipe-header">
                <div>
                    <h1 className="recipe-title-large">{recipe.strMeal}</h1>
                    <div className="badges mt-4">
                        {recipe.strCategory && (
                            <span className="badge">
                                <Tag size={16} />
                                {recipe.strCategory}
                            </span>
                        )}
                        {recipe.strArea && (
                            <span className="badge">
                                <Globe size={16} />
                                {recipe.strArea}
                            </span>
                        )}
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
                    <button
                        className={`btn-primary ${isFav ? 'active' : ''}`}
                        onClick={() => toggleFavorite({
                            idMeal: recipe.idMeal,
                            strMeal: recipe.strMeal,
                            strMealThumb: recipe.strMealThumb,
                            strCategory: recipe.strCategory
                        })}
                        style={{ backgroundColor: isFav ? 'var(--bg-secondary)' : 'var(--accent-color)', color: isFav ? 'var(--accent-color)' : '#fff', border: isFav ? '1px solid var(--accent-color)' : '1px solid transparent' }}
                    >
                        <Heart size={20} fill={isFav ? "currentColor" : "none"} />
                        {isFav ? 'Saved to Favorites' : 'Save Recipe'}
                    </button>

                    <button
                        className="btn-primary"
                        onClick={handleShare}
                        style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}
                    >
                        <Share2 size={20} />
                        {copied ? 'Link Copied!' : 'Share Recipe'}
                    </button>
                </div>
            </div>

            <div className="recipe-content">
                <div className="ingredients-panel">
                    <h2 className="section-title">
                        <ChefHat size={24} />
                        Ingredients
                    </h2>
                    <div className="ingredient-list">
                        {ingredients.map((item, index) => (
                            <div key={index} className="ingredient-item">
                                <span className="ingredient-name">{item.ingredient}</span>
                                <span className="ingredient-measure">{item.measure}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="instructions-panel">
                    <h2 className="section-title">Instructions</h2>
                    <div className="instructions-text">
                        {formatInstructions(recipe.strInstructions).map((step, idx) => (
                            <div key={idx} style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
                                <div style={{
                                    background: 'var(--bg-secondary)',
                                    color: 'var(--accent-color)',
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 'bold',
                                    flexShrink: 0,
                                    border: '1px solid var(--border-color)'
                                }}>
                                    {idx + 1}
                                </div>
                                <p style={{ marginTop: '0.2rem', color: 'var(--text-primary)' }}>{step}</p>
                            </div>
                        ))}
                    </div>

                    {recipe.strYoutube && (
                        <div className="mt-4">
                            <h2 className="section-title" style={{ marginTop: '3rem' }}>Video Tutorial</h2>
                            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                                <iframe
                                    src={`https://www.youtube.com/embed/${recipe.strYoutube.includes('?v=') ? recipe.strYoutube.split('?v=')[1] : recipe.strYoutube.split('/').pop()}`}
                                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                                    allowFullScreen
                                    title="Recipe Video Tutorial"
                                ></iframe>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default RecipeDetails;
