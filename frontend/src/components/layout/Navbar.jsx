import React from 'react';
import UserMenu from '../molecules/UserMenu';
import { Menu } from 'lucide-react';

const Navbar = ({ onMenuClick }) => {
  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-10 sticky top-0">
      <div className="flex items-center">
        <button
          onClick={onMenuClick}
          className="p-2 -ml-2 mr-2 text-gray-500 hover:text-gray-900 md:hidden focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500 rounded-md"
        >
          <Menu className="h-6 w-6" />
        </button>
        <div className="md:hidden text-xl font-bold text-primary-600">
          ClinicApp
        </div>
      </div>
      <div className="flex items-center">
        <UserMenu />
      </div>
    </header>
  );
};

export default Navbar;
