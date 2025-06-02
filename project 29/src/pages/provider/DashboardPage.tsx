import React from 'react';
import {
  TrendingUp,
  Users,
  Star,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Plus
} from 'lucide-react';

const DashboardPage = () => {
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
      icon: <TrendingUp className="text-success\" size={24} />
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
      icon: <Star className="text-warning\" size={24} />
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
    <div className="animate-fade-in">
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">لوحة التحكم</h1>
        <button className="btn btn-primary flex items-center">
          <Plus size={18} className="ml-2" />
          إضافة خدمة جديدة
        </button>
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
                stat.isPositive ? 'text-success' : 'text-error'
              }`}>
                <span className="text-sm">{stat.change}</span>
                {stat.isPositive ? (
                  <ArrowUpRight size={16} />
                ) : (
                  <ArrowDownRight size={16} />
                )}
              </div>
            </div>
            <h3 className="text-text-secondary mb-1">{stat.title}</h3>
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
                <th className="text-right py-3 px-4 text-text-secondary font-medium">العميل</th>
                <th className="text-right py-3 px-4 text-text-secondary font-medium">الخدمة</th>
                <th className="text-right py-3 px-4 text-text-secondary font-medium">التاريخ</th>
                <th className="text-right py-3 px-4 text-text-secondary font-medium">المبلغ</th>
                <th className="text-right py-3 px-4 text-text-secondary font-medium">الحالة</th>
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
                        ? 'bg-success/10 text-success'
                        : booking.status === 'in-progress'
                        ? 'bg-primary/10 text-primary'
                        : 'bg-warning/10 text-warning'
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
    </div>
  );
};

export default DashboardPage;