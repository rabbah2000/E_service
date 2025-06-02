import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, Phone, MapPin, Wrench } from 'lucide-react';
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

    if (!formData.confirmPassword) {
      errors.confirmPassword = 'تأكيد كلمة المرور مطلوب';
    } else if (formData.password !== formData.confirmPassword) {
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

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setValidationErrors({});

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      await signUp(formData.email, formData.password, {
        full_name: formData.full_name,
        phone: formData.phone,
        address: formData.address,
        user_type: 'provider'
      });
      
      // Rediriger vers la page de connexion après l'inscription réussie
      navigate('/provider/login', { 
        state: { message: 'تم إنشاء الحساب بنجاح. يرجى تسجيل الدخول.' }
      });
    } catch (err: any) {
      console.error('Registration error:', err);
      
      if (err.message?.includes('already registered')) {
        setError('هذا البريد الإلكتروني مسجل بالفعل');
      } else {
        setError('حدث خطأ أثناء إنشاء الحساب. يرجى المحاولة مرة أخرى');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Effacer l'erreur de validation quand l'utilisateur commence à taper
    if (validationErrors[name as keyof typeof validationErrors]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-md p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center">
              <Wrench className="text-primary h-10 w-10" />
              <span className="font-bold text-2xl text-primary mr-2">منصة الخدمات</span>
            </div>
            <h2 className="text-xl font-bold mt-4">إنشاء حساب مزود خدمة</h2>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-error/10 text-error rounded-md text-sm">
              {error}
            </div>
          )}

          {/* Registration Form */}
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

            <button
              type="submit"
              className="w-full btn btn-primary mt-6"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span className="mr-2">جاري إنشاء الحساب...</span>
                </div>
              ) : (
                'إنشاء حساب'
              )}
            </button>

            <p className="text-center text-sm text-text-secondary mt-4">
              لديك حساب بالفعل؟{' '}
              <Link to="/provider/login" className="text-primary hover:underline">
                تسجيل الدخول
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage; 