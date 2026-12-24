import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, CalendarCheck2, Clock3, UserRound } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, t } = useApp();
  
  if (state.role === 'admin') return null;

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="w-full bg-white border-t border-slate-200/80 pb-safe z-40">
      <div className="flex justify-around items-center h-14 px-2">
        {/* Home */}
        <button 
          onClick={() => navigate('/')} 
          className={`flex-1 flex flex-col items-center justify-center py-1 transition-colors ${
            isActive('/') ? 'text-slate-900 font-semibold' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" strokeWidth={isActive('/') ? 2.25 : 1.75} />
          <span className="text-[10px] tracking-tight">{t('home')}</span>
        </button>

        {/* Bookings / Jobs */}
        <button 
          onClick={() => navigate(state.role === 'worker' ? '/worker/active-job' : '/jobs')} 
          className={`flex-1 flex flex-col items-center justify-center py-1 transition-colors relative ${
            isActive('/jobs') || isActive('/job-details') || isActive('/worker/active-job') ? 'text-slate-900 font-semibold' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <div className="relative">
            <CalendarCheck2 className="w-5 h-5 mb-0.5" strokeWidth={isActive('/jobs') || isActive('/job-details') || isActive('/worker/active-job') ? 2.25 : 1.75} />
            {state.currentJob && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-600 rounded-full ring-2 ring-white" />
            )}
          </div>
          <span className="text-[10px] tracking-tight">{t('orders')}</span>
        </button>

        {/* Activity */}
        <button 
          onClick={() => navigate('/activity')} 
          className={`flex-1 flex flex-col items-center justify-center py-1 transition-colors ${
            isActive('/activity') ? 'text-slate-900 font-semibold' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Clock3 className="w-5 h-5 mb-0.5" strokeWidth={isActive('/activity') ? 2.25 : 1.75} />
          <span className="text-[10px] tracking-tight">{t('activity')}</span>
        </button>

        {/* Profile */}
        <button 
          onClick={() => navigate('/profile')} 
          className={`flex-1 flex flex-col items-center justify-center py-1 transition-colors ${
            isActive('/profile') ? 'text-slate-900 font-semibold' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <UserRound className="w-5 h-5 mb-0.5" strokeWidth={isActive('/profile') ? 2.25 : 1.75} />
          <span className="text-[10px] tracking-tight">{t('profile')}</span>
        </button>
      </div>
    </nav>
  );
}
