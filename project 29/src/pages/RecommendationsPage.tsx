import React, { useState } from 'react';
import { Star, MapPin, Phone, Filter, Check } from 'lucide-react';

interface Provider {
  id: number;
  name: string;
  image: string;
  service: string;
  rating: number;
  completedJobs: number;
  startingPrice: number;
  city: string;
  badges: string[];
}

const providers: Provider[] = [
  {
    id: 1,
    name: 'أحمد محمد',
    image: 'https://images.pexels.com/photos/8005397/pexels-photo-8005397.jpeg?auto=compress&cs=tinysrgb&w=600',
    service: 'كهربائي',
    rating: 4.9,
    completedJobs: 156,
    startingPrice: 100,
    city: 'الرباط',
    badges: ['موصى به', 'خبير معتمد']
  },
  {
    id: 2,
    name: 'سارة علي',
    image: 'https://images.pexels.com/photos/6195133/pexels-photo-6195133.jpeg?auto=compress&cs=tinysrgb&w=600',
    service: 'سباكة',
    rating: 4.8,
    completedJobs: 98,
    startingPrice: 120,
    city: 'الدار البيضاء',
    badges: ['موصى به']
  },
  {
    id: 3,
    name: 'محمد أحمد',
    image: 'https://images.pexels.com/photos/6476260/pexels-photo-6476260.jpeg?auto=compress&cs=tinysrgb&w=600',
    service: 'معلوماتية',
    rating: 4.7,
    completedJobs: 73,
    startingPrice: 150,
    city: 'طنجة',
    badges: ['خبير معتمد']
  },
  {
    id: 4,
    name: 'فاطمة محمد',
    image: 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=600',
    service: 'تنظيف',
    rating: 4.6,
    completedJobs: 124,
    startingPrice: 80,
    city: 'مراكش',
    badges: ['موصى به']
  }
];

const RecommendationsPage = () => {
  const [filters, setFilters] = useState({
    service: '',
    city: '',
    minRating: 0,
    maxPrice: 1000
  });

  const cities = ['الرباط', 'الدار البيضاء', 'طنجة', 'مراكش'];
  const services = ['كهربائي', 'سباكة', 'معلوماتية', 'تنظيف'];

  const handleFilterChange = (key: string, value: string | number) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      {/* Header */}
      <section className="bg-gradient-to-l from-primary/10 to-secondary/10 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            أفضل مزودي الخدمة لك
          </h1>
          <p className="text-text-secondary text-lg text-center max-w-2xl mx-auto">
            اختر من بين أفضل مزودي الخدمة حسب تقييمات العملاء وخبراتهم
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center mb-4">
            <Filter size={20} className="text-primary ml-2" />
            <h2 className="text-xl font-bold">تصفية النتائج</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Service Filter */}
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                نوع الخدمة
              </label>
              <select
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                value={filters.service}
                onChange={(e) => handleFilterChange('service', e.target.value)}
              >
                <option value="">الكل</option>
                {services.map(service => (
                  <option key={service} value={service}>{service}</option>
                ))}
              </select>
            </div>

            {/* City Filter */}
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                المدينة
              </label>
              <select
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                value={filters.city}
                onChange={(e) => handleFilterChange('city', e.target.value)}
              >
                <option value="">الكل</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            {/* Rating Filter */}
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                التقييم الأدنى
              </label>
              <select
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                value={filters.minRating}
                onChange={(e) => handleFilterChange('minRating', Number(e.target.value))}
              >
                <option value="0">الكل</option>
                <option value="4">4+ نجوم</option>
                <option value="4.5">4.5+ نجوم</option>
                <option value="4.8">4.8+ نجوم</option>
              </select>
            </div>

            {/* Price Filter */}
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                السعر الأقصى
              </label>
              <input
                type="range"
                min="0"
                max="1000"
                step="50"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', Number(e.target.value))}
                className="w-full"
              />
              <div className="text-sm text-text-secondary mt-1">
                حتى {filters.maxPrice} درهم
              </div>
            </div>
          </div>
        </div>

        {/* Providers List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {providers.map((provider) => (
            <div key={provider.id} className="card animate-slide-up">
              {/* Provider Image and Badges */}
              <div className="relative mb-4">
                <img
                  src={provider.image}
                  alt={provider.name}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <div className="absolute top-2 right-2 flex flex-col gap-2">
                  {provider.badges.map((badge, index) => (
                    <span
                      key={index}
                      className="bg-primary text-white text-sm px-3 py-1 rounded-full flex items-center"
                    >
                      <Check size={14} className="ml-1" />
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              {/* Provider Info */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg">{provider.name}</h3>
                  <p className="text-text-secondary">{provider.service}</p>
                </div>
                <div className="flex items-center bg-warning/10 text-warning px-2 py-1 rounded">
                  <Star size={16} className="ml-1" fill="currentColor" />
                  <span className="font-medium">{provider.rating}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between mb-4 text-sm">
                <div className="text-text-secondary">
                  {provider.completedJobs} خدمة مكتملة
                </div>
                <div className="font-bold text-primary">
                  يبدأ من {provider.startingPrice} درهم
                </div>
              </div>

              {/* Location and Contact */}
              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center text-text-secondary">
                  <MapPin size={16} className="ml-1" />
                  <span>{provider.city}</span>
                </div>
                <div className="flex gap-2">
                  <button className="btn bg-secondary hover:bg-secondary/90 text-sm">
                    <Phone size={16} className="ml-1" />
                    اتصل
                  </button>
                  <button className="btn btn-primary text-sm">
                    احجز الآن
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecommendationsPage;