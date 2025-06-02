import React, { useState } from 'react';
import { Eye, Calendar, User, MapPin } from 'lucide-react';
import { bookings } from '../../data/services';

const IncomingBookingsPage = () => {
  const [activeTab, setActiveTab] = useState('all');

  // Get status details
  const getStatusDetails = (status: string) => {
    switch(status) {
      case 'pending':
        return { label: 'بانتظار التأكيد', color: 'text-warning bg-warning/10' };
      case 'confirmed':
        return { label: 'مؤكد', color: 'text-secondary bg-secondary/10' };
      case 'in-progress':
        return { label: 'قيد التنفيذ', color: 'text-primary bg-primary/10' };
      case 'completed':
        return { label: 'مكتمل', color: 'text-success bg-success/10' };
      default:
        return { label: 'غير معروف', color: 'text-gray-500 bg-gray-100' };
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">الحجوزات الواردة</h1>

      {/* Tabs */}
      <div className="flex overflow-x-auto mb-6 border-b border-gray-200">
        {['all', 'pending', 'confirmed', 'in-progress', 'completed'].map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
              activeTab === tab 
                ? 'border-primary text-primary' 
                : 'border-transparent text-text-secondary hover:text-primary'
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'all' ? 'الكل' : getStatusDetails(tab).label}
          </button>
        ))}
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-3 text-right text-sm font-medium text-text-secondary">العميل</th>
              <th className="px-6 py-3 text-right text-sm font-medium text-text-secondary">الخدمة</th>
              <th className="px-6 py-3 text-right text-sm font-medium text-text-secondary">التاريخ</th>
              <th className="px-6 py-3 text-right text-sm font-medium text-text-secondary">الحالة</th>
              <th className="px-6 py-3 text-right text-sm font-medium text-text-secondary">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {bookings.map((booking) => {
              const statusDetails = getStatusDetails(booking.status);
              
              return (
                <tr key={booking.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <User size={20} className="text-gray-400 ml-2" />
                      <span>{booking.serviceName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">{booking.serviceName}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <Calendar size={16} className="text-gray-400 ml-2" />
                      <span>{new Date(booking.date).toLocaleDateString('ar-MA')}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${statusDetails.color}`}>
                      {statusDetails.label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="btn bg-secondary hover:bg-secondary/90 text-sm flex items-center">
                      <Eye size={16} className="ml-2" />
                      عرض التفاصيل
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IncomingBookingsPage;