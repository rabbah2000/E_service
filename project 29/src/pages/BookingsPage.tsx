import React, { useState, useEffect } from 'react';
import { Calendar, Clock, CheckCircle, AlertCircle, XCircle, Info, X } from 'lucide-react';
import { getBookings, updateBookingDate, updateBookingStatus, Booking } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { useLocation } from 'react-router-dom';

const BookingsPage = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const { user } = useAuth();
  const location = useLocation();
  
  // Load bookings
  useEffect(() => {
    const loadBookings = async () => {
      try {
        setIsLoading(true);
        const data = await getBookings(user?.id || '', 'client');
        setBookings(data);
      } catch (err) {
        setError('حدث خطأ أثناء تحميل الحجوزات');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    if (user?.id) {
      loadBookings();
    }
  }, [user?.id]);
  
  // Show success message after booking creation
  useEffect(() => {
    if (location.state?.message) {
      setSuccessMessage(location.state.message);
      // Clear message after 5 seconds
      const timer = setTimeout(() => {
        setSuccessMessage(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [location.state]);
  
  // Filter bookings based on active tab
  const filteredBookings = activeTab === 'all' 
    ? bookings 
    : bookings.filter(booking => booking.status === activeTab);
  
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
  
  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('ar-MA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  // Handle edit appointment
  const handleEditAppointment = (booking: Booking) => {
    setSelectedBooking(booking);
    const date = new Date(booking.booking_date);
    setNewDate(date.toISOString().split('T')[0]);
    setNewTime(date.toTimeString().slice(0, 5));
    setIsEditModalOpen(true);
  };

  // Handle save appointment changes
  const handleSaveAppointment = async () => {
    if (selectedBooking && newDate && newTime) {
      try {
        const newDateTime = new Date(`${newDate}T${newTime}`);
        await updateBookingDate(selectedBooking.id, newDateTime.toISOString());
        
        // Update local state
        setBookings(bookings.map(booking => 
          booking.id === selectedBooking.id 
            ? { ...booking, booking_date: newDateTime.toISOString() }
            : booking
        ));
        
        setIsEditModalOpen(false);
      } catch (err) {
        setError('حدث خطأ أثناء تحديث موعد الحجز');
        console.error(err);
      }
    }
  };

  // Handle cancel booking
  const handleCancelBooking = async (bookingId: number) => {
    try {
      await updateBookingStatus(bookingId, 'cancelled');
      
      // Update local state
      setBookings(bookings.map(booking => 
        booking.id === bookingId 
          ? { ...booking, status: 'cancelled' }
          : booking
      ));
    } catch (err) {
      setError('حدث خطأ أثناء إلغاء الحجز');
      console.error(err);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-error/10 text-error p-4 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-3xl font-bold mb-6">حجوزاتي</h1>
      
      {successMessage && (
        <div className="mb-4 p-3 bg-success/10 text-success rounded-md text-sm">
          {successMessage}
        </div>
      )}
      
      {/* Tabs */}
      <div className="flex overflow-x-auto mb-6 border-b border-gray-200">
        <button
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'all' 
              ? 'border-primary text-primary' 
              : 'border-transparent text-text-secondary hover:text-primary'
          }`}
          onClick={() => setActiveTab('all')}
        >
          جميع الحجوزات
        </button>
        <button
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'pending' 
              ? 'border-primary text-primary' 
              : 'border-transparent text-text-secondary hover:text-primary'
          }`}
          onClick={() => setActiveTab('pending')}
        >
          بانتظار التأكيد
        </button>
        <button
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'confirmed' 
              ? 'border-primary text-primary' 
              : 'border-transparent text-text-secondary hover:text-primary'
          }`}
          onClick={() => setActiveTab('confirmed')}
        >
          مؤكد
        </button>
        <button
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'in-progress' 
              ? 'border-primary text-primary' 
              : 'border-transparent text-text-secondary hover:text-primary'
          }`}
          onClick={() => setActiveTab('in-progress')}
        >
          قيد التنفيذ
        </button>
        <button
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'completed' 
              ? 'border-primary text-primary' 
              : 'border-transparent text-text-secondary hover:text-primary'
          }`}
          onClick={() => setActiveTab('completed')}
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
                  
                  <div className="flex items-center text-text-secondary">
                    <Calendar size={18} className="ml-2" />
                    <span>{formatDate(booking.booking_date)}</span>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  {booking.status === 'pending' && (
                    <button 
                      className="btn bg-error hover:bg-error/90 text-sm"
                      onClick={() => handleCancelBooking(booking.id)}
                    >
                      إلغاء الحجز
                    </button>
                  )}
                  
                  {booking.status === 'confirmed' && (
                    <button 
                      className="btn bg-secondary hover:bg-secondary/90 text-sm"
                      onClick={() => handleEditAppointment(booking)}
                    >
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

      {/* Edit Appointment Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">تعديل موعد الحجز</h2>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  التاريخ
                </label>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  الوقت
                </label>
                <input
                  type="time"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="btn bg-gray-500 hover:bg-gray-600 text-sm"
                >
                  إلغاء
                </button>
                <button
                  onClick={handleSaveAppointment}
                  className="btn bg-primary hover:bg-primary/90 text-sm"
                >
                  حفظ التغييرات
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingsPage;