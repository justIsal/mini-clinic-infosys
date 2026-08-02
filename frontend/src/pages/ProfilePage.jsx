import React from 'react';
import Card, { CardBody } from '../components/element/Card';
import Button from '../components/element/Button';
import { User, Mail, Shield, Building, Phone, Save, Camera } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const ProfilePage = () => {
  const { user } = useAuth();

  const displayUser = user || {
    name: 'Administrator',
    email: 'admin@klinik.com',
    role: 'ADMINISTRATOR',
    phone: '081234567890',
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Profil Pengguna</h1>
        <p className="text-sm font-medium text-slate-500 mt-1">
          Kelola informasi pribadi dan pengaturan akun Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card Sidebar */}
        <Card className="md:col-span-1 border-none shadow-xl bg-white/80 backdrop-blur-xl h-fit">
          <CardBody className="flex flex-col items-center text-center p-6">
            <div className="relative mb-4 group">
              <div className="w-32 h-32 rounded-full bg-primary-100 flex items-center justify-center border-4 border-white shadow-lg overflow-hidden">
                <User className="w-16 h-16 text-primary-500" />
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-slate-900 text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <h2 className="text-xl font-bold text-slate-800">{displayUser.name}</h2>
            <div className="flex items-center text-sm font-medium text-primary-600 mt-1 bg-primary-50 px-3 py-1 rounded-full">
              <Shield className="w-3.5 h-3.5 mr-1" />
              {displayUser.role}
            </div>
          </CardBody>
        </Card>

        {/* Profile Details Form */}
        <Card className="md:col-span-2 border-none shadow-xl bg-white/80 backdrop-blur-xl">
          <CardBody className="p-0">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-lg font-bold text-slate-800">Informasi Pribadi</h3>
            </div>

            <form className="p-6 space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center">
                    <User className="w-4 h-4 mr-2 text-slate-400" /> Nama Lengkap
                  </label>
                  <input
                    type="text"
                    defaultValue={displayUser.name}
                    className="block w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center">
                    <Mail className="w-4 h-4 mr-2 text-slate-400" /> Alamat Email
                  </label>
                  <input
                    type="email"
                    defaultValue={displayUser.email}
                    className="block w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center">
                    <Phone className="w-4 h-4 mr-2 text-slate-400" /> Nomor Telepon
                  </label>
                  <input
                    type="tel"
                    defaultValue={displayUser.phone || ''}
                    className="block w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center">
                    <Building className="w-4 h-4 mr-2 text-slate-400" /> Cabang / Klinik
                  </label>
                  <input
                    type="text"
                    disabled
                    defaultValue="Klinik Pusat"
                    className="block w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-100 text-slate-500 cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-end">
                <Button type="submit" className="flex items-center shadow-lg hover:shadow-xl">
                  <Save className="w-4 h-4 mr-2" /> Simpan Perubahan
                </Button>
              </div>
            </form>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};

export default ProfilePage;
