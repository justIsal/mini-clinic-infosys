import React from 'react';
import UserMenu from '../fragment/UserMenu';
import { Menu } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../utils/constants';

const Navbar = ({ onMenuClick }) => {
  const { user } = useAuth();

  const getNavbarGradient = () => {
    switch (user?.role) {
      case ROLES.ADMINISTRATOR:
        return 'bg-white border-slate-200';
      case ROLES.DOKTER:
        return 'bg-slate-50 border-slate-200';
      case ROLES.PETUGAS:
        return 'bg-primary-50/50 border-primary-100';
      default:
        return 'bg-white border-slate-200';
    }
  };

  return (
    <header className={`${getNavbarGradient()} border-b h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-10 sticky top-0 premium-shadow transition-all duration-300`}>
      <div className="flex items-center">
        <button
          onClick={onMenuClick}
          className="p-2 -ml-2 mr-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100/50 md:hidden focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500 rounded-xl transition-colors"
        >
          <Menu className="h-6 w-6" />
        </button>
        <div className="md:hidden flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-linear-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xs font-bold">
            K
          </div>
          <span className="text-xl font-extrabold text-slate-800 tracking-tight">KlinikKu</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <UserMenu />
      </div>
    </header>
  );
};

export default Navbar;
