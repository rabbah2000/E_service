import React from 'react';
import { User, Phone, Mail, MapPin, Edit, Key, Shield, Bell, LogOut } from 'lucide-react';
import { userProfile } from '../data/services';

const ProfilePage = () => {
  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-3xl font-bold mb-6">الملف الشخصي</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Information */}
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
                  <span className="font-medium">{userProfile.name}</span>
                </div>
              </div>
              
              <div className="flex flex-col space-y-1">
                <label className="text-text-secondary text-sm">رقم الهاتف</label>
                <div className="flex items-center">
                  <Phone size={18} className="ml-2 text-primary" />
                  <span className="font-medium">{userProfile.phone}</span>
                </div>
              </div>
              
              <div className="flex flex-col space-y-1">
                <label className="text-text-secondary text-sm">البريد الإلكتروني</label>
                <div className="flex items-center">
                  <Mail size={18} className="ml-2 text-primary" />
                  <span className="font-medium">{userProfile.email}</span>
                </div>
              </div>
              
              <div className="flex flex-col space-y-1">
                <label className="text-text-secondary text-sm">العنوان</label>
                <div className="flex items-center">
                  <MapPin size={18} className="ml-2 text-primary" />
                  <span className="font-medium">{userProfile.address}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Address Information */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">عناويني</h2>
              <button className="flex items-center text-primary hover:underline">
                <Edit size={16} className="ml-1" />
                إضافة عنوان
              </button>
            </div>
            
            <div className="card border border-gray-200">
              <div className="flex justify-between">
                <div>
                  <div className="font-bold mb-1">المنزل</div>
                  <div className="text-text-secondary text-sm">{userProfile.address}</div>
                </div>
                <div className="flex space-x-2 space-x-reverse">
                  <button className="p-2 text-primary hover:bg-primary/10 rounded">
                    <Edit size={16} />
                  </button>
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
            <h2 className="text-xl font-bold mb-1">{userProfile.name}</h2>
            <p className="text-text-secondary mb-4">{userProfile.email}</p>
            
            <div className="flex justify-center space-x-2 space-x-reverse">
              <div className="text-center">
                <div className="font-bold text-primary text-lg">3</div>
                <div className="text-text-secondary text-sm">الحجوزات</div>
              </div>
              <div className="text-center px-4 border-r border-l border-gray-200">
                <div className="font-bold text-primary text-lg">1</div>
                <div className="text-text-secondary text-sm">مكتملة</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-primary text-lg">2</div>
                <div className="text-text-secondary text-sm">قيد التنفيذ</div>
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
                  <span>الإشعارات</span>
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