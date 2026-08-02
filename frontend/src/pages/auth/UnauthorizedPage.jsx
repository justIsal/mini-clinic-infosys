import React from 'react';
import { useNavigate } from 'react-router';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../utils/constants';
import Button from '../../components/element/Button';

const UnauthorizedPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleBack = () => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Redirect back to user's designated dashboard
    if (user.role === ROLES.DOKTER) navigate('/dokter/dashboard');
    else if (user.role === ROLES.PENJAGA_ANTRIAN) navigate('/antrian/dashboard');
    else if (user.role === ROLES.ADMINISTRATOR) navigate('/admin/dashboard');
    else navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 items-center">
      <ShieldAlert className="h-16 w-16 text-red-500 mb-4" />
      <h2 className="text-3xl font-extrabold text-gray-900">Akses Ditolak</h2>
      <p className="mt-2 text-lg text-gray-600 mb-6 text-center max-w-md">
        Maaf, Anda tidak memiliki izin (role) yang cukup untuk mengakses halaman ini.
      </p>
      <Button onClick={handleBack} variant="primary">
        Kembali ke Dashboard
      </Button>
    </div>
  );
};

export default UnauthorizedPage;
