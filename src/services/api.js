const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const fetchRecipesByName = async (name) => {
    const response = await fetch(`${BASE_URL}/search.php?s=${name}`);
    const data = await response.json();
    return data.meals || [];
};

export const fetchRecipesByIngredient = async (ingredient) => {
    // API has some limitations. It will return 400 or empty if the ingredient is missing
    if (!ingredient.trim()) return [];
    try {
        const response = await fetch(`${BASE_URL}/filter.php?i=${ingredient.trim()}`);
        // If ingredient not found or format is wrong, API sometimes returns text or syntax error
        const text = await response.text();
        if (!text) return []; // Empty response
        try {
            const data = JSON.parse(text);
            return data.meals || [];
        } catch (e) {
            return []; // Return empty on parsing error
        }
    } catch (err) {
        console.error("Ingredients API error", err);
        return [];
    }
};

export const fetchRecipeDetails = async (id) => {
    const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
    const data = await response.json();
    return data.meals ? data.meals[0] : null;
};

export const fetchCategories = async () => {
    try {
        const response = await fetch(`${BASE_URL}/list.php?c=list`);
        const data = await response.json();
        return data.meals || [];
    } catch (e) { return [] }
};

export const fetchRecipesByCategory = async (category) => {
    try {
        const response = await fetch(`${BASE_URL}/filter.php?c=${category}`);
        const data = await response.json();
        return data.meals || [];
    } catch (e) { return [] }
};
