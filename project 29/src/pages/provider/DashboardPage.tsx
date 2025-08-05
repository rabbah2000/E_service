import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TrendingUp,
  Users,
  Star,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  X
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { useAuth } from '../../contexts/AuthContext';
import { createService, Service } from '../../lib/supabase';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: ''
  });

  useEffect(() => {
    if (!loading && !user) {
      navigate('/provider/login');
    }
  }, [user, loading, navigate]);

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!user?.id) {
        setError('يجب تسجيل الدخول لإضافة خدمة');
        return;
      }

      const serviceData = {
        name: formData.name,
        description: formData.description,
        price: Number(formData.price),
        category_id: formData.category,
        provider_id: user.id
      };

      await createService(serviceData);
      setIsModalOpen(false);
      setFormData({
        name: '',
        description: '',
        price: '',
        category: '',
        image: ''
      });
      navigate('/provider/services');
    } catch (err) {
      console.error('Error creating service:', err);
      setError('حدث خطأ أثناء حفظ الخدمة');
    }
  };

  // Dummy data for demonstration
  const stats = [
    {
      title: 'إجمالي الطلبات',
      value: '156',
      change: '+12.5%',
      isPositive: true,
      icon: <Calendar className="text-primary" size={24} />
    },
    {
      title: 'الأرباح المقدرة',
      value: '15,680 درهم',
      change: '+8.2%',
      isPositive: true,
      icon: <TrendingUp className="text-success" size={24} />
    },
    {
      title: 'العملاء النشطين',
      value: '48',
      change: '-2.4%',
      isPositive: false,
      icon: <Users className="text-secondary" size={24} />
    },
    {
      title: 'متوسط التقييم',
      value: '4.8',
      change: '+0.3',
      isPositive: true,
      icon: <Star className="text-warning" size={24} />
    }
  ];

  const recentBookings = [
    {
      id: 1,
      customerName: 'محمد أحمد',
      service: 'تصليح تسرب المياه',
      date: '2025/06/20',
      status: 'pending',
      amount: '250 درهم'
    },
    {
      id: 2,
      customerName: 'سارة علي',
      service: 'صيانة كهربائية',
      date: '2025/06/19',
      status: 'completed',
      amount: '350 درهم'
    },
    {
      id: 3,
      customerName: 'أحمد محمود',
      service: 'تنظيف المنزل',
      date: '2025/06/18',
      status: 'in-progress',
      amount: '450 درهم'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">لوحة التحكم</h1>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={18} className="mr-2" />
          إضافة خدمة جديدة
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-gray-50 rounded-lg">
                {stat.icon}
              </div>
              <div className={`flex items-center ${
                stat.isPositive ? 'text-green-600' : 'text-red-600'
              }`}>
                <span className="text-sm">{stat.change}</span>
                {stat.isPositive ? (
                  <ArrowUpRight size={16} />
                ) : (
                  <ArrowDownRight size={16} />
                )}
              </div>
            </div>
            <h3 className="text-gray-600 mb-1">{stat.title}</h3>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold mb-6">آخر الحجوزات</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-right py-3 px-4 text-gray-600 font-medium">العميل</th>
                <th className="text-right py-3 px-4 text-gray-600 font-medium">الخدمة</th>
                <th className="text-right py-3 px-4 text-gray-600 font-medium">التاريخ</th>
                <th className="text-right py-3 px-4 text-gray-600 font-medium">المبلغ</th>
                <th className="text-right py-3 px-4 text-gray-600 font-medium">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((booking) => (
                <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">{booking.customerName}</td>
                  <td className="py-3 px-4">{booking.service}</td>
                  <td className="py-3 px-4">{booking.date}</td>
                  <td className="py-3 px-4">{booking.amount}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                      booking.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : booking.status === 'in-progress'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {booking.status === 'completed' && 'مكتمل'}
                      {booking.status === 'in-progress' && 'قيد التنفيذ'}
                      {booking.status === 'pending' && 'بانتظار التأكيد'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Service Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">إضافة خدمة جديدة</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-error/10 text-error rounded-md text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  اسم الخدمة
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  الوصف
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  rows={3}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  السعر (درهم)
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  الفئة
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">اختر الفئة</option>
                  <option value="plumbing">السباكة</option>
                  <option value="electricity">الكهرباء</option>
                  <option value="it">المعلوماتية</option>
                  <option value="cleaning">التنظيف</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  رابط الصورة
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn bg-gray-500 hover:bg-gray-600 text-sm"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="btn bg-primary hover:bg-primary/90 text-sm"
                >
                  إضافة الخدمة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;