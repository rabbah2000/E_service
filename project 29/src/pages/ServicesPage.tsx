import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter, ChevronLeft } from 'lucide-react';
import { services, serviceCategories } from '../data/services';

const ServicesPage = () => {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredServices, setFilteredServices] = useState(services);
  const [activeCategory, setActiveCategory] = useState(categoryFilter || 'all');
  
  useEffect(() => {
    let result = services;
    
    // Apply category filter
    if (activeCategory && activeCategory !== 'all') {
      result = result.filter(service => service.categoryId === activeCategory);
    }
    
    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(service => 
        service.name.toLowerCase().includes(query) || 
        service.description.toLowerCase().includes(query)
      );
    }
    
    setFilteredServices(result);
  }, [searchQuery, activeCategory]);
  
  useEffect(() => {
    if (categoryFilter) {
      setActiveCategory(categoryFilter);
    }
  }, [categoryFilter]);
  
  return (
    <div className="animate-fade-in">
      {/* Services Header */}
      <section className="bg-gradient-to-l from-primary/10 to-secondary/10 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-center">خدماتنا</h1>
          <p className="text-text-secondary text-lg mb-6 text-center max-w-2xl mx-auto">
            اكتشف مجموعة متنوعة من الخدمات المنزلية والمهنية عالية الجودة
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto">
            <input
              type="text"
              placeholder="ابحث عن خدمة..."
              className="w-full py-3 px-4 pr-12 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="absolute left-2 top-1/2 transform -translate-y-1/2 p-2 bg-primary text-white rounded-md">
              <Search size={20} />
            </div>
          </div>
        </div>
      </section>
      
      {/* Category Filters */}
      <section className="py-6 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center mb-2">
            <Filter size={18} className="ml-2 text-primary" />
            <h2 className="font-medium">تصفية حسب الفئة</h2>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === 'all' 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              }`}
              onClick={() => setActiveCategory('all')}
            >
              الكل
            </button>
            
            {serviceCategories.map((category) => (
              <button
                key={category.id}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category.id 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                }`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>
      
      {/* Services List */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <div key={service.id} className="card animate-slide-up">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                  <p className="text-text-secondary mb-4">{service.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-primary">
                      ابتداءً من {service.price} درهم
                    </span>
                    <Link
                      to={`/services/${service.id}`}
                      className="inline-flex items-center text-secondary font-medium hover:underline"
                    >
                      المزيد
                      <ChevronLeft size={16} className="mr-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-text-secondary text-lg">لم يتم العثور على خدمات مطابقة للبحث</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="mt-4 btn btn-primary"
              >
                عرض جميع الخدمات
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;