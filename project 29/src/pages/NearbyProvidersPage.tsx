import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Search, Star, MapPin, Phone } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Mock data for service providers
const providers = [
  {
    id: 1,
    name: 'أحمد محمد',
    service: 'سباكة',
    rating: 4.8,
    price: '100',
    location: [33.5731, -7.5898], // Casablanca
    image: 'https://images.pexels.com/photos/8005397/pexels-photo-8005397.jpeg?auto=compress&cs=tinysrgb&w=600',
    phone: '+212 612345678'
  },
  {
    id: 2,
    name: 'سارة علي',
    service: 'كهرباء',
    rating: 4.5,
    price: '150',
    location: [33.5950, -7.6188], // Another location in Casablanca
    image: 'https://images.pexels.com/photos/6195133/pexels-photo-6195133.jpeg?auto=compress&cs=tinysrgb&w=600',
    phone: '+212 623456789'
  },
  {
    id: 3,
    name: 'محمد علي',
    service: 'معلوماتية',
    rating: 4.9,
    price: '200',
    location: [33.5731, -7.6188], // Another location in Casablanca
    image: 'https://images.pexels.com/photos/6476260/pexels-photo-6476260.jpeg?auto=compress&cs=tinysrgb&w=600',
    phone: '+212 634567890'
  }
];

const NearbyProvidersPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvider, setSelectedProvider] = useState<number | null>(null);
  const casablancaCenter: [number, number] = [33.5731, -7.5898];

  const handleProviderClick = (providerId: number) => {
    setSelectedProvider(providerId);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-l from-primary/10 to-secondary/10 py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-4">مزودي الخدمة بالقرب مني</h1>
          <div className="max-w-xl relative">
            <input
              type="text"
              placeholder="أدخل العنوان أو المدينة..."
              className="w-full py-3 px-4 pr-12 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="absolute left-2 top-1/2 transform -translate-y-1/2 p-2 bg-primary text-white rounded-md">
              <Search size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Map and Providers List */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Providers List */}
          <div className="lg:col-span-1 space-y-4">
            {providers.map((provider) => (
              <div
                key={provider.id}
                className={`card cursor-pointer transition-all ${
                  selectedProvider === provider.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => handleProviderClick(provider.id)}
              >
                <div className="flex items-center mb-4">
                  <img
                    src={provider.image}
                    alt={provider.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="mr-4">
                    <h3 className="font-bold">{provider.name}</h3>
                    <p className="text-text-secondary text-sm">{provider.service}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-warning">
                    <Star size={16} className="ml-1" fill="currentColor" />
                    <span>{provider.rating}</span>
                  </div>
                  <div className="text-primary font-bold">
                    ابتداءً من {provider.price} درهم
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t flex justify-between items-center">
                  <div className="flex items-center text-text-secondary text-sm">
                    <MapPin size={16} className="ml-1" />
                    <span>الدار البيضاء</span>
                  </div>
                  <button className="btn btn-primary text-sm">
                    عرض الملف الشخصي
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Map */}
          <div className="lg:col-span-2 h-[600px] rounded-lg overflow-hidden shadow-md">
            <MapContainer
              center={casablancaCenter}
              zoom={13}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {providers.map((provider) => (
                <Marker
                  key={provider.id}
                  position={provider.location}
                  eventHandlers={{
                    click: () => handleProviderClick(provider.id),
                  }}
                >
                  <Popup>
                    <div className="text-center">
                      <img
                        src={provider.image}
                        alt={provider.name}
                        className="w-16 h-16 rounded-full object-cover mx-auto mb-2"
                      />
                      <h3 className="font-bold">{provider.name}</h3>
                      <p className="text-text-secondary text-sm">{provider.service}</p>
                      <div className="flex items-center justify-center text-warning mt-1">
                        <Star size={16} className="ml-1" fill="currentColor" />
                        <span>{provider.rating}</span>
                      </div>
                      <div className="mt-2">
                        <div className="flex items-center justify-center text-text-secondary text-sm mb-1">
                          <Phone size={14} className="ml-1" />
                          <span>{provider.phone}</span>
                        </div>
                        <button className="btn btn-primary text-sm w-full">
                          عرض الملف الشخصي
                        </button>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NearbyProvidersPage;