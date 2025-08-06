import Layout from '../components/Layout';
import { getCategories } from '../data/recipes';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CategoriesPage() {
  const categories = getCategories();

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Recipe Categories</h1>
          <p className="text-lg text-gray-600">
            Browse recipes by category
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.name} href={`/category/${category.name}`}>
              <div className="card hover:shadow-lg transition-shadow duration-200 cursor-pointer group">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
                    <p className="text-sm text-gray-600">{category.count} recipes</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors duration-200" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
} 