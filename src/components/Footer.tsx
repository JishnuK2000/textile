import { Link } from 'react-router-dom';
import { Instagram, Facebook, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent mb-4">
              Gopika Textile
            </div>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              Tradition Meets Modern Style. Discover premium ethnic fashion crafted with elegance and comfort.
            </p>
            <div className="flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-800 hover:bg-rose-600 rounded-full transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-800 hover:bg-rose-600 rounded-full transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-800 hover:bg-rose-600 rounded-full transition-colors">
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-rose-400 transition-colors">Home</Link></li>
              <li><Link to="/categories" className="hover:text-rose-400 transition-colors">Categories</Link></li>
              <li><Link to="/products" className="hover:text-rose-400 transition-colors">Shop</Link></li>
              <li><Link to="/about" className="hover:text-rose-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-rose-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products?category=sarees" className="hover:text-rose-400 transition-colors">Sarees</Link></li>
              <li><Link to="/products?category=kurtis" className="hover:text-rose-400 transition-colors">Kurtis</Link></li>
              <li><Link to="/products?category=salwar-suits" className="hover:text-rose-400 transition-colors">Salwar Suits</Link></li>
              <li><Link to="/products?category=lehenga" className="hover:text-rose-400 transition-colors">Lehenga</Link></li>
              <li><Link to="/products?category=ethnic-sets" className="hover:text-rose-400 transition-colors">Ethnic Sets</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-rose-400 flex-shrink-0 mt-0.5" />
                <span>Gopika Textile<br />Calicut, Kerala, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-rose-400 flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-rose-400 transition-colors">+91 9000000000</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-rose-400 flex-shrink-0" />
                <a href="mailto:info@gopikatextile.com" className="hover:text-rose-400 transition-colors">info@gopikatextile.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; 2024 Gopika Textile. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-rose-400 transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-rose-400 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
