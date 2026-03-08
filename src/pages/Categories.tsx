import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories as categoryData } from '../data/mockdata';

type Category = typeof categoryData[0];

export default function Categories() {

  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = () => {
    setCategories(categoryData);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HEADER */}
      <div className="bg-gradient-to-br from-rose-50 to-pink-50 py-16">

        <div className="max-w-7xl mx-auto text-center px-4">

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Collections
          </h1>

          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Explore our premium ethnic and modern fashion collections
          </p>

        </div>

      </div>


      {/* CATEGORY GRID */}
      <div className="max-w-7xl mx-auto py-16 px-4">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {categories.map((category) => (

            <Link
              key={category.id}
              to={`/products?category=${category.slug}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
            >

              <div className="relative h-80 overflow-hidden">

                <img
                  src={category.image_url}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"/>

              </div>

              <div className="p-6">

                <h2 className="text-2xl font-bold text-gray-900 mb-3 flex justify-between items-center">

                  {category.name}

                  <ArrowRight className="h-6 w-6 text-rose-600 group-hover:translate-x-2 transition-transform"/>

                </h2>

                <p className="text-gray-600">
                  {category.description}
                </p>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </div>
  );
}