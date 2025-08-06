import { useState } from 'react';
import Layout from '../components/Layout';
import { recipes, getCategories, searchRecipes } from '../data/recipes';
import { Recipe } from '../types/recipe';
import Link from 'next/link';
import { Search } from 'lucide-react';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Recipe[]>([]);
  const categories = getCategories();

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      setSearchResults(searchRecipes(query));
    } else {
      setSearchResults([]);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Family Recipes
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          {recipes.length} recipes
        </p>
        
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search recipes, ingredients, or categories..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            />
          </div>
          
          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border border-gray-200 max-h-96 overflow-y-auto z-10">
              {searchResults.map((recipe) => (
                <Link key={recipe.Id} href={`/recipe/${recipe.Id}`}>
                  <div className="p-4 hover:bg-gray-50 border-b border-gray-100 last:border-b-0">
                    <h3 className="font-semibold text-gray-900">{recipe.Name}</h3>
                    <p className="text-sm text-gray-600">{recipe.CategoryName}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Categories Grid */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((category) => (
            <Link key={category.name} href={`/category/${category.name}`}>
              <div className="card hover:shadow-lg transition-shadow duration-200 cursor-pointer">
                <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-600">{category.count} recipes</p>
              </div>
            </Link>
          ))}
        </div>
      </div>


    </Layout>
  );
} 