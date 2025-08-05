import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Mail, Lock, Wrench } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn, user } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  // Rediriger si l'utilisateur est connecté (au chargement de la page ou après connexion)
  useEffect(() => {
    console.log('useEffect - Current user:', user);
    
    if (user) {
      // Le user_type peut être dans user.user_type ou user.user_metadata.user_type
      // Utilisation du type assertion pour TypeScript
      const userType = user.user_type || (user as any).user_metadata?.user_type;
      console.log('User found with type:', userType);
      console.log('Full user object:', user);
      
      // Arrêter le loading si il était actif
      setIsLoading(false);
      
      // Rediriger selon le type d'utilisateur
      if (userType === 'provider') {
        console.log('Redirecting to provider dashboard...');
        navigate('/provider/dashboard', { replace: true });
      } else {
        console.log('Redirecting to client dashboard...');
        navigate('/dashboard', { replace: true });
      }
    }
  }, [user, navigate]);

  // Check for success message from registration
  useEffect(() => {
    const message = location.state?.message;
    if (message) {
      console.log(message);
    }
  }, [location]);

  const validateForm = () => {
    const errors: typeof validationErrors = {};
    
    if (!formData.email) {
      errors.email = 'البريد الإلكتروني مطلوب';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'البريد الإلكتروني غير صالح';
    }
    
    if (!formData.password) {
      errors.password = 'كلمة المرور مطلوبة';
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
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
      console.log('Attempting to sign in with email:', formData.email);
      const result = await signIn(formData.email, formData.password);
      
      console.log('Sign in result:', result);
      
      // Ne pas rediriger ici - laisser le useEffect gérer la redirection
      // quand le contexte user sera mis à jour
      
    } catch (error: any) {
      console.error('Login error:', error);
      setError(error.message || 'حدث خطأ أثناء تسجيل الدخول. يرجى المحاولة مرة أخرى.');
      
      // Clear form on error et arrêter le loading
      setFormData({
        email: '',
        password: ''
      });
      setIsLoading(false);
    }
    // Ne pas mettre setIsLoading(false) ici - on attend la redirection via useEffect
  };

  // Si on est en train de se connecter et qu'un user existe déjà, afficher le chargement
  if (isLoading || user) {
    const userType = user?.user_type || (user as any)?.user_metadata?.user_type;
    
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Wrench className="h-12 w-12 text-primary mx-auto animate-spin" />
          <p className="mt-4 text-gray-600">
            {isLoading ? 'جاري تسجيل الدخول...' : 'جاري التحويل...'}
          </p>
          {user && (
            <p className="mt-2 text-sm text-gray-500">
              User type: {userType}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <Wrench className="h-12 w-12 text-primary" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          تسجيل الدخول
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          أو{' '}
          <Link to="/provider/register" className="font-medium text-primary hover:text-primary/80">
            إنشاء حساب جديد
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
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;