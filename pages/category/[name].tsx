import { GetStaticPaths, GetStaticProps } from 'next';
import Layout from '../../components/Layout';
import { getRecipesByCategory, getCategories } from '../../data/recipes';
import { Recipe } from '../../types/recipe';
import Link from 'next/link';
import { ArrowLeft, Star } from 'lucide-react';

interface CategoryPageProps {
  categoryName: string;
  recipes: Recipe[];
}

export default function CategoryPage({ categoryName, recipes }: CategoryPageProps) {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        {/* Category Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{categoryName}</h1>
          <p className="text-lg text-gray-600">{recipes.length} recipes</p>
        </div>

        {/* Recipes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe) => (
            <Link key={recipe.Id} href={`/recipe/${recipe.Id}`}>
              <div className="recipe-card">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{recipe.Name}</h3>
                {recipe.Description && (
                  <p className="text-sm text-gray-700 mb-4 line-clamp-3">{recipe.Description}</p>
                )}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{recipe.Ingredients.length} ingredients</span>
                  {recipe.Favorite && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {recipes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No recipes found in this category.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const categories = getCategories();
  const paths = categories.map((category) => ({
    params: { name: category.name },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<CategoryPageProps> = async ({ params }) => {
  const categoryName = params?.name as string;
  const recipes = getRecipesByCategory(categoryName);

  return {
    props: {
      categoryName,
      recipes,
    },
  };
}; 