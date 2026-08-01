import React from 'react';
import LoginForm from '../../components/layout/LoginForm';

const LoginPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="mb-6 text-center">
        <h3 className="text-xl font-medium text-gray-900 ">Sign in</h3>
        <p className="text-sm text-gray-500 mt-1">Masukkan kredensial Anda untuk melanjutkan</p>
      </div>
      <LoginForm />
    </div>
  );
};

export default LoginPage;
