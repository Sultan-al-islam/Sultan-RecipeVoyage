import { useState, useEffect } from 'react';
import { Search, ChefHat } from 'lucide-react';
import { fetchRecipesByName, fetchRecipesByIngredient, fetchCategories, fetchRecipesByCategory } from '../services/api';
import RecipeCard from '../components/RecipeCard';

function Home() {
    const [query, setQuery] = useState('');
    const [searchType, setSearchType] = useState('name'); // 'name', 'ingredient', 'category'
    const [recipes, setRecipes] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [searched, setSearched] = useState(false);

    // Initial load
    useEffect(() => {
        const loadDefault = async () => {
            setLoading(true);
            try {
                const [recipeData, categoriesData] = await Promise.all([
                    fetchRecipesByName(''),
                    fetchCategories()
                ]);
                setRecipes(recipeData || []);
                setCategories(categoriesData || []);
            } catch (err) {
                setError('Failed to load initial data.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadDefault();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        setError('');
        setSearched(true);
        setRecipes([]);

        try {
            let data = [];
            if (searchType === 'name') {
                data = await fetchRecipesByName(query);
            } else if (searchType === 'ingredient') {
                data = await fetchRecipesByIngredient(query);
            } else if (searchType === 'category') {
                data = await fetchRecipesByCategory(query);
            }
            setRecipes(data || []);
            if (!data || data.length === 0) {
                setError('No recipes found. Try a different search term.');
            }
        } catch (err) {
            setError('An error occurred while searching. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pt-4">
            <div className="text-center">
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Find Your Next Meal</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Discover recipes by name or ingredients</p>
            </div>

            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <form onSubmit={handleSearch} className="search-form">
                    <select
                        value={searchType}
                        onChange={(e) => {
                            setSearchType(e.target.value);
                            setQuery('');
                        }}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--text-primary)',
                            padding: '0 1rem',
                            outline: 'none',
                            borderRight: '1px solid var(--border-color)',
                            cursor: 'pointer'
                        }}
                    >
                        <option value="name" style={{ background: 'black' }}>By Name</option>
                        <option value="ingredient" style={{ background: 'black' }}>By Ingredient</option>
                        <option value="category" style={{ background: 'black' }}>By Category</option>
                    </select>

                    {searchType === 'category' ? (
                        <select
                            className="search-input"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            style={{ backgroundColor: 'transparent' }}
                        >
                            <option value="" style={{ background: 'black' }}>Select a category...</option>
                            {categories.map(c => (
                                <option key={c.strCategory} value={c.strCategory} style={{ background: 'black' }}>
                                    {c.strCategory}
                                </option>
                            ))}
                        </select>
                    ) : (
                        <input
                            type="text"
                            placeholder={searchType === 'name' ? "Search for recipes... e.g. Pasta" : "Search ingredient... e.g. Chicken"}
                            className="search-input"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    )}
                    <button type="submit" className="search-button">
                        <Search size={20} />
                        Search
                    </button>
                </form>
            </div>

            {loading ? (
                <div className="text-center">
                    <div className="loader"></div>
                    <p>Finding delicious recipes...</p>
                </div>
            ) : error ? (
                <div className="empty-state">
                    <ChefHat className="empty-state-icon" />
                    <h3>Oops!</h3>
                    <p>{error}</p>
                </div>
            ) : recipes.length > 0 ? (
                <div className="grid">
                    {recipes.map(recipe => (
                        <RecipeCard key={recipe.idMeal} recipe={recipe} />
                    ))}
                </div>
            ) : searched ? (
                <div className="empty-state">
                    <ChefHat className="empty-state-icon" />
                    <h3>No Recipes Found</h3>
                    <p>We couldn't find anything matching "{query}". Try another search term!</p>
                </div>
            ) : null}
        </div>
    );
}

export default Home;
