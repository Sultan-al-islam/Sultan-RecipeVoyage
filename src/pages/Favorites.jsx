import { Link } from 'react-router-dom';
import { ChefHat, Heart, ArrowLeft } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import { useFavorites } from '../hooks/useFavorites';

function Favorites() {
    const { favorites } = useFavorites();

    return (
        <div className="pt-4">
            <Link to="/" className="back-btn">
                <ArrowLeft size={20} />
                Back to Search
            </Link>

            <div className="text-center my-4">
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                    <Heart fill="var(--accent-color)" color="var(--accent-color)" size={32} />
                    Your Favorite Recipes
                </h1>
                <p style={{ color: 'var(--text-secondary)' }}>
                    {favorites.length} {favorites.length === 1 ? 'recipe' : 'recipes'} saved
                </p>
            </div>

            {favorites.length > 0 ? (
                <div className="grid">
                    {favorites.map(recipe => (
                        <RecipeCard key={recipe.idMeal} recipe={recipe} />
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <ChefHat className="empty-state-icon" />
                    <h3>No Favorites Yet</h3>
                    <p>You haven't added any delicious recipes to your favorites! Start exploring to build your collection.</p>
                    <Link to="/" className="btn-primary mt-4">
                        Find Recipes
                    </Link>
                </div>
            )}
        </div>
    );
}

export default Favorites;
