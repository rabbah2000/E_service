import React from 'react';
import { Edit, Trash2, Plus } from 'lucide-react';
import { services } from '../../data/services';

const MyServicesPage = () => {
  // Filter services to show only those belonging to the current provider (mock data)
  const providerServices = services.slice(0, 4); // Mock: show first 4 services

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">خدماتي</h1>
        <button className="btn btn-primary flex items-center">
          <Plus size={18} className="ml-2" />
          إضافة خدمة جديدة
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {providerServices.map((service) => (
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

            <div className="flex justify-between items-center border-t pt-4">
              <div className="flex space-x-2 space-x-reverse">
                <button className="btn bg-secondary hover:bg-secondary/90 text-sm flex items-center">
                  <Edit size={16} className="ml-2" />
                  تعديل
                </button>
                <button className="btn bg-error hover:bg-error/90 text-sm flex items-center">
                  <Trash2 size={16} className="ml-2" />
                  حذف
                </button>
              </div>

              <div className="text-text-secondary text-sm">
                {Math.floor(Math.random() * 50)} حجز
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyServicesPage;