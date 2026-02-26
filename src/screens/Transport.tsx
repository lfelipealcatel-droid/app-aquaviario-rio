import React, { useState } from 'react';
import { MapPin, Search, Navigation, Clock, Bike, Bus, Car, ChevronRight, Star } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const Transport: React.FC = () => {
  const [destination, setDestination] = useState('');

  const transportOptions = [
    { id: 'moto', icon: Bike, label: 'Mototáxi', price: 'R$ 5,00', wait: '2 min', queue: 'Baixa', color: 'bg-yellow-500' },
    { id: 'van', icon: Bus, label: 'Van Compartilhada', price: 'R$ 4,50', wait: '5 min', queue: 'Média', color: 'bg-green-500' },
    { id: 'car', icon: Car, label: 'Carro App', price: 'R$ 12,00', wait: '4 min', queue: 'Baixa', color: 'bg-blue-500' },
  ];

  return (
    <div className="pb-24 pt-6 px-4 space-y-6 overflow-y-auto h-full bg-gray-50">
      <div className="space-y-1">
        <h2 className="text-2xl font-black text-gray-900">Para onde vamos?</h2>
        <p className="text-gray-500 text-sm">Escolha seu destino após a travessia.</p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
          <Search size={20} />
        </div>
        <input 
          type="text"
          placeholder="Digite o endereço de destino..."
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
        />
      </div>

      {/* Saved Destinations */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-4">
        {[
          { label: 'Casa', icon: '🏠' },
          { label: 'Trabalho', icon: '💼' },
          { label: 'Faculdade', icon: '🎓' },
          { label: 'Academia', icon: '💪' },
        ].map((item, i) => (
          <button key={i} className="flex items-center gap-2 bg-white border border-gray-100 px-4 py-2 rounded-full shadow-sm whitespace-nowrap active:scale-95 transition-transform">
            <span>{item.icon}</span>
            <span className="text-sm font-bold text-gray-700">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Transport Options */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-lg">Opções de Transporte</h3>
        <div className="space-y-3">
          {transportOptions.map((option) => (
            <motion.button
              key={option.id}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg", option.color)}>
                  <option.icon size={28} />
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-gray-900">{option.label}</h4>
                  <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {option.wait}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star size={12} className="text-yellow-500 fill-yellow-500" /> {option.queue} fila
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="font-black text-gray-900">{option.price}</p>
                <p className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">Chamar</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-gray-900">Ponto de Encontro</h3>
          <button className="text-blue-600 text-xs font-bold flex items-center gap-1">
            <Navigation size={12} /> Como chegar
          </button>
        </div>
        <div className="w-full h-48 bg-blue-50 rounded-2xl relative overflow-hidden flex items-center justify-center">
          <MapPin size={48} className="text-blue-400 animate-bounce" />
          <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-xl border border-white/20 shadow-lg">
            <p className="text-[10px] font-bold text-gray-400 uppercase">Localização Atual</p>
            <p className="text-xs font-bold text-gray-800">Terminal Rio das Pedras - Saída Sul</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transport;
