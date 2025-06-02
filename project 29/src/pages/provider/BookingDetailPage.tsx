import React from 'react';
import { ArrowRight, User, Phone, MapPin, Calendar, Clock, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { bookings } from '../../data/services';

const BookingDetailPage = () => {
  const navigate = useNavigate();
  // Mock: Use first booking as example
  const booking = bookings[0];

  return (
    <div className="p-6">
      <button
        onClick={() => navigate('/provider/bookings')}
        className="flex items-center text-primary hover:underline mb-6"
      >
        <ArrowRight size={16} className="ml-1" />
        العودة إلى الحجوزات
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="md:col-span-2">
          <div className="card mb-6">
            <h2 className="text-xl font-bold mb-4">تفاصيل الحجز</h2>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center ml-3">
                  <Calendar size={18} />
                </div>
                <div>
                  <div className="font-medium">موعد الخدمة</div>
                  <div className="text-text-secondary">
                    {new Date(booking.date).toLocaleDateString('ar-MA')}
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center ml-3">
                  <Clock size={18} />
                </div>
                <div>
                  <div className="font-medium">الوقت</div>
                  <div className="text-text-secondary">
                    {new Date(booking.date).toLocaleTimeString('ar-MA')}
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center ml-3">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="font-medium">العنوان</div>
                  <div className="text-text-secondary">
                    شارع الحسن الثاني، الرباط، المغرب
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chat History */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">المحادثة</h2>
              <span className="text-text-secondary text-sm">3 رسائل</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center ml-3">
                  <User size={18} />
                </div>
                <div className="flex-1">
                  <div className="bg-gray-100 rounded-lg p-3">
                    <div className="font-medium mb-1">العميل</div>
                    <p className="text-text-secondary">
                      مرحباً، هل يمكنك تأكيد موعد الخدمة؟
                    </p>
                  </div>
                  <div className="text-text-secondary text-sm mt-1">
                    10:30 صباحاً
                  </div>
                </div>
              </div>

              <div className="flex items-start flex-row-reverse">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                  <User size={18} className="text-primary" />
                </div>
                <div className="flex-1">
                  <div className="bg-primary/10 rounded-lg p-3">
                    <div className="font-medium mb-1">أنت</div>
                    <p className="text-text-secondary">
                      نعم، سأكون متواجداً في الموعد المحدد
                    </p>
                  </div>
                  <div className="text-text-secondary text-sm mt-1 text-left">
                    10:35 صباحاً
                  </div>
                </div>
              </div>
            </div>

            {/* Message Input */}
            <div className="mt-4 flex">
              <input
                type="text"
                placeholder="اكتب رسالتك..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <button className="btn btn-primary rounded-l-lg rounded-r-none">
                <MessageSquare size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="md:col-span-1">
          {/* Customer Info */}
          <div className="card mb-6">
            <h2 className="text-xl font-bold mb-4">معلومات العميل</h2>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <User size={18} className="text-primary ml-2" />
                <span>محمد أحمد</span>
              </div>
              <div className="flex items-center">
                <Phone size={18} className="text-primary ml-2" />
                <span>+212 6XX-XXXXXX</span>
              </div>
              <div className="flex items-center">
                <MapPin size={18} className="text-primary ml-2" />
                <span>الرباط، المغرب</span>
              </div>
            </div>
          </div>

          {/* Booking Status */}
          <div className="card">
            <h2 className="text-xl font-bold mb-4">حالة الحجز</h2>
            
            <select className="w-full p-2 border border-gray-300 rounded-md mb-4">
              <option value="pending">بانتظار التأكيد</option>
              <option value="confirmed">مؤكد</option>
              <option value="in-progress">قيد التنفيذ</option>
              <option value="completed">مكتمل</option>
              <option value="cancelled">ملغي</option>
            </select>

            <button className="btn btn-primary w-full">
              حفظ التغييرات
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetailPage;