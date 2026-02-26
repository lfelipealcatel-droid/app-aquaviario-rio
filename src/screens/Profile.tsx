import React from 'react';
import { User, Settings, Shield, HelpCircle, LogOut, ChevronRight, Star, MapPin, Bell } from 'lucide-react';
import { useApp } from '../AppContext';
import { cn } from '../lib/utils';

const Profile: React.FC = () => {
  const { user } = useApp();

  const menuItems = [
    { icon: Bell, label: 'Notificações', color: 'text-blue-600 bg-blue-50' },
    { icon: MapPin, label: 'Terminais Favoritos', color: 'text-green-600 bg-green-50' },
    { icon: Shield, label: 'Segurança', color: 'text-purple-600 bg-purple-50' },
    { icon: HelpCircle, label: 'Ajuda e Suporte', color: 'text-orange-600 bg-orange-50' },
    { icon: Settings, label: 'Configurações', color: 'text-gray-600 bg-gray-50' },
  ];

  return (
    <div className="pb-24 pt-6 px-4 space-y-8 overflow-y-auto h-full bg-gray-50">
      {/* Profile Header */}
      <div className="flex flex-col items-center text-center space-y-4 pt-4">
        <div className="relative">
          {user.avatar ? (
            <img 
              src={user.avatar} 
              alt={user.name} 
              referrerPolicy="no-referrer"
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-xl shadow-blue-200"
            />
          ) : (
            <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white font-black text-4xl shadow-xl shadow-blue-200">
              {user.name[0]}
            </div>
          )}
          <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-white p-2 rounded-full border-4 border-gray-50 shadow-lg">
            <Star size={16} fill="currentColor" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-black text-gray-900">{user.name}</h2>
          <p className="text-gray-500 font-medium">Membro desde Jan 2024</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Pontos', value: user.points, color: 'text-blue-600' },
          { label: 'Nível', value: user.level, color: 'text-purple-600' },
          { label: 'Streak', value: `${user.streak}d`, color: 'text-orange-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm text-center space-y-1">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
            <p className={cn("text-lg font-black", stat.color)}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Subscription Club Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div>
            <h4 className="font-black text-xl">Clube Travessia</h4>
            <p className="text-blue-100 text-sm">Ganhe 2x mais pontos em cada viagem!</p>
          </div>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-2xl font-bold text-sm shadow-xl shadow-blue-900/20 active:scale-95 transition-transform">
            Assinar por R$ 9,90/mês
          </button>
        </div>
        <Star size={120} className="text-white/10 absolute -right-8 -bottom-8 rotate-12" />
      </div>

      {/* Menu List */}
      <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
        {menuItems.map((item, i) => (
          <button 
            key={i} 
            className={cn(
              "w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors",
              i !== menuItems.length - 1 && "border-bottom border-gray-50"
            )}
          >
            <div className="flex items-center gap-4">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", item.color)}>
                <item.icon size={20} />
              </div>
              <span className="font-bold text-gray-800">{item.label}</span>
            </div>
            <ChevronRight size={20} className="text-gray-300" />
          </button>
        ))}
      </div>

      {/* Logout Button */}
      <button className="w-full flex items-center justify-center gap-3 p-5 text-red-500 font-bold bg-red-50 rounded-2xl active:scale-95 transition-transform">
        <LogOut size={20} />
        Sair da Conta
      </button>

      <div className="text-center pb-8">
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Versão 2.4.0 (Beta)</p>
      </div>
    </div>
  );
};

export default Profile;
