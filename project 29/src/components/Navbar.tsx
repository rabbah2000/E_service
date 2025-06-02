import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, ShoppingBag, Home, Phone, Info, MapPin, Image, ThumbsUp, Paintbrush } from 'lucide-react';
import Logo from './Logo';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { name: 'الرئيسية', path: '/', icon: <Home className="inline ml-1" size={18} /> },
    { name: 'الخدمات', path: '/services', icon: <ShoppingBag className="inline ml-1" size={18} /> },
    { name: 'تصميم الصالون', path: '/salon-decoration', icon: <Paintbrush className="inline ml-1" size={18} /> },
    { name: 'مزودي الخدمة', path: '/nearby-providers', icon: <MapPin className="inline ml-1" size={18} /> },
    { name: 'تحليل الصور', path: '/image-analysis', icon: <Image className="inline ml-1" size={18} /> },
    { name: 'التوصيات', path: '/recommendations', icon: <ThumbsUp className="inline ml-1" size={18} /> },
    { name: 'حجوزاتي', path: '/bookings', icon: <ShoppingBag className="inline ml-1" size={18} /> },
    { name: 'ملفي', path: '/profile', icon: <User className="inline ml-1" size={18} /> },
    { name: 'اتصل بنا', path: '/contact', icon: <Phone className="inline ml-1" size={18} /> },
    { name: 'من نحن', path: '/about', icon: <Info className="inline ml-1" size={18} /> },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <Logo className="h-10 w-10" />
          <span className="font-bold text-xl text-primary mr-2">الخدمات الإلكترونية</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 space-x-reverse">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium py-1 border-b-2 transition-colors duration-300 ${
                location.pathname === link.path
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-primary hover:border-primary/50'
              }`}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
        </nav>
        
        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-text-primary focus:outline-none"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white animate-fade-in">
          <div className="container mx-auto px-4 py-2">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                    location.pathname === link.path
                      ? 'bg-primary/10 text-primary'
                      : 'text-text-secondary hover:text-primary hover:bg-primary/5'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.icon}
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;