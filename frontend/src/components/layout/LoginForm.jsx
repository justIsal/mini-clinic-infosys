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

      <Button type="submit" className="w-full mt-6 bg-green-400 hover:bg-green-500 text-white font-bold py-2 px-4 rounded">
        Masuk
      </Button>

      <div className="mt-4 text-sm text-gray-500 p-4 bg-gray-50 rounded-lg">
        <p className="font-semibold mb-2">Kredensial Demo:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Dokter:</strong> dokter / password123
          </li>
          <li>
            <strong>Antrian:</strong> antrian / password123
          </li>
          <li>
            <strong>Admin:</strong> admin / password123
          </li>
        </ul>
      </div>
    </form>
  );
};

export default LoginForm;
