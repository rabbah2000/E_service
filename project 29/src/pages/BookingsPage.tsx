import React, { useState, useEffect } from 'react';
import { Calendar, Clock, CheckCircle, AlertCircle, XCircle, Info } from 'lucide-react';
import { getBookings, Booking } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

const BookingsPage = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  // Filter bookings based on active tab
  const handleFilter = (status: string) => {
    setActiveTab(status);
    if (status === 'all') {
      setFilteredBookings(bookings);
    } else {
      setFilteredBookings(bookings.filter(booking => booking.status === status));
    }
  };

  // Get status details
  const getStatusDetails = (status: string) => {
    switch(status) {
      case 'pending':
        return {
          label: 'بانتظار التأكيد',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          icon: <AlertCircle size={18} />
        };
      case 'confirmed':
        return {
          label: 'مؤكد',
          color: 'text-secondary',
          bgColor: 'bg-secondary/10',
          icon: <Info size={18} />
        };
      case 'in-progress':
        return {
          label: 'قيد التنفيذ',
          color: 'text-primary',
          bgColor: 'bg-primary/10',
          icon: <Clock size={18} />
        };
      case 'completed':
        return {
          label: 'مكتمل',
          color: 'text-success',
          bgColor: 'bg-success/10',
          icon: <CheckCircle size={18} />
        };
      case 'cancelled':
        return {
          label: 'ملغي',
          color: 'text-error',
          bgColor: 'bg-error/10',
          icon: <XCircle size={18} />
        };
      default:
        return {
          label: 'غير معروف',
          color: 'text-text-secondary',
          bgColor: 'bg-gray-100',
          icon: <Info size={18} />
        };
    }
  };
  
  // Format date and time
  const formatDateTime = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  useEffect(() => {
    const fetchBookings = async () => {
      setIsLoading(true);
      setError(null);
      try {
        console.log('Attempting to fetch bookings...');
        console.log('Current user for fetching bookings:', user);

        if (!user) {
          console.log('No user logged in, cannot fetch bookings.');
          setIsLoading(false);
          return;
        }

        // Determine role - assuming provider for now based on context, adjust if needed
        const userRole = user.profile?.user_type || 'client';
        console.log('Fetching bookings for user ID:', user.id, 'with role:', userRole);

        const bookingsData = await getBookings(user.id, userRole);
        console.log('Bookings data fetched:', bookingsData);
        setBookings(bookingsData);
        setFilteredBookings(bookingsData);
      } catch (err) {
        console.error('Error fetching bookings:', err);
        setError('حدث خطأ أثناء تحميل الحجوزات');
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookings();
  }, [user]); // Rerun when user changes

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-3xl font-bold mb-6">حجوزاتي</h1>
      
      {/* Tabs */}
      <div className="flex overflow-x-auto mb-6 border-b border-gray-200">
        <button
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'all' 
              ? 'border-primary text-primary' 
              : 'border-transparent text-text-secondary hover:text-primary'
          }`}
          onClick={() => handleFilter('all')}
        >
          جميع الحجوزات
        </button>
        <button
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'pending' 
              ? 'border-primary text-primary' 
              : 'border-transparent text-text-secondary hover:text-primary'
          }`}
          onClick={() => handleFilter('pending')}
        >
          بانتظار التأكيد
        </button>
        <button
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'confirmed' 
              ? 'border-primary text-primary' 
              : 'border-transparent text-text-secondary hover:text-primary'
          }`}
          onClick={() => handleFilter('confirmed')}
        >
          مؤكد
        </button>
        <button
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'in-progress' 
              ? 'border-primary text-primary' 
              : 'border-transparent text-text-secondary hover:text-primary'
          }`}
          onClick={() => handleFilter('in-progress')}
        >
          قيد التنفيذ
        </button>
        <button
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'completed' 
              ? 'border-primary text-primary' 
              : 'border-transparent text-text-secondary hover:text-primary'
          }`}
          onClick={() => handleFilter('completed')}
        >
          مكتمل
        </button>
      </div>
      
      {/* Bookings List */}
      {filteredBookings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredBookings.map((booking) => {
            const statusDetails = getStatusDetails(booking.status);
            
            return (
              <div key={booking.id} className="card animate-slide-up">
                <div className="flex justify-between mb-3">
                  <h3 className="text-xl font-bold">{booking.services?.name}</h3>
                  <div className={`flex items-center px-3 py-1 rounded-full ${statusDetails.bgColor} ${statusDetails.color}`}>
                    {statusDetails.icon}
                    <span className="mr-1 text-sm font-medium">{statusDetails.label}</span>
                  </div>
                </div>
                
                <div className="flex flex-col space-y-3 mb-4">
                  <div className="flex items-center text-text-secondary">
                    <span className="font-medium ml-2">مزود الخدمة:</span>
                    {booking.services?.provider?.full_name}
                  </div>
                </div>
                
                <div className="flex justify-between">
                  {booking.status === 'pending' && (
                    <button className="btn bg-error hover:bg-error/90 text-sm">
                      إلغاء الحجز
                    </button>
                  )}
                  
                  {booking.status === 'confirmed' && (
                    <button className="btn bg-secondary hover:bg-secondary/90 text-sm">
                      تعديل الموعد
                    </button>
                  )}
                  
                  {booking.status === 'in-progress' && (
                    <button className="btn bg-primary hover:bg-primary/90 text-sm">
                      متابعة الحالة
                    </button>
                  )}
                  
                  {booking.status === 'completed' && (
                    <button className="btn bg-success hover:bg-success/90 text-sm">
                      تقييم الخدمة
                    </button>
                  )}
                  
                  <button className="btn bg-gray-500 hover:bg-gray-600 text-sm">
                    تفاصيل الحجز
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar size={32} className="text-text-secondary" />
          </div>
          <h2 className="text-xl font-bold mb-2">لا توجد حجوزات</h2>
          <p className="text-text-secondary mb-6">
            {activeTab === 'all' 
              ? 'ليس لديك أي حجوزات حتى الآن' 
              : `ليس لديك حجوزات ${getStatusDetails(activeTab).label}`}
          </p>
          <button
            onClick={() => window.location.href = '/services'}
            className="btn btn-primary"
          >
            استكشف الخدمات
          </button>
        </div>
      )}
    </div>
  );
};

export default BookingsPage;