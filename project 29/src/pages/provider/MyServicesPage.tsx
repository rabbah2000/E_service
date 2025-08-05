import React, { useState, useEffect } from 'react';
import { Edit, Trash2, Plus, X } from 'lucide-react';
import { getProviderServices, createService, updateService, deleteService, Service } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

const MyServicesPage = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: ''
  });

  const { user } = useAuth();

  // Load services
  useEffect(() => {
    const loadServices = async () => {
      try {
        setIsLoading(true);
        if (user?.id) {
          const data = await getProviderServices(user.id);
          setServices(data);
        }
      } catch (err) {
        setError('حدث خطأ أثناء تحميل الخدمات');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    loadServices();
  }, [user?.id]);

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!user?.id) return;

      const serviceData = {
        ...formData,
        price: Number(formData.price),
        provider_id: user.id
      };

      if (isEditing && selectedService) {
        await updateService(selectedService.id, serviceData);
        setServices(services.map(service => 
          service.id === selectedService.id 
            ? { ...service, ...serviceData }
            : service
        ));
      } else {
        const newService = await createService(serviceData);
        setServices([newService, ...services]);
      }

      setIsModalOpen(false);
      resetForm();
    } catch (err) {
      setError('حدث خطأ أثناء حفظ الخدمة');
      console.error(err);
    }
  };

  // Handle service deletion
  const handleDelete = async (serviceId: number) => {
    if (window.confirm('هل أنت متأكد من حذف هذه الخدمة؟')) {
      try {
        await deleteService(serviceId);
        setServices(services.filter(service => service.id !== serviceId));
      } catch (err) {
        setError('حدث خطأ أثناء حذف الخدمة');
        console.error(err);
      }
    }
  };

  // Handle edit service
  const handleEdit = (service: Service) => {
    setSelectedService(service);
    setFormData({
      name: service.name,
      description: service.description,
      price: service.price.toString(),
      category: service.category,
      image: service.image
    });
    setIsEditing(true);
    setIsModalOpen(true);
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category: '',
      image: ''
    });
    setSelectedService(null);
    setIsEditing(false);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">خدماتي</h1>
        <button 
          className="btn btn-primary flex items-center"
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
        >
          <Plus size={18} className="ml-2" />
          إضافة خدمة جديدة
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-error/10 text-error rounded-md text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => (
          <div key={service.id} className="card">
            <div className="flex items-center mb-4">
              <img
                src={service.image}
                alt={service.name}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div className="mr-4 flex-1">
                <h3 className="text-lg font-bold">{service.name}</h3>
                <p className="text-text-secondary text-sm mb-2">{service.description}</p>
                <div className="text-primary font-bold">
                  {service.price} درهم
                </div>
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => handleEdit(service)}
                className="btn bg-secondary hover:bg-secondary/90 text-sm"
              >
                <Edit size={16} className="ml-1" />
                تعديل
              </button>
              <button
                onClick={() => handleDelete(service.id)}
                className="btn bg-error hover:bg-error/90 text-sm"
              >
                <Trash2 size={16} className="ml-1" />
                حذف
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Service Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">
                {isEditing ? 'تعديل الخدمة' : 'إضافة خدمة جديدة'}
              </h2>
              <button 
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  اسم الخدمة
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  الوصف
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  rows={3}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  السعر (درهم)
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  الفئة
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">اختر الفئة</option>
                  <option value="plumbing">السباكة</option>
                  <option value="electricity">الكهرباء</option>
                  <option value="it">المعلوماتية</option>
                  <option value="cleaning">التنظيف</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  رابط الصورة
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    resetForm();
                  }}
                  className="btn bg-gray-500 hover:bg-gray-600 text-sm"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="btn bg-primary hover:bg-primary/90 text-sm"
                >
                  {isEditing ? 'حفظ التغييرات' : 'إضافة الخدمة'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyServicesPage;