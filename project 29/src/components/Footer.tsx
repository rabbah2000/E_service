import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-white shadow-inner pt-8 pb-4">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <Logo className="h-8 w-8" />
              <span className="font-bold text-xl text-primary mr-2">الخدمات الإلكترونية</span>
            </div>
            <p className="text-text-secondary text-sm mb-4">
              منصتنا تربط بين العملاء ومقدمي الخدمات بطريقة سهلة وسريعة، لتوفير حلول مناسبة لجميع احتياجاتك المنزلية والمهنية.
            </p>
            <div className="flex space-x-4 space-x-reverse">
              <a href="#" className="text-text-secondary hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-text-secondary hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-text-secondary hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-1">
            <h3 className="font-bold text-lg mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-text-secondary hover:text-primary transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-text-secondary hover:text-primary transition-colors">
                  الخدمات
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-text-secondary hover:text-primary transition-colors">
                  من نحن
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-text-secondary hover:text-primary transition-colors">
                  اتصل بنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-1">
            <h3 className="font-bold text-lg mb-4">خدماتنا</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="text-text-secondary hover:text-primary transition-colors">
                  السباكة
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-text-secondary hover:text-primary transition-colors">
                  الكهرباء
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-text-secondary hover:text-primary transition-colors">
                  المعلوماتية
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-text-secondary hover:text-primary transition-colors">
                  التنظيف
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-1">
            <h3 className="font-bold text-lg mb-4">معلومات الاتصال</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="ml-2 mt-1 text-primary" size={18} />
                <span className="text-text-secondary">شارع محمد الخامس، الرباط، المغرب</span>
              </li>
              <li className="flex items-center">
                <Phone className="ml-2 text-primary" size={18} />
                <span className="text-text-secondary">+212 5XX-XXXXXX</span>
              </li>
              <li className="flex items-center">
                <Mail className="ml-2 text-primary" size={18} />
                <span className="text-text-secondary">info@eservices.ma</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-6 border-gray-200" />

        <div className="text-center text-text-secondary text-sm">
          <p>© {new Date().getFullYear()} الخدمات الإلكترونية. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;