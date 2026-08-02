import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
// import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../utils/constants';
import {
  Home,
  Users,
  UserPlus,
  FileText,
  Settings,
  Stethoscope,
  Megaphone,
  LogOut,
  X,
  UserIcon, // Tambahkan icon X untuk tombol close di mobile
} from 'lucide-react';
import Button from '../element/Button';
import { useAuth } from '../../hooks/useAuth';
import Modal from '../element/Modal';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const navigate = useNavigate();

  const getSidebarGradient = () => {
    switch (user?.role) {
      case ROLES.ADMINISTRATOR:
        return 'bg-slate-900 border-slate-800';
      case ROLES.DOKTER:
        return 'bg-slate-800 border-slate-700';
      case ROLES.PETUGAS:
        return 'bg-primary-900 border-primary-800';
      default:
        return 'bg-slate-900 border-slate-800';
    }
  };

  const renderNavLinks = () => {
    if (!user) return null;

    switch (user.role) {
      case ROLES.PETUGAS:
        return (
          <>
            <NavItem
              to="/petugas/dashboard"
              icon={<Megaphone className="w-5 h-5" />}
              label="Dashboard"
            />
            <NavItem
              to="/petugas/semua-antrian"
              icon={<FileText className="w-5 h-5" />}
              label="Semua Antrian"
            />
            <NavItem
              to="/petugas/registrasi"
              icon={<UserPlus className="w-5 h-5" />}
              label="Registrasi Kunjungan"
            />
            <NavItem
              to="/petugas/pasien"
              icon={<Users className="w-5 h-5" />}
              label="Data Pasien"
            />
          </>
        );
      case ROLES.DOKTER:
        return (
          <>
            <NavItem to="/dokter/dashboard" icon={<Home className="w-5 h-5" />} label="Dashboard" />
            <NavItem 
              to="/dokter/semua-pasien" 
              icon={<Users className="w-5 h-5" />} 
              label="Semua Pasien" 
            />
            <NavItem
              to="/dokter/pemeriksaan"
              icon={<Stethoscope className="w-5 h-5" />}
              label="Pemeriksaan Pasien"
              className="opacity-50 pointer-events-none"
              title="Diakses melalui dashboard"
            />
          </>
        );
      case ROLES.ADMINISTRATOR:
        return (
          <>
            <NavItem to="/admin/dashboard" icon={<Home className="w-5 h-5" />} label="Dashboard" />
            <NavItem
              to="/admin/users"
              icon={<Settings className="w-5 h-5" />}
              label="Kelola User"
            />
            <NavItem
              to="/admin/pasien"
              icon={<Users className="w-5 h-5" />}
              label="Master Pasien"
            />
            <NavItem
              to="/admin/rekam-medis"
              icon={<FileText className="w-5 h-5" />}
              label="Master Rekam Medis"
            />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <aside className={`w-64 ${getSidebarGradient()} border-r h-full flex flex-col text-slate-200 shadow-xl z-10 relative transition-all duration-300`}>
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold shadow-lg">
              K
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">KlinikKu</h2>
          </div>
          <div className="mt-3 px-3 py-1.5 bg-white/5 rounded-md border border-white/10 inline-block">
            <p className="text-xs font-medium text-primary-300 tracking-wider uppercase">
              Role: {user?.role || 'Guest'}
            </p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto no-scrollbar">
          {renderNavLinks()}
          <div className="my-4 border-t border-white/10 pt-4"></div>
          <p></p>
          <NavItem
            to={`profile`}
            icon={<UserIcon className="w-5 h-5" />}
            label="Profil Saya"
          />
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={() => setIsLogoutModalOpen(true)}
            className="flex items-center w-full px-4 py-3 text-sm font-medium text-rose-300 rounded-xl hover:bg-rose-500/20 hover:text-rose-100 transition-colors duration-200 group"
          >
            <LogOut className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
            Keluar
          </button>
        </div>
      </aside>

      <Modal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        title="Konfirmasi Keluar"
        isDanger={true}
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-slate-600 font-medium">
            Apakah Anda yakin ingin keluar dari sesi ini? Anda harus login kembali untuk mengakses
            sistem.
          </p>
          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 mt-4">
            <Button variant="outline" onClick={() => setIsLogoutModalOpen(false)}>
              Batal
            </Button>
            <Button
              className="bg-rose-500 hover:bg-rose-600 text-white border-none shadow-md"
              onClick={() => {
                setIsLogoutModalOpen(false);
                logout();
                navigate('/');
              }}
            >
              Ya, Keluar
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

const NavItem = ({ to, icon, label, className = '', title = '' }) => (
  <NavLink
    to={to}
    title={title}
    className={({ isActive }) =>
      `flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
        isActive
          ? 'bg-primary-500/20 text-white border border-primary-500/30 shadow-sm'
          : 'text-slate-300 hover:bg-white/10 hover:text-white border border-transparent'
      } ${className}`
    }
  >
    <span
      className={`mr-3 transition-colors ${className.includes('opacity-50') ? '' : 'group-hover:text-white'}`}
    >
      {icon}
    </span>
    {label}
  </NavLink>
);

export default Sidebar;
