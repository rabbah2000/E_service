import React from 'react';
import { User, Phone, Mail, MapPin, Edit, Key, Shield, Bell, LogOut } from 'lucide-react';

const ProfilePage = () => {
  // Mock provider data
  const providerData = {
    name: 'أحمد محمد',
    email: 'ahmed@example.com',
    phone: '+212 612345678',
    address: 'شارع الحسن الثاني، الرباط، المغرب',
    specialization: 'كهربائي محترف',
    serviceAreas: ['الرباط', 'سلا', 'تمارة'],
    joinDate: '2023',
    completedJobs: 156,
    rating: 4.8
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">الملف الشخصي</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Profile Information */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">المعلومات الشخصية</h2>
              <button className="flex items-center text-primary hover:underline">
                <Edit size={16} className="ml-1" />
                تعديل
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col space-y-1">
                <label className="text-text-secondary text-sm">الاسم الكامل</label>
                <div className="flex items-center">
                  <User size={18} className="ml-2 text-primary" />
                  <span className="font-medium">{providerData.name}</span>
                </div>
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-text-secondary text-sm">رقم الهاتف</label>
                <div className="flex items-center">
                  <Phone size={18} className="ml-2 text-primary" />
                  <span className="font-medium">{providerData.phone}</span>
                </div>
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-text-secondary text-sm">البريد الإلكتروني</label>
                <div className="flex items-center">
                  <Mail size={18} className="ml-2 text-primary" />
                  <span className="font-medium">{providerData.email}</span>
                </div>
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-text-secondary text-sm">العنوان</label>
                <div className="flex items-center">
                  <MapPin size={18} className="ml-2 text-primary" />
                  <span className="font-medium">{providerData.address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Service Information */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">معلومات الخدمة</h2>
              <button className="flex items-center text-primary hover:underline">
                <Edit size={16} className="ml-1" />
                تعديل
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-text-secondary text-sm mb-2">التخصص</label>
                <p className="font-medium">{providerData.specialization}</p>
              </div>

              <div>
                <label className="block text-text-secondary text-sm mb-2">مناطق الخدمة</label>
                <div className="flex flex-wrap gap-2">
                  {providerData.serviceAreas.map((area) => (
                    <span key={area} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="md:col-span-1">
          {/* Profile Summary */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6 text-center">
            <div className="w-24 h-24 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
              <User size={40} />
            </div>
            <h2 className="text-xl font-bold mb-1">{providerData.name}</h2>
            <p className="text-text-secondary mb-4">{providerData.specialization}</p>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <div className="font-bold text-primary text-lg">{providerData.completedJobs}</div>
                <div className="text-text-secondary text-sm">خدمة منجزة</div>
              </div>
              <div>
                <div className="font-bold text-primary text-lg">{providerData.rating}</div>
                <div className="text-text-secondary text-sm">التقييم</div>
              </div>
              <div>
                <div className="font-bold text-primary text-lg">{providerData.joinDate}</div>
                <div className="text-text-secondary text-sm">عضو منذ</div>
              </div>
            </div>
          </div>

          {/* Account Settings */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">إعدادات الحساب</h2>

            <ul className="space-y-3">
              <li>
                <a href="#" className="flex items-center p-2 hover:bg-gray-50 rounded-md transition-colors">
                  <Key size={18} className="ml-3 text-text-secondary" />
                  <span>تغيير كلمة المرور</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center p-2 hover:bg-gray-50 rounded-md transition-colors">
                  <Shield size={18} className="ml-3 text-text-secondary" />
                  <span>الخصوصية والأمان</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center p-2 hover:bg-gray-50 rounded-md transition-colors">
                  <Bell size={18} className="ml-3 text-text-secondary" />
                  <span>إعدادات الإشعارات</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center p-2 hover:bg-gray-50 rounded-md transition-colors text-error">
                  <LogOut size={18} className="ml-3" />
                  <span>تسجيل الخروج</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;