import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Clock, CreditCard, User, AlertTriangle, CheckCircle } from 'lucide-react';
import { services } from '../data/services';

const CheckoutPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  useEffect(() => {
    if (serviceId) {
      const foundService = services.find(s => s.id === Number(serviceId));
      if (foundService) {
        setService(foundService);
      }
      setLoading(false);
    }
  }, [serviceId]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);

      // Redirect to bookings after success
      setTimeout(() => {
        navigate('/bookings');
      }, 3000);
    }, 2000);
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

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-lg">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="text-success" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-success mb-4">تم تأكيد الحجز بنجاح</h2>
          <p className="text-text-secondary mb-6">
            سيتم إرسال تفاصيل الحجز إلى بريدك الإلكتروني
          </p>
          <button
            onClick={() => navigate('/bookings')}
            className="btn btn-primary w-full"
          >
            العودة إلى حجوزاتي
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">إتمام الحجز</h1>

        {/* Service Summary */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">ملخص الحجز</h2>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b">
              <div>
                <h3 className="font-bold">{service.name}</h3>
                <p className="text-text-secondary text-sm">{service.description}</p>
              </div>
              <span className="font-bold text-primary">{service.price} درهم</span>
            </div>

            <div className="flex items-center text-text-secondary">
              <Calendar size={18} className="ml-2" />
              <span>اليوم، {new Date().toLocaleDateString('ar-MA')}</span>
            </div>

            <div className="flex items-center text-text-secondary">
              <Clock size={18} className="ml-2" />
              <span>10:00 صباحاً</span>
            </div>

            <div className="flex justify-between items-center pt-4 border-t">
              <span className="font-bold">المجموع</span>
              <div>
                <span className="text-xl font-bold text-primary">{service.price + 20} درهم</span>
                <p className="text-text-secondary text-sm">شامل رسوم الخدمة (20 درهم)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Form */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">معلومات الدفع</h2>

          <div className="bg-warning/10 border-r-4 border-warning rounded-sm p-4 mb-6">
            <div className="flex items-start">
              <AlertTriangle className="ml-2 mt-1 text-warning" size={18} />
              <p className="text-text-secondary text-sm">
                هذه عملية تجريبية، لا يتم تنفيذ أي عملية دفع حقيقية
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                الاسم على البطاقة
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="cardName"
                  value={formData.cardName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                  required
                />
                <User className="absolute top-1/2 right-3 -translate-y-1/2 text-text-secondary" size={18} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                رقم البطاقة
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  placeholder="0000 0000 0000 0000"
                  className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                  required
                />
                <CreditCard className="absolute top-1/2 right-3 -translate-y-1/2 text-text-secondary" size={18} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  تاريخ الانتهاء
                </label>
                <input
                  type="text"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleInputChange}
                  placeholder="MM/YY"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  رمز CVV
                </label>
                <input
                  type="text"
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleInputChange}
                  placeholder="123"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full btn btn-primary"
              disabled={isProcessing}
            >
              {isProcessing ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white\" xmlns="http://www.w3.org/2000/svg\" fill="none\" viewBox="0 0 24 24">
                    <circle className="opacity-25\" cx="12\" cy="12\" r="10\" stroke="currentColor\" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  جارٍ المعالجة...
                </span>
              ) : (
                'إتمام الدفع'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;