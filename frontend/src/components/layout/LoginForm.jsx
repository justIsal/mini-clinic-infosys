import React from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useForm } from 'react-hook-form';

import FormField from '../fragment/FormField';
import Button from '../element/Button';
import Spinner from '../element/Spinner';

import { useLogin } from '../../hooks/useLogin';
import { useAuth } from '../../hooks/useAuth';

const LoginForm = () => {
  const { register, handleSubmit } = useForm();

  const navigate = useNavigate();
  const location = useLocation();

  const { setSession } = useAuth();

  const { mutate, isPending, error } = useLogin();

  const handleLogin = (formData) => {
    mutate(formData, {
      onSuccess: (response) => {
        const { accessToken, user } = response.data;

        setSession({
          accessToken,
          user,
        });

        const redirect =
          location.state?.from?.pathname ||
          (() => {
            switch (user.role) {
              case 'Administrator':
                return '/admin/dashboard';

              case 'Petugas':
                return '/petugas/dashboard';

              case 'Dokter':
                return '/dokter/dashboard';

              default:
                return '/';
            }
          })();

        navigate(redirect, { replace: true });
      },

      onError: (err) => {
        console.log(err);
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit(handleLogin)}
      className="space-y-4 p-6 w-2/6 bg-white rounded-lg shadow-md border border-gray-100"
    >
      <FormField
        id="username"
        label="Username"
        placeholder="Masukkan username Anda"
        {...register('username', {
          required: 'Username wajib diisi',
        })}
      />

      <FormField
        id="password"
        type="password"
        label="Password"
        placeholder="Masukkan password Anda"
        {...register('password', {
          required: 'Password wajib diisi',
        })}
      />

      {error && (
        <div className="text-red-500 text-sm">
          Username atau password salah.
        </div>
      )}

      <Button
        type="submit"
        disabled={isPending}
        className="w-full mt-6 bg-blue-400 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded"
      >
        {isPending ? (
          <>
            <Spinner size="sm" className="p-1" />
            Loading...
          </>
        ) : (
          'Masuk'
        )}
      </Button>
    </form>
  );
};

export default LoginForm;