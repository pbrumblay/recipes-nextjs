import { GetStaticPaths, GetStaticProps } from 'next';
import Layout from '../../components/Layout';
import { getRecipeById, recipes } from '../../data/recipes';
import { Recipe } from '../../types/recipe';
import Link from 'next/link';
import { ArrowLeft, Clock, Users, Star } from 'lucide-react';

interface RecipePageProps {
  recipe: Recipe | null;
}

export default function RecipePage({ recipe }: RecipePageProps) {
  if (!recipe) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Recipe Not Found</h1>
          <p className="text-gray-600 mb-6">The recipe you're looking for doesn't exist.</p>
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-800">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Recipes
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Recipes
        </Link>

        {/* Recipe Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{recipe.Name}</h1>
              <p className="text-lg text-gray-600 mb-4">{recipe.CategoryName}</p>
            </div>
            {recipe.Favorite && (
              <Star className="h-6 w-6 text-yellow-500 fill-current" />
            )}
          </div>
          
          {recipe.Description && (
            <p className="text-gray-700 mb-4">{recipe.Description}</p>
          )}
          
          {recipe.Source && (
            <p className="text-sm text-gray-500">
              Source: {recipe.Source}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Ingredients */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Ingredients</h2>
            <ul className="space-y-2">
              {recipe.Ingredients.map((ingredient, index) => (
                <li key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                  <span className="text-gray-900">{ingredient.Name}</span>
                  <span className="text-gray-600 font-medium">{ingredient.Amount}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Instructions</h2>
            <div className="prose prose-gray max-w-none">
              {recipe.Instructions.split('\n').map((step, index) => (
                <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                  {step.trim()}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Recipe Stats */}
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-center space-x-8 text-sm text-gray-600">
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              <span>{recipe.Ingredients.length} ingredients</span>
            </div>
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-1" />
              <span>Recipe #{recipe.Id}</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = recipes.map((recipe) => ({
    params: { id: recipe.Id.toString() },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<RecipePageProps> = async ({ params }) => {
  const id = params?.id as string;
  const recipe = getRecipeById(id);

  return {
    props: {
      recipe: recipe || null,
    },
  };
}; 