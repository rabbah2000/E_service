import React from 'react';
import { Link } from 'react-router-dom';
import { Search, WrenchIcon, Zap, Laptop, Brush, ChevronLeft, Star } from 'lucide-react';
import { serviceCategories } from '../data/services';

const HomePage = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-l from-primary/10 to-secondary/10 py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight text-text-primary">
                الحلول المنزلية المهنية <span className="text-primary">بنقرة واحدة</span>
              </h1>
              <p className="text-text-secondary text-lg mb-6">
                نقدم لكم أفضل الحرفيين والمهنيين لإنجاز خدماتكم المنزلية بجودة عالية وأسعار مناسبة
              </p>
              
              {/* Search Bar */}
              <div className="relative max-w-md">
                <input
                  type="text"
                  placeholder="ما الخدمة التي تبحث عنها؟"
                  className="w-full py-3 px-4 pr-12 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <button className="absolute left-2 top-1/2 transform -translate-y-1/2 p-2 bg-primary text-white rounded-md">
                  <Search size={20} />
                </button>
              </div>
            </div>
            <div className="md:w-1/2">
              <img
                src="https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="فني يقوم بإصلاح"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">خدماتنا المتميزة</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              نقدم مجموعة متنوعة من الخدمات المنزلية والمهنية لتلبية احتياجاتكم المختلفة
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceCategories.map((category) => (
              <Link 
                key={category.id} 
                to={`/services?category=${category.id}`}
                className="card group hover:border-primary hover:border-2 hover:-translate-y-1"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                    {category.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-2">{category.name}</h3>
                <p className="text-text-secondary text-center mb-4">{category.description}</p>
                <div className="text-center">
                  <span className="text-primary font-medium inline-flex items-center group-hover:underline">
                    استعرض الخدمات
                    <ChevronLeft size={16} className="mr-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link to="/services" className="btn btn-primary">
              عرض جميع الخدمات
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">كيف تعمل المنصة؟</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              عملية بسيطة وسريعة للحصول على الخدمة التي تحتاجها
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="card text-center">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">اختر الخدمة</h3>
              <p className="text-text-secondary">
                تصفح الخدمات المتاحة واختر ما يناسب احتياجاتك
              </p>
            </div>
            
            {/* Step 2 */}
            <div className="card text-center">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">حدد موعدًا</h3>
              <p className="text-text-secondary">
                اختر التاريخ والوقت المناسبين لك لتنفيذ الخدمة
              </p>
            </div>
            
            {/* Step 3 */}
            <div className="card text-center">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">استمتع بالخدمة</h3>
              <p className="text-text-secondary">
                سيصل إليك الفني المختص في الموعد المحدد لتنفيذ الخدمة باحترافية
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">آراء عملائنا</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              استمع إلى تجارب عملائنا السابقين مع خدماتنا المتميزة
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Testimonial 1 */}
            <div className="card">
              <div className="flex text-warning mb-3">
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
              </div>
              <p className="text-text-secondary mb-4">
                "خدمة ممتازة وسريعة، وصل الفني في الموعد المحدد وأنجز العمل باحترافية عالية. سأستعين بخدماتكم مرة أخرى بالتأكيد."
              </p>
              <div className="flex items-center">
                <img
                  src="https://images.pexels.com/photos/5412783/pexels-photo-5412783.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="صورة العميل"
                  className="w-12 h-12 rounded-full object-cover ml-3"
                />
                <div>
                  <h4 className="font-bold">أحمد محمد</h4>
                  <p className="text-text-secondary text-sm">الرباط</p>
                </div>
              </div>
            </div>
            
            {/* Testimonial 2 */}
            <div className="card">
              <div className="flex text-warning mb-3">
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
              </div>
              <p className="text-text-secondary mb-4">
                "منصة رائعة سهلت علي العثور على فني متخصص لإصلاح مشكلة الكهرباء في منزلي. الخدمة كانت سريعة والسعر مناسب جداً."
              </p>
              <div className="flex items-center">
                <img
                  src="https://images.pexels.com/photos/5876695/pexels-photo-5876695.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="صورة العميل"
                  className="w-12 h-12 rounded-full object-cover ml-3"
                />
                <div>
                  <h4 className="font-bold">سارة أحمد</h4>
                  <p className="text-text-secondary text-sm">الدار البيضاء</p>
                </div>
              </div>
            </div>
            
            {/* Testimonial 3 */}
            <div className="card">
              <div className="flex text-warning mb-3">
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star size={20} />
              </div>
              <p className="text-text-secondary mb-4">
                "تجربة مميزة مع فني السباكة، قام بإصلاح المشكلة بسرعة وإتقان. سأنصح أصدقائي بالتأكيد باستخدام منصتكم."
              </p>
              <div className="flex items-center">
                <img
                  src="https://images.pexels.com/photos/6000065/pexels-photo-6000065.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="صورة العميل"
                  className="w-12 h-12 rounded-full object-cover ml-3"
                />
                <div>
                  <h4 className="font-bold">محمد علي</h4>
                  <p className="text-text-secondary text-sm">طنجة</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Companies */}
      <section className="py-10 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-xl font-medium text-text-secondary">شركاؤنا الموثوقون</h2>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
                <div className="h-12 w-24 bg-gray-300 rounded flex items-center justify-center">
                  <span className="text-gray-500 font-medium">شركة {index + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;