import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/atoms/Button';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 items-center">
      <h1 className="text-9xl font-extrabold text-primary-200">404</h1>
      <h2 className="text-3xl font-bold text-gray-900 mt-4">Halaman Tidak Ditemukan</h2>
      <p className="mt-2 text-lg text-gray-600 mb-6">
        Halaman yang Anda cari tidak ada atau telah dipindahkan.
      </p>
      <Button onClick={() => navigate(-1)} variant="outline">
        Kembali ke Halaman Sebelumnya
      </Button>
    </div>
  );
};

export default NotFoundPage;
