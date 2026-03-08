import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star, ArrowRight, Heart } from "lucide-react";
import { categories as categoryData, products as productData, testimonials as testimonialData } from "../data/mockdata";

export default function Home() {

  const [categories, setCategories] = useState<any[]>([]);
  const [newArrivals, setNewArrivals] = useState<any[]>([]);
  const [bestSellers, setBestSellers] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [email, setEmail] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {

    setCategories(categoryData);

    setNewArrivals(
      productData.filter((p) => p.is_new_arrival)
    );

    setBestSellers(
      productData.filter((p) => p.is_best_seller)
    );

    setTestimonials(testimonialData);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <div>

      {/* HERO */}
      <section className="relative h-[600px] flex items-center justify-center bg-gradient-to-br from-rose-50 to-pink-50">
        <img
          src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg"
          className="absolute w-full h-full object-cover opacity-20"
        />

        <div className="relative text-center max-w-4xl">

          <h1 className="text-6xl font-bold mb-6">
            Elegant Ethnic Fashion
          </h1>

          <p className="text-xl mb-8">
            Discover premium sarees, kurtis and designer ethnic wear.
          </p>

          <Link
            to="/products"
            className="px-8 py-4 bg-rose-600 text-white rounded-full"
          >
            Shop Collection
          </Link>

        </div>
      </section>


      {/* CATEGORIES */}
      <section className="py-16 bg-white">

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">

          {categories.map((category) => (

            <Link
              key={category.id}
              to={`/products?category=${category.slug}`}
              className="group rounded-xl overflow-hidden shadow-lg"
            >

              <img
                src={category.image_url}
                className="w-full h-60 object-cover group-hover:scale-110 transition"
              />

              <div className="p-4 bg-black text-white text-center">
                {category.name}
              </div>

            </Link>

          ))}

        </div>

      </section>


      {/* NEW ARRIVALS */}
      <section className="py-16 bg-gray-50">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl font-bold mb-10">New Arrivals</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">

            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product}/>
            ))}

          </div>

        </div>

      </section>


      {/* BEST SELLERS */}
      <section className="py-16 bg-white">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl font-bold mb-10">Best Sellers</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">

            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product}/>
            ))}

          </div>

        </div>

      </section>


      {/* TESTIMONIALS */}
      <section className="py-16 bg-gray-100">

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

          {testimonials.map((t) => (

            <div key={t.id} className="bg-white p-6 rounded-xl shadow">

              <div className="flex mb-3">
                {[...Array(t.rating)].map((_,i)=>(
                  <Star key={i} className="text-yellow-500 fill-yellow-500"/>
                ))}
              </div>

              <p className="italic mb-4">{t.content}</p>

              <b>{t.customer_name}</b>

            </div>

          ))}

        </div>

      </section>


      {/* NEWSLETTER */}
      <section className="py-16 bg-black text-white text-center">

        <h2 className="text-3xl mb-6">Stay Updated</h2>

        <form
          onSubmit={handleNewsletterSubmit}
          className="flex justify-center gap-4"
        >

          <input
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="px-6 py-3 text-black rounded-full"
            placeholder="Enter email"
          />

          <button className="px-6 py-3 bg-rose-600 rounded-full">
            Subscribe
          </button>

        </form>

      </section>

    </div>
  );
}


function ProductCard({ product }: any) {

  return (

    <Link
      to={`/product/${product.slug}`}
      className="bg-white rounded-xl shadow hover:shadow-xl transition"
    >

      <img
        src={product.image_url}
        className="w-full h-64 object-cover"
      />

      <div className="p-4">

        <h3 className="font-semibold">{product.name}</h3>

        <div className="flex mt-2">
          {[...Array(5)].map((_,i)=>(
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

        <p className="text-rose-600 font-bold mt-2">
          ₹{product.price}
        </p>

      </div>

    </Link>

  );
}