import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, Calendar, Check, AlertCircle, User, Star, MapPin } from 'lucide-react';
import { services } from '../data/services';
import { useAuth } from '../contexts/AuthContext';
import { createBooking } from '../lib/supabase';

const ServiceDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [service, setService] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  
  useEffect(() => {
    if (id) {
      const foundService = services.find(s => s.id === Number(id));
      if (foundService) {
        setService(foundService);
        setTotalPrice(foundService.price);
      }
      setLoading(false);
    }
  }, [id]);
  
  const handleOptionToggle = (optionId: string, price: number) => {
    setSelectedOptions(prev => {
      if (prev.includes(optionId)) {
        // Remove option
        const newOptions = prev.filter(id => id !== optionId);
        setTotalPrice(totalPrice - price);
        return newOptions;
      } else {
        // Add option
        setTotalPrice(totalPrice + price);
        return [...prev, optionId];
      }
    });
  };
  
  const handleBookNow = async () => {
    if (!user) {
      navigate('/login', { state: { from: `/services/${id}` } });
      return;
    }

    if (!selectedDate || !selectedTime) {
      setError('الرجاء اختيار التاريخ والوقت');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const bookingDate = new Date(`${selectedDate}T${selectedTime}`);
      await createBooking(
        Number(id),
        user.id,
        service.provider.id,
        bookingDate.toISOString()
      );
      
      navigate('/bookings', { 
        state: { message: 'تم إنشاء الحجز بنجاح. بانتظار تأكيد مزود الخدمة.' }
      });
    } catch (err) {
      console.error('Booking error:', err);
      setError('حدث خطأ أثناء إنشاء الحجز. يرجى المحاولة مرة أخرى');
    } finally {
      setIsLoading(false);
    }
  };
  
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  if (!service) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">الخدمة غير موجودة</h2>
        <p className="text-text-secondary mb-6">
          عذراً، لم يتم العثور على الخدمة المطلوبة.
        </p>
        <button
          onClick={() => navigate('/services')}
          className="btn btn-primary"
        >
          العودة إلى الخدمات
        </button>
      </div>
    );
  }
  
  return (
    <div className="animate-fade-in">
      {/* Banner Image */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={service.banner}
          alt={service.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center">
          <div className="container mx-auto px-4">
            <button
              onClick={() => navigate('/services')}
              className="flex items-center text-white mb-4 hover:underline"
            >
              <ArrowRight size={16} className="ml-1" />
              العودة إلى الخدمات
            </button>
            <h1 className="text-3xl md:text-4xl font-bold text-white">{service.name}</h1>
          </div>
        </div>
      </div>
      
      {/* Service Details */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Main Content */}
          <div className="md:w-2/3">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-2xl font-bold mb-4">وصف الخدمة</h2>
              <p className="text-text-secondary mb-6">{service.fullDescription}</p>
              
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center bg-primary/10 text-primary rounded-full px-4 py-2">
                  <Clock size={18} className="ml-2" />
                  <span className="text-sm font-medium">خدمة سريعة</span>
                </div>
                <div className="flex items-center bg-secondary/10 text-secondary rounded-full px-4 py-2">
                  <Calendar size={18} className="ml-2" />
                  <span className="text-sm font-medium">متاح في نفس اليوم</span>
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-3">مميزات الخدمة</h3>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <Check className="ml-2 mt-1 text-success" size={18} />
                  <span>فنيون مدربون ومعتمدون</span>
                </li>
                <li className="flex items-start">
                  <Check className="ml-2 mt-1 text-success" size={18} />
                  <span>ضمان على الخدمة لمدة شهر</span>
                </li>
                <li className="flex items-start">
                  <Check className="ml-2 mt-1 text-success" size={18} />
                  <span>استخدام قطع غيار أصلية</span>
                </li>
                <li className="flex items-start">
                  <Check className="ml-2 mt-1 text-success" size={18} />
                  <span>التزام بالمواعيد</span>
                </li>
              </ul>
              
              <h3 className="text-xl font-bold mb-3">ملاحظات هامة</h3>
              <div className="bg-warning/10 border-r-4 border-warning rounded-sm p-4 mb-6">
                <div className="flex items-start">
                  <AlertCircle className="ml-2 mt-1 text-warning" size={18} />
                  <div>
                    <p className="font-medium">يرجى الانتباه إلى ما يلي:</p>
                    <ul className="text-text-secondary mr-6 mt-2 list-disc">
                      <li>التأكد من توفر شخص بالغ في المنزل وقت تقديم الخدمة</li>
                      <li>تحديد المشكلة بدقة عند الحجز للحصول على تقدير دقيق للتكلفة</li>
                      <li>الأسعار النهائية قد تختلف بناءً على تشخيص الفني للحالة</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="md:w-1/3">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-4">ملخص الخدمة</h2>
              
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-text-secondary">السعر الأساسي</span>
                <span className="font-bold">{service.price} درهم</span>
              </div>
              
              {service.options && service.options.length > 0 && (
                <>
                  <h3 className="font-bold mt-4 mb-3">خيارات إضافية</h3>
                  {service.options.map((option: any) => (
                    <div key={option.id} className="mb-3">
                      <label className="flex items-center justify-between cursor-pointer">
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            className="ml-3 h-5 w-5 text-primary rounded focus:ring-primary"
                            checked={selectedOptions.includes(option.id)}
                            onChange={() => handleOptionToggle(option.id, option.price)}
                          />
                          <span>{option.name}</span>
                        </div>
                        <span className="text-text-secondary">+{option.price} درهم</span>
                      </label>
                    </div>
                  ))}
                </>
              )}
              
              <div className="flex justify-between items-center mt-4 py-3 border-t border-gray-200">
                <span className="font-bold">المجموع</span>
                <span className="text-xl font-bold text-primary">{totalPrice} درهم</span>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <h2 className="text-xl font-bold mb-4">اختر موعد الحجز</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      التاريخ
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-md"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      الوقت
                    </label>
                    <input
                      type="time"
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-md"
                    />
                  </div>
                </div>
              </div>

              {error && (
                <div className="mb-4 p-3 bg-error/10 text-error rounded-md text-sm">
                  {error}
                </div>
              )}

              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-2xl font-bold">{service.price} درهم</span>
                  <span className="text-text-secondary mr-2">/ ساعة</span>
                </div>
              </div>
              
              <button
                onClick={handleBookNow}
                className="w-full btn btn-primary mt-4"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span className="mr-2">جاري إنشاء الحجز...</span>
                  </div>
                ) : (
                  'احجز الآن'
                )}
              </button>
              
              <p className="text-xs text-text-secondary mt-3 text-center">
                بالضغط على "احجز الآن"، أنت توافق على شروط الخدمة وسياسة الخصوصية الخاصة بنا
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailPage;