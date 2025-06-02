import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Wrench,
  Calendar,
  User,
  Menu,
  X,
  LogOut,
  Bell
} from 'lucide-react';

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    {
      path: '/provider/dashboard',
      name: 'لوحة التحكم',
      icon: <LayoutDashboard size={20} />
    },
    {
      path: '/provider/services',
      name: 'خدماتي',
      icon: <Wrench size={20} />
    },
    {
      path: '/provider/bookings',
      name: 'الحجوزات',
      icon: <Calendar size={20} />
    },
    {
      path: '/provider/profile',
      name: 'الملف الشخصي',
      icon: <User size={20} />
    }
  ];

  const handleLogout = () => {
    navigate('/provider/login');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 z-40 h-screen w-64 bg-white shadow-lg transform transition-transform duration-300 ${
          isSidebarOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-4 border-b">
            <Link to="/provider/dashboard" className="flex items-center">
              <Wrench className="text-primary h-8 w-8" />
              <span className="font-bold text-xl text-primary mr-2">لوحة التحكم</span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center p-3 rounded-lg transition-colors ${
                      location.pathname === item.path
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:bg-primary/10'
                    }`}
                  >
                    {item.icon}
                    <span className="mr-3">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t">
            <button
              onClick={handleLogout}
              className="flex items-center w-full p-3 rounded-lg text-error hover:bg-error/10 transition-colors"
            >
              <LogOut size={20} />
              <span className="mr-3">تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`md:mr-64 min-h-screen flex flex-col`}>
        {/* Header */}
        <header className="bg-white shadow-sm h-16 flex items-center px-4">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="md:hidden text-text-primary"
          >
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="flex-1 flex justify-end items-center space-x-4 space-x-reverse">
            <button className="p-2 text-text-secondary hover:bg-gray-100 rounded-full relative">
              <Bell size={20} />
              <span className="absolute top-0 right-0 h-2 w-2 bg-primary rounded-full"></span>
            </button>
            <div className="flex items-center">
              <span className="text-sm font-medium ml-2">أحمد محمد</span>
              <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center">
                <User size={20} className="text-primary" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default DashboardLayout;