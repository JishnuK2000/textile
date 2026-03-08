import { Sparkles, Heart, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-rose-50 to-pink-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Gopika Textile</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Celebrating the beauty of Indian traditions through carefully crafted clothing
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
              <p>
                Gopika Textile was founded with a vision to bring together the richness of Indian textile traditions and modern fashion trends. Our goal is to offer elegant clothing that celebrates culture while staying stylish and comfortable.
              </p>
              <p>
                We carefully select fabrics and designs that reflect craftsmanship, elegance, and timeless beauty. Every piece in our collection tells a story of tradition meeting contemporary style.
              </p>
              <p>
                From festive occasions to everyday elegance, our collections are designed to make you feel confident and beautiful, celebrating the perfect blend of heritage and modern fashion.
              </p>
            </div>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.pexels.com/photos/3394310/pexels-photo-3394310.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Indian textile craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              To deliver high-quality ethnic fashion that combines tradition, comfort, and modern style
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <div className="bg-white p-8 rounded-2xl shadow-md text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 rounded-full mb-4">
              <Sparkles className="h-8 w-8 text-rose-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Quality Craftsmanship</h3>
            <p className="text-gray-600">Every piece is crafted with attention to detail and premium materials</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 rounded-full mb-4">
              <Heart className="h-8 w-8 text-rose-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Elegant Design</h3>
            <p className="text-gray-600">Timeless designs that blend traditional and contemporary aesthetics</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 rounded-full mb-4">
              <Users className="h-8 w-8 text-rose-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Customer Satisfaction</h3>
            <p className="text-gray-600">Your happiness is our priority with excellent service</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 rounded-full mb-4">
              <Award className="h-8 w-8 text-rose-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Affordable Luxury</h3>
            <p className="text-gray-600">Premium quality fashion at prices that make sense</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Why Choose Gopika Textile?</h2>
          <div className="max-w-3xl mx-auto space-y-4 text-gray-700 text-lg leading-relaxed">
            <p>
              We understand that fashion is more than just clothing – it's about expressing your identity and celebrating your culture. That's why we combine traditional Indian craftsmanship with modern design sensibilities.
            </p>
            <p>
              Our collection features carefully curated pieces that work for every occasion, from daily wear to special celebrations. We believe in offering quality that lasts and style that endures.
            </p>
            <p>
              Join thousands of satisfied customers who trust Gopika Textile for their ethnic fashion needs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
