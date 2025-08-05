import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, Phone, MapPin, Briefcase } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    full_name: '',
    phone: '',
    address: '',
    user_type: 'provider', // Changed default to provider since this is the provider registration page
  });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{
    email?: string;
    password?: string;
    confirmPassword?: string;
    full_name?: string;
    phone?: string;
    address?: string;
    user_type?: string;
  }>({});

  const validateForm = () => {
    const errors: typeof validationErrors = {};
    
    if (!formData.email) {
      errors.email = 'البريد الإلكتروني مطلوب';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'البريد الإلكتروني غير صالح';
    }
    
    if (!formData.password) {
      errors.password = 'كلمة المرور مطلوبة';
    } else if (formData.password.length < 6) {
      errors.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
    }
    
    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'كلمات المرور غير متطابقة';
    }
    
    if (!formData.full_name) {
      errors.full_name = 'الاسم الكامل مطلوب';
    }
    
    if (!formData.phone) {
      errors.phone = 'رقم الهاتف مطلوب';
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      errors.phone = 'رقم الهاتف غير صالح';
    }
    
    if (!formData.address) {
      errors.address = 'العنوان مطلوب';
    }

    if (!formData.user_type) {
      errors.user_type = 'نوع المستخدم مطلوب';
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    console.log('Form field changed:', { name, value }); // Add logging
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear validation error when user starts typing
    if (validationErrors[name as keyof typeof validationErrors]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      console.log('Submitting form with data:', formData); // Add logging
      await signUp(formData.email, formData.password, {
        full_name: formData.full_name,
        phone: formData.phone,
        address: formData.address,
        user_type: 'provider' // Force provider role for this page
      });
      
      navigate('/provider/login', { 
        state: { message: 'تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول.' }
      });
    } catch (error) {
      console.error('Registration error:', error); // Add error logging
      setError('حدث خطأ أثناء إنشاء الحساب. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          إنشاء حساب جديد
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          أو{' '}
          <Link to="/provider/login" className="font-medium text-primary hover:text-primary/80">
            تسجيل الدخول إلى حسابك الحالي
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {error && (
            <div className="mb-4 p-4 text-sm text-red-700 bg-red-100 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                الاسم الكامل
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    validationErrors.full_name ? 'border-error' : 'border-gray-300'
                  }`}
                  required
                  disabled={isLoading}
                />
                <User className="absolute top-1/2 right-3 -translate-y-1/2 text-text-secondary" size={18} />
              </div>
              {validationErrors.full_name && (
                <p className="mt-1 text-sm text-error">{validationErrors.full_name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    validationErrors.email ? 'border-error' : 'border-gray-300'
                  }`}
                  required
                  disabled={isLoading}
                />
                <Mail className="absolute top-1/2 right-3 -translate-y-1/2 text-text-secondary" size={18} />
              </div>
              {validationErrors.email && (
                <p className="mt-1 text-sm text-error">{validationErrors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                رقم الهاتف
              </label>
              <div className="relative">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    validationErrors.phone ? 'border-error' : 'border-gray-300'
                  }`}
                  required
                  disabled={isLoading}
                />
                <Phone className="absolute top-1/2 right-3 -translate-y-1/2 text-text-secondary" size={18} />
              </div>
              {validationErrors.phone && (
                <p className="mt-1 text-sm text-error">{validationErrors.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                العنوان
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    validationErrors.address ? 'border-error' : 'border-gray-300'
                  }`}
                  required
                  disabled={isLoading}
                />
                <MapPin className="absolute top-1/2 right-3 -translate-y-1/2 text-text-secondary" size={18} />
              </div>
              {validationErrors.address && (
                <p className="mt-1 text-sm text-error">{validationErrors.address}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                نوع المستخدم
              </label>
              <div className="relative">
                <select
                  name="user_type"
                  value={formData.user_type}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    validationErrors.user_type ? 'border-error' : 'border-gray-300'
                  }`}
                  required
                  disabled={isLoading}
                >
                  <option value="client">عميل</option>
                  <option value="provider">مقدم خدمة</option>
                </select>
                <Briefcase className="absolute top-1/2 right-3 -translate-y-1/2 text-text-secondary" size={18} />
              </div>
              {validationErrors.user_type && (
                <p className="mt-1 text-sm text-error">{validationErrors.user_type}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    validationErrors.password ? 'border-error' : 'border-gray-300'
                  }`}
                  required
                  disabled={isLoading}
                />
                <Lock className="absolute top-1/2 right-3 -translate-y-1/2 text-text-secondary" size={18} />
              </div>
              {validationErrors.password && (
                <p className="mt-1 text-sm text-error">{validationErrors.password}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                تأكيد كلمة المرور
              </label>
              <div className="relative">
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    validationErrors.confirmPassword ? 'border-error' : 'border-gray-300'
                  }`}
                  required
                  disabled={isLoading}
                />
                <Lock className="absolute top-1/2 right-3 -translate-y-1/2 text-text-secondary" size={18} />
              </div>
              {validationErrors.confirmPassword && (
                <p className="mt-1 text-sm text-error">{validationErrors.confirmPassword}</p>
              )}
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'جاري التسجيل...' : 'تسجيل'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;