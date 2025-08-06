import recipesData from '../recipes.json';
import { Recipe, RecipeCategory } from '../types/recipe';

export const recipes: Recipe[] = recipesData as Recipe[];

export const getCategories = (): RecipeCategory[] => {
  const categoryCounts: { [key: string]: number } = {};
  
  recipes.forEach(recipe => {
    const category = recipe.CategoryName;
    categoryCounts[category] = (categoryCounts[category] || 0) + 1;
  });
  
  return Object.entries(categoryCounts)
    .map(([name, count]: [string, number]) => ({ name, count }))
    .sort((a: RecipeCategory, b: RecipeCategory) => a.name.localeCompare(b.name));
};

export const getRecipesByCategory = (category: string): Recipe[] => {
  return recipes.filter(recipe => recipe.CategoryName === category);
};

export const getRecipeById = (id: string | number): Recipe | undefined => {
  return recipes.find(recipe => recipe.Id.toString() === id.toString());
};

export const searchRecipes = (query: string): Recipe[] => {
  const lowercaseQuery = query.toLowerCase();
  return recipes.filter(recipe => 
    recipe.Name.toLowerCase().includes(lowercaseQuery) ||
    recipe.CategoryName.toLowerCase().includes(lowercaseQuery) ||
    recipe.Ingredients.some(ingredient => 
      ingredient.Name.toLowerCase().includes(lowercaseQuery)
    ) ||
    (recipe.Description && recipe.Description.toLowerCase().includes(lowercaseQuery))
  );
}; 