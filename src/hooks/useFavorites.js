import { useState, useEffect } from 'react';

export function useFavorites() {
    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem('recipes_favorites');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                return [];
            }
        }
        return [];
    });

    useEffect(() => {
        localStorage.setItem('recipes_favorites', JSON.stringify(favorites));
    }, [favorites]);

    const addFavorite = (recipe) => {
        if (!favorites.find(f => f.idMeal === recipe.idMeal)) {
            setFavorites([...favorites, recipe]);
        }
    };

    const removeFavorite = (id) => {
        setFavorites(favorites.filter(f => f.idMeal !== id));
    };

    const isFavorite = (id) => {
        return favorites.some(f => f.idMeal === id);
    };

    const toggleFavorite = (recipe) => {
        if (isFavorite(recipe.idMeal)) {
            removeFavorite(recipe.idMeal);
        } else {
            addFavorite(recipe);
        }
    };

    return { favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite };
}
