import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, User, Menu, Search } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div className="hidden md:block">
              <span>Free Shipping on Orders Above ₹999</span>
            </div>
            <div className="flex items-center gap-4 ml-auto">
              <a href="tel:+919876543210" className="hover:text-rose-600 transition-colors">+91 9000000000</a>
              <span className="hidden sm:inline">|</span>
              <a href="mailto:info@gopikatextile.com" className="hidden sm:inline hover:text-rose-600 transition-colors">info@gopikatextile.com</a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center">
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              Gopika Textile
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-rose-600 transition-colors font-medium">Home</Link>
            <Link to="/categories" className="text-gray-700 hover:text-rose-600 transition-colors font-medium">Categories</Link>
            <Link to="/products" className="text-gray-700 hover:text-rose-600 transition-colors font-medium">Shop</Link>
            <Link to="/about" className="text-gray-700 hover:text-rose-600 transition-colors font-medium">About</Link>
            <Link to="/contact" className="text-gray-700 hover:text-rose-600 transition-colors font-medium">Contact</Link>
          </nav>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Search className="h-5 w-5 text-gray-700" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:block">
              <User className="h-5 w-5 text-gray-700" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:block">
              <Heart className="h-5 w-5 text-gray-700" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
              <ShoppingBag className="h-5 w-5 text-gray-700" />
              <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">0</span>
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Menu className="h-5 w-5 text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          <nav className="max-w-7xl mx-auto px-4 py-4 space-y-2">
            <Link to="/" className="block py-2 text-gray-700 hover:text-rose-600 transition-colors font-medium">Home</Link>
            <Link to="/categories" className="block py-2 text-gray-700 hover:text-rose-600 transition-colors font-medium">Categories</Link>
            <Link to="/products" className="block py-2 text-gray-700 hover:text-rose-600 transition-colors font-medium">Shop</Link>
            <Link to="/about" className="block py-2 text-gray-700 hover:text-rose-600 transition-colors font-medium">About</Link>
            <Link to="/contact" className="block py-2 text-gray-700 hover:text-rose-600 transition-colors font-medium">Contact</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
