import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      
      // Reset submission status after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };
  
  return (
    <div className="animate-fade-in">
      {/* Header */}
      <section className="bg-gradient-to-l from-primary/10 to-secondary/10 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">اتصل بنا</h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            نحن هنا للإجابة على استفساراتك ومساعدتك في الحصول على الخدمة المناسبة لاحتياجاتك
          </p>
        </div>
      </section>
      
      {/* Contact Information and Form */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Contact Information */}
            <div className="md:col-span-1">
              <h2 className="text-2xl font-bold mb-6">معلومات الاتصال</h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center ml-4">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">العنوان</h3>
                    <p className="text-text-secondary">
                      شارع محمد الخامس، الرباط، المغرب
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center ml-4">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">البريد الإلكتروني</h3>
                    <p className="text-text-secondary">
                      info@eservices.ma
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center ml-4">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">رقم الهاتف</h3>
                    <p className="text-text-secondary">
                      +212 5XX-XXXXXX
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <h3 className="font-bold mb-3">ساعات العمل</h3>
                <ul className="space-y-2 text-text-secondary">
                  <li className="flex justify-between">
                    <span>الإثنين - الجمعة:</span>
                    <span>9:00 صباحًا - 6:00 مساءً</span>
                  </li>
                  <li className="flex justify-between">
                    <span>السبت:</span>
                    <span>10:00 صباحًا - 4:00 مساءً</span>
                  </li>
                  <li className="flex justify-between">
                    <span>الأحد:</span>
                    <span>مغلق</span>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="md:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-6">أرسل لنا رسالة</h2>
                
                {isSubmitted ? (
                  <div className="bg-success/10 border-r-4 border-success rounded-sm p-4 mb-6 animate-fade-in">
                    <div className="flex items-start">
                      <div className="ml-3 text-success">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-success">تم إرسال رسالتك بنجاح!</p>
                        <p className="text-text-secondary mt-1">سنقوم بالرد عليك في أقرب وقت ممكن.</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-text-secondary text-sm mb-2">الاسم الكامل</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-text-secondary text-sm mb-2">البريد الإلكتروني</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <label className="block text-text-secondary text-sm mb-2">الموضوع</label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                        required
                      >
                        <option value="">اختر الموضوع</option>
                        <option value="inquiry">استفسار عام</option>
                        <option value="service">استفسار عن خدمة</option>
                        <option value="booking">مشكلة في الحجز</option>
                        <option value="feedback">تقديم ملاحظات</option>
                        <option value="other">أخرى</option>
                      </select>
                    </div>
                    
                    <div className="mb-6">
                      <label className="block text-text-secondary text-sm mb-2">الرسالة</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                        required
                      ></textarea>
                    </div>
                    
                    <button
                      type="submit"
                      className="btn btn-primary flex items-center justify-center w-full md:w-auto"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center">
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white\" xmlns="http://www.w3.org/2000/svg\" fill="none\" viewBox="0 0 24 24">
                            <circle className="opacity-25\" cx="12\" cy="12\" r="10\" stroke="currentColor\" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          جارٍ الإرسال...
                        </span>
                      ) : (
                        <span className="flex items-center">
                          <Send size={16} className="ml-2" />
                          إرسال الرسالة
                        </span>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Map (Placeholder) */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin size={48} className="mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-bold mb-2">موقعنا على الخريطة</h3>
              <p className="text-text-secondary">شارع محمد الخامس، الرباط، المغرب</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;