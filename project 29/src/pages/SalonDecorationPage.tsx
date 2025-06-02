import React, { useState } from 'react';
import { Paintbrush, Palette, Sofa, Lamp, Image as ImageIcon } from 'lucide-react';

const SalonDecorationPage = () => {
  const [selectedStyle, setSelectedStyle] = useState('');

  const decorationStyles = [
    {
      id: 'modern',
      name: 'عصري',
      description: 'تصميم عصري مع خطوط نظيفة وألوان محايدة',
      icon: <Sofa className="w-8 h-8" />
    },
    {
      id: 'classic',
      name: 'كلاسيكي',
      description: 'تصميم تقليدي أنيق مع تفاصيل فاخرة',
      icon: <Lamp className="w-8 h-8" />
    },
    {
      id: 'minimalist',
      name: 'بسيط',
      description: 'تصميم بسيط مع التركيز على الوظائف',
      icon: <Palette className="w-8 h-8" />
    },
    {
      id: 'bohemian',
      name: 'بوهيمي',
      description: 'تصميم حر ومتنوع مع ألوان زاهية',
      icon: <Paintbrush className="w-8 h-8" />
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">تصميم صالونك</h1>
      
      {/* Style Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {decorationStyles.map((style) => (
          <div
            key={style.id}
            className={`card cursor-pointer transition-all duration-300 ${
              selectedStyle === style.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => setSelectedStyle(style.id)}
          >
            <div className="flex items-center justify-center mb-4 text-primary">
              {style.icon}
            </div>
            <h3 className="text-xl font-bold text-center mb-2">{style.name}</h3>
            <p className="text-text-secondary text-center">{style.description}</p>
          </div>
        ))}
      </div>

      {/* Upload Room Image */}
      <div className="card p-6 mb-8">
        <h2 className="text-xl font-bold mb-4">رفع صورة صالونك</h2>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <ImageIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <p className="text-text-secondary mb-4">
            اسحب وأفلت صورة صالونك هنا أو انقر للاختيار
          </p>
          <button className="btn btn-primary">
            اختيار صورة
          </button>
        </div>
      </div>

      {/* Color Scheme */}
      <div className="card p-6 mb-8">
        <h2 className="text-xl font-bold mb-4">اختر نظام الألوان</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['#F5F5F5', '#E0E0E0', '#BDBDBD', '#9E9E9E'].map((color) => (
            <div
              key={color}
              className="w-full h-24 rounded-lg cursor-pointer hover:scale-105 transition-transform"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* Furniture Selection */}
      <div className="card p-6">
        <h2 className="text-xl font-bold mb-4">اختر الأثاث</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['كنبة', 'طاولة قهوة', 'كراسي', 'خزائن', 'إضاءة', 'زينة'].map((item) => (
            <div key={item} className="card p-4 text-center">
              <h3 className="font-bold mb-2">{item}</h3>
              <button className="btn btn-outline-primary w-full">
                اختيار
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SalonDecorationPage; 