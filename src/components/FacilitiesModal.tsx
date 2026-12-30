import React from 'react';
import { X, ShieldCheck, Wifi, Car, Snowflake, Microwave, ConciergeBell, Shirt, CheckCircle } from 'lucide-react';
import { FACILITIES_DATA } from '../data/lodgeData';

interface FacilitiesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FacilitiesModal: React.FC<FacilitiesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#EE2B47]" />;
      case 'Wifi':
        return <Wifi className="w-5 h-5 text-[#EE2B47]" />;
      case 'Car':
        return <Car className="w-5 h-5 text-[#EE2B47]" />;
      case 'Snowflake':
        return <Snowflake className="w-5 h-5 text-[#EE2B47]" />;
      case 'Microwave':
        return <Microwave className="w-5 h-5 text-[#EE2B47]" />;
      case 'ConciergeBell':
        return <ConciergeBell className="w-5 h-5 text-[#EE2B47]" />;
      case 'Shirt':
        return <Shirt className="w-5 h-5 text-[#EE2B47]" />;
      default:
        return <CheckCircle className="w-5 h-5 text-[#EE2B47]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-gray-200 flex flex-col max-h-[92vh] text-[#1E1E1E]">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-[#1E1E1E] text-white flex items-center justify-between border-b border-gray-200">
          <div>
            <span className="text-xs font-bold text-[#EE2B47] uppercase tracking-widest">A Lodge Zambia</span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">Facilities & Amenities</h2>
          </div>
          <button
            onClick={onClose}
            className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Facilities Grid */}
        <div className="p-4 sm:p-6 lg:p-8 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 bg-white">
          {FACILITIES_DATA.map((facility) => (
            <div
              key={facility.id}
              className="bg-[#FAFAFA] rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col"
            >
              <div className="h-40 w-full overflow-hidden relative bg-[#1E1E1E]">
                <img
                  src={facility.image}
                  alt={facility.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-white p-2.5 rounded-xl border border-gray-200 flex items-center justify-center shadow-md">
                  {getIcon(facility.iconName)}
                </div>
              </div>
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-[#1E1E1E] text-base lg:text-lg flex items-center gap-2">
                    {facility.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] mt-1.5 leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FAFAFA] border-t border-gray-200 text-center text-xs sm:text-sm text-[#64748B] font-medium">
          All guests enjoy 24/7 security, free WiFi, private parking, 24/7 cleaning included, and clothes washing/ironing services.
        </div>
      </div>
    </div>
  );
};

