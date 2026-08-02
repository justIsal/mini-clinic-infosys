import React, { useEffect, useState } from 'react';
import { User, Shield, Save, Camera, Stethoscope } from 'lucide-react';

import Card, { CardBody } from '../components/element/Card';
import Button from '../components/element/Button';
import Spinner from '../components/element/Spinner';
import Skeleton from '../components/element/Skeleton';

import { useProfile, useUpdateProfile } from '../hooks/useProfile';

const ProfilePage = () => {
  const { data, isLoading } = useProfile();
  const { mutate, isPending } = useUpdateProfile();

  const [formData, setFormData] = useState({
    name: '',
    username: '',
    role: '',
    specialization: '',
  });

  useEffect(() => {
    if (data?.data) {
      setFormData({
        name: data.data.name || '',
        username: data.data.username || '',
        role: data.data.role || '',
        specialization: data.data.specialization || '',
      });
    }
  }, [data]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    mutate({
      id: data.data.id,
      data: {
        name: formData.name,
      },
    });
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Skeleton className="h-10 w-60" />
        <Skeleton className="h-96 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">Profil Saya</h1>

        <p className="text-sm text-slate-500 mt-1">Kelola informasi akun Anda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl">
          <CardBody className="flex flex-col items-center text-center">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-primary-100 flex items-center justify-center border-4 border-white shadow-lg">
                <User className="w-16 h-16 text-primary-500" />
              </div>

              <button
                type="button"
                className="absolute bottom-0 right-0 p-2 rounded-full bg-primary-500 text-white"
              >
                <Camera size={16} />
              </button>
            </div>

            <h2 className="mt-5 text-xl font-bold">{formData.name}</h2>

            <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-600">
              <Shield size={14} className="mr-1" />

              {formData.role}
            </div>
          </CardBody>
        </Card>

        <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl">
          <CardBody>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block mb-2 text-sm font-semibold">Nama Lengkap</label>

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 p-3"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold">Username</label>

                <input
                  disabled
                  value={formData.username}
                  className="w-full rounded-xl border border-slate-200 p-3 bg-slate-100"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold">Role</label>

                <input
                  disabled
                  value={formData.role}
                  className="w-full rounded-xl border border-slate-200 p-3 bg-slate-100"
                />
              </div>

              {formData.role === 'Dokter' && (
                <div>
                  <label className=" mb-2 text-sm font-semibold flex items-center">
                    <Stethoscope size={16} className="mr-2" />
                    Spesialisasi
                  </label>

                  <input
                    disabled
                    value={formData.specialization}
                    className="w-full rounded-xl border border-slate-200 p-3 bg-slate-100"
                  />
                </div>
              )}

              <div className="flex justify-end">
                <Button type="submit" disabled={isPending}>
                  {isPending ? (
                    <>
                      <Spinner size="sm" className="mr-2" />
                      Menyimpan...
                    </>
                  ) : (
                    <>
                      <Save size={16} className="mr-2" />
                      Simpan Perubahan
                    </>
                  )}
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
