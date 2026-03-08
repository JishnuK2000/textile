import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Heart, Star, SlidersHorizontal } from 'lucide-react';
import { products as productData, categories as categoryData } from '../data/mockdata';

type Product = typeof productData[0];
type Category = typeof categoryData[0];

export default function Products() {

  const [searchParams] = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories] = useState<Category[]>(categoryData);

  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState('');

  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {

    const categoryParam = searchParams.get('category');

    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }

  }, [searchParams]);

  useEffect(() => {
    filterProducts();
  }, [selectedCategory, priceRange]);



  const filterProducts = () => {

    let filtered = [...productData];

    // CATEGORY FILTER
    if (selectedCategory) {

      const category = categoryData.find(
        (c) => c.slug === selectedCategory
      );

      if (category) {
        filtered = filtered.filter(
          (p) => p.category_id === category.id
        );
      }
    }


    // PRICE FILTER
    if (priceRange) {

      const [min, max] = priceRange.split('-').map(Number);

      filtered = filtered.filter(
        (p) => p.price >= min && (max ? p.price <= max : true)
      );

    }

    setProducts(filtered);

  };



  return (
    <div className="min-h-screen bg-gray-50">

      {/* HEADER */}

      <div className="bg-gradient-to-br from-rose-50 to-pink-50 py-12">

        <div className="max-w-7xl mx-auto px-4">

          <h1 className="text-4xl font-bold mb-2">
            Shop Our Collection
          </h1>

          <p className="text-gray-600">
            Discover premium ethnic and modern fashion
          </p>

        </div>

      </div>



      <div className="max-w-7xl mx-auto py-8 px-4">

        <div className="flex flex-col lg:flex-row gap-8">

          {/* FILTER SIDEBAR */}

          <aside className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>

            <div className="bg-white p-6 rounded-xl shadow sticky top-24">

              <h2 className="font-bold mb-4">
                Filters
              </h2>

              {/* CATEGORY */}

              <div className="mb-6">

                <p className="font-semibold mb-2">
                  Category
                </p>

                <div className="space-y-2">

                  <label className="flex items-center">
                    <input
                      type="radio"
                      value=""
                      checked={selectedCategory === ''}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                    />
                    <span className="ml-2">
                      All
                    </span>
                  </label>

                  {categories.map((cat) => (

                    <label key={cat.id} className="flex items-center">

                      <input
                        type="radio"
                        value={cat.slug}
                        checked={selectedCategory === cat.slug}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                      />

                      <span className="ml-2">
                        {cat.name}
                      </span>

                    </label>

                  ))}

                </div>

              </div>



              {/* PRICE */}

              <div>

                <p className="font-semibold mb-2">
                  Price Range
                </p>

                {[
                  { label: "All Prices", value: "" },
                  { label: "Under ₹1000", value: "0-1000" },
                  { label: "₹1000 - ₹2000", value: "1000-2000" },
                  { label: "₹2000 - ₹4000", value: "2000-4000" },
                  { label: "₹4000+", value: "4000-999999" }
                ].map((range) => (

                  <label key={range.value} className="flex items-center">

                    <input
                      type="radio"
                      value={range.value}
                      checked={priceRange === range.value}
                      onChange={(e) => setPriceRange(e.target.value)}
                    />

                    <span className="ml-2">
                      {range.label}
                    </span>

                  </label>

                ))}

              </div>

            </div>

          </aside>



          {/* PRODUCTS */}

          <div className="flex-1">

            <div className="flex justify-between mb-6">

              <p>
                <b>{products.length}</b> products
              </p>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex gap-2"
              >
                <SlidersHorizontal size={18} />
                Filters
              </button>

            </div>



            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {products.map((product) => (

                <ProductCard key={product.id} product={product} />

              ))}

            </div>



            {products.length === 0 && (

              <div className="text-center py-16 text-gray-500">

                No products found

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}



function ProductCard({ product }: { product: Product }) {

  return (

    <Link
      to={`/product/${product.slug}`}
      className="group bg-white rounded-xl shadow hover:shadow-lg"
    >

      <div className="relative">

        <img
          src={product.image_url}
          className="w-full h-72 object-cover rounded-t-xl"
        />

        {product.is_new_arrival && (
          <span className="absolute top-3 left-3 bg-rose-600 text-white px-2 py-1 text-xs rounded">
            New
          </span>
        )}

        <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow">

          <Heart className="text-rose-600" size={18} />

        </button>

      </div>

      <div className="p-4">

        <h3 className="font-semibold mb-1">
          {product.name}
        </h3>

        <div className="flex mb-2">

          {[...Array(5)].map((_, i) => (

            <Star
              key={i}
              className={`h-4 w-4 ${
                i < Math.floor(product.rating)
                  ? "fill-rose-500 text-rose-500"
                  : "text-gray-300"
              }`}
            />

          ))}

        </div>

        <p className="font-bold text-rose-600">
          ₹{product.price}
        </p>

      </div>

    </Link>

  );
}