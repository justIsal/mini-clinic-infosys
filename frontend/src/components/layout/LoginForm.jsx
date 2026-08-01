import React from 'react';
import FormField from '../fragment/FormField';
import Button from '../element/Button';
import Alert from '../element/Alert';

const LoginForm = () => {
  return (
    <form className="space-y-4 p-6 w-2/6 bg-white rounded-lg shadow-md border border-gray-100">
      <FormField id="username" label="Username" placeholder="Masukkan username Anda" />

      <FormField
        id="password"
        type="password"
        label="Password"
        placeholder="Masukkan password Anda"
      />

      <Button
        type="submit"
        className="w-full mt-6 bg-blue-400 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded"
      >
        Masuk
      </Button>
    </form>
  );
};

export default LoginForm;
