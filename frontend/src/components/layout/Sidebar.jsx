import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../utils/constants';
import { Home, Users, UserPlus, FileText, Settings, Stethoscope, Megaphone, LogOut } from 'lucide-react';
import Button from '../atoms/Button';

const Sidebar = () => {
  const { user, logout } = useAuth();

  const renderNavLinks = () => {
    if (!user) return null;

    switch (user.role) {
      case ROLES.PETUGAS:
        return (
          <>
            <NavItem to="/petugas/dashboard" icon={<Megaphone className="w-5 h-5" />} label="Monitor Antrean" />
            <NavItem to="/petugas/registrasi" icon={<UserPlus className="w-5 h-5" />} label="Registrasi Kunjungan" />
            <NavItem to="/petugas/pasien" icon={<Users className="w-5 h-5" />} label="Data Pasien" />
          </>
        );
      case ROLES.DOKTER:
        return (
          <>
            <NavItem to="/dokter/dashboard" icon={<Home className="w-5 h-5" />} label="Dashboard Dokter" />
            <NavItem to="/dokter/pemeriksaan" icon={<Stethoscope className="w-5 h-5" />} label="Pemeriksaan Pasien" className="opacity-50 pointer-events-none" title="Diakses melalui dashboard" />
          </>
        );
      case ROLES.ADMINISTRATOR:
        return (
          <>
            <NavItem to="/admin/dashboard" icon={<Home className="w-5 h-5" />} label="Dashboard Admin" />
            <NavItem to="/admin/users" icon={<Settings className="w-5 h-5" />} label="Kelola Pegawai" />
            <NavItem to="/admin/pasien" icon={<Users className="w-5 h-5" />} label="Master Pasien" />
            <NavItem to="/admin/rekam-medis" icon={<FileText className="w-5 h-5" />} label="Master Rekam Medis" />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <aside className="w-64 bg-white border-r h-full flex flex-col">
      <div className="p-4 border-b">
        <h2 className="text-xl font-bold text-primary-600">KlinikKu</h2>
        <p className="text-xs text-gray-500 mt-1">Role: {user?.role}</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {renderNavLinks()}
      </nav>

      <div className="p-4 border-t">
        <Button variant="outline" className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50" onClick={logout}>
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </aside>
  );
};

const NavItem = ({ to, icon, label, className = '', title = '' }) => (
  <NavLink
    to={to}
    title={title}
    className={({ isActive }) =>
      `flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
        isActive 
          ? 'bg-primary-50 text-primary-700' 
          : 'text-gray-700 hover:bg-gray-100'
      } ${className}`
    }
  >
    <span className="mr-3">{icon}</span>
    {label}
  </NavLink>
);

export default Sidebar;
