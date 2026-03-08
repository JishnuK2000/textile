import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Truck, Shield, RefreshCw } from 'lucide-react';
import { products } from '../data/mockdata';

type Product = typeof products[0];

export default function ProductDetail() {

  const { slug } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  useEffect(() => {
    if (slug) {
      loadProduct();
    }
  }, [slug]);

  const loadProduct = () => {

    const foundProduct = products.find((p) => p.slug === slug);

    if (foundProduct) {

      setProduct(foundProduct);

      if (foundProduct.sizes.length > 0)
        setSelectedSize(foundProduct.sizes[0]);

      if (foundProduct.colors.length > 0)
        setSelectedColor(foundProduct.colors[0]);

      const related = products
        .filter(
          (p) =>
            p.category_id === foundProduct.category_id &&
            p.id !== foundProduct.id
        )
        .slice(0, 4);

      setRelatedProducts(related);
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-7xl mx-auto py-12 px-4">

        <div className="grid lg:grid-cols-2 gap-10 bg-white p-8 rounded-2xl shadow">

          <img
            src={product.image_url}
            alt={product.name}
            className="w-full rounded-xl"
          />

          <div>

            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

            <div className="flex mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.floor(product.rating)
                      ? "fill-rose-500 text-rose-500"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>

            <p className="text-3xl font-bold text-rose-600 mb-4">
              ₹{product.price}
            </p>

            <p className="mb-6 text-gray-600">
              {product.description}
            </p>

            {/* SIZE */}
            {product.sizes.length > 0 && (
              <div className="mb-6">

                <p className="font-semibold mb-2">Size</p>

                <div className="flex gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded ${
                        selectedSize === size
                          ? "border-rose-600 text-rose-600"
                          : ""
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>

              </div>
            )}

            {/* COLOR */}
            {product.colors.length > 0 && (
              <div className="mb-6">

                <p className="font-semibold mb-2">Color</p>

                <div className="flex gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border rounded ${
                        selectedColor === color
                          ? "border-rose-600 text-rose-600"
                          : ""
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>

              </div>
            )}

            <div className="flex gap-4 mt-6">

              <button className="flex-1 bg-rose-600 text-white py-3 rounded-lg flex items-center justify-center gap-2">
                <ShoppingCart size={18} />
                Add to Cart
              </button>

              <button className="border border-rose-600 text-rose-600 px-4 rounded-lg">
                <Heart />
              </button>

            </div>

            {/* FEATURES */}

            <div className="grid grid-cols-3 gap-4 mt-10 text-sm">

              <div className="flex gap-2 items-center">
                <Truck className="text-rose-600" />
                Free Shipping
              </div>

              <div className="flex gap-2 items-center">
                <Shield className="text-rose-600" />
                Secure Payment
              </div>

              <div className="flex gap-2 items-center">
                <RefreshCw className="text-rose-600" />
                Easy Returns
              </div>

            </div>

          </div>

        </div>


        {/* RELATED PRODUCTS */}

        {relatedProducts.length > 0 && (

          <div className="mt-16">

            <h2 className="text-2xl font-bold mb-8">
              Related Products
            </h2>

            <div className="grid md:grid-cols-4 gap-6">

              {relatedProducts.map((item) => (

                <Link
                  key={item.id}
                  to={`/product/${item.slug}`}
                  className="bg-white rounded-xl shadow hover:shadow-lg"
                >

                  <img
                    src={item.image_url}
                    className="w-full h-64 object-cover rounded-t-xl"
                  />

                  <div className="p-4">

                    <h3 className="font-semibold">
                      {item.name}
                    </h3>

                    <p className="text-rose-600 font-bold">
                      ₹{item.price}
                    </p>

                  </div>

                </Link>

              ))}

            </div>

          </div>

        )}

      </div>

    </div>
  );
}