import React from 'react';
import LoginForm from '../../components/layout/LoginForm';

const LoginPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[url('assets/background_hospital.png')] bg-cover bg-center h-64 w-full bg-no-repeat relative">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="w-full flex flex-col justify-center items-center relative z-10">
        <h3 className="text-4xl font-bold text-gray-200 ">Log in</h3>
        <p className="text-sm text-gray-200 mt-1 mb-5">
          Masukkan kredensial Anda untuk melanjutkan
        </p>
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
