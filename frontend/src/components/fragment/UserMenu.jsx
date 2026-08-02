import React, { useState, useRef, useEffect } from 'react';
import { LogOut, User } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate, Link } from 'react-router';
import Modal from '../element/Modal';
import Button from '../element/Button';

const UserMenu = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsOpen(false);
    setIsLogoutModalOpen(true);
  };

  const confirmLogout = () => {
    logout();
    navigate('/');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return null;

  return (
    <>
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-3 p-1.5 pr-3 rounded-full hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/20"
        >
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-white flex items-center justify-center font-bold shadow-md">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'G'}
          </div>
          <div className="hidden md:block text-left">
            <p className="text-sm font-bold text-slate-800 leading-tight">
              {user?.name || 'Guest User'}
            </p>
            <p className="text-xs font-medium text-slate-500 capitalize mt-0.5">
              {user?.role?.replace('_', ' ') || 'Guest'}
            </p>
          </div>
        </button>

        {isOpen && (
          <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl py-2 border border-slate-100 z-50 overflow-hidden premium-shadow animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/50 mb-1">
              <p className="text-sm font-bold text-slate-900 truncate">
                {user?.name || 'Guest User'}
              </p>
              <p className="text-xs font-medium text-slate-500 truncate capitalize mt-0.5">
                {user?.role?.replace('_', ' ') || 'Guest'}
              </p>
            </div>
            <div className="px-2 py-1">
              <Link
                to="/profile"
                className="flex w-full items-center px-3 py-2 text-sm font-medium text-slate-600 rounded-xl hover:bg-slate-100 hover:text-slate-900 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <User className="mr-3 h-4 w-4 text-slate-400" />
                Profil Saya
              </Link>
              <div className="h-px bg-slate-100 my-1 mx-2"></div>
              <button
                onClick={handleLogout}
                className="flex w-full items-center px-3 py-2 text-sm font-medium text-rose-600 rounded-xl hover:bg-rose-50 hover:text-rose-700 transition-colors"
              >
                <LogOut className="mr-3 h-4 w-4 text-rose-500" />
                Keluar
              </button>
            </div>
          </div>
        )}
      </div>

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
              onClick={confirmLogout}
            >
              Ya, Keluar
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default UserMenu;
