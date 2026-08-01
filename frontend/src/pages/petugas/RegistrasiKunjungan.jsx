import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Stethoscope, User, Calendar, CreditCard, Activity } from 'lucide-react';

import { registrationSchema } from '../../schemas/registrationSchema';
import Button from '../../components/element/Button';
import Card, { CardBody } from '../../components/element/Card';
import Alert from '../../components/element/Alert';
import Label from '../../components/element/Label';

import { dummyPatients } from '../../dummyData/patients';
import { dummyUsers } from '../../dummyData/users';

const RegistrasiKunjungan = () => {
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const doctors = dummyUsers.filter((u) => u.role === 'DOKTER');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      patientId: '',
      doctorId: '',
      poli: '',
      visitDate: new Date().toISOString().split('T')[0],
      paymentMethod: '',
      initialComplaint: '',
    },
  });

  const onSubmit = () => {
    setIsSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessMsg(
        `Pendaftaran berhasil! Nomor Antrean: A-${Math.floor(Math.random() * 100)
          .toString()
          .padStart(3, '0')}`,
      );
      reset();
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
          Registrasi Kunjungan 1 Pintu
        </h1>
        <p className="text-sm font-medium text-slate-500 mt-1">
          Daftarkan pasien untuk mendapatkan nomor antrean pemeriksaan.
        </p>
      </div>

      {successMsg && (
        <Alert variant="success" className="shadow-md">
          {successMsg}
        </Alert>
      )}
      {errorMsg && (
        <Alert variant="error" className="shadow-md">
          {errorMsg}
        </Alert>
      )}

      <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl">
        <CardBody className="p-0">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-800 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-primary-500" />
              Form Pendaftaran Antrean
            </h2>
          </div>

          <div className="p-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
                <Label required className="text-slate-700 font-bold mb-2 flex items-center">
                  <User className="w-4 h-4 mr-1.5 text-primary-500" /> Pilih Pasien
                </Label>
                <select
                  {...register('patientId')}
                  className="mt-1 block w-full pl-3 pr-10 py-3 text-base border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 sm:text-sm rounded-xl border bg-white shadow-sm transition-all"
                >
                  <option value="">-- Pilih Pasien Lama (Cari NIK/Nama) --</option>
                  {dummyPatients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nik} - {p.name}
                    </option>
                  ))}
                </select>
                {errors.patientId && (
                  <p className="mt-2 text-sm text-rose-500 font-medium">
                    {errors.patientId.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <Label required className="text-slate-700 font-bold mb-2 flex items-center">
                    <Activity className="w-4 h-4 mr-1.5 text-primary-500" /> Poli Tujuan
                  </Label>
                  <select
                    {...register('poli')}
                    className="mt-1 block w-full pl-3 pr-10 py-3 text-base border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 sm:text-sm rounded-xl border bg-white shadow-sm transition-all"
                  >
                    <option value="">-- Pilih Poli --</option>
                    <option value="Poli Umum">Poli Umum</option>
                    <option value="Poli Gigi">Poli Gigi</option>
                  </select>
                  {errors.poli && (
                    <p className="mt-2 text-sm text-rose-500 font-medium">{errors.poli.message}</p>
                  )}
                </div>

                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <Label required className="text-slate-700 font-bold mb-2 flex items-center">
                    <Stethoscope className="w-4 h-4 mr-1.5 text-primary-500" /> Dokter Spesialis
                  </Label>
                  <select
                    {...register('doctorId')}
                    className="mt-1 block w-full pl-3 pr-10 py-3 text-base border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 sm:text-sm rounded-xl border bg-white shadow-sm transition-all"
                  >
                    <option value="">-- Pilih Dokter --</option>
                    {doctors.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                  {errors.doctorId && (
                    <p className="mt-2 text-sm text-rose-500 font-medium">
                      {errors.doctorId.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <Label required className="text-slate-700 font-bold mb-2 flex items-center">
                    <Calendar className="w-4 h-4 mr-1.5 text-primary-500" /> Tanggal Kunjungan
                  </Label>
                  <input
                    type="date"
                    {...register('visitDate')}
                    className="mt-1 block w-full pl-3 pr-10 py-3 text-base border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 sm:text-sm rounded-xl border bg-white shadow-sm transition-all"
                  />
                  {errors.visitDate && (
                    <p className="mt-2 text-sm text-rose-500 font-medium">
                      {errors.visitDate.message}
                    </p>
                  )}
                </div>

                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <Label required className="text-slate-700 font-bold mb-2 flex items-center">
                    <CreditCard className="w-4 h-4 mr-1.5 text-primary-500" /> Metode Pembayaran
                  </Label>
                  <select
                    {...register('paymentMethod')}
                    className="mt-1 block w-full pl-3 pr-10 py-3 text-base border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 sm:text-sm rounded-xl border bg-white shadow-sm transition-all"
                  >
                    <option value="">-- Pilih Metode --</option>
                    <option value="Umum">Umum / Mandiri</option>
                    <option value="BPJS">BPJS Kesehatan</option>
                    <option value="Asuransi">Asuransi Lain</option>
                  </select>
                  {errors.paymentMethod && (
                    <p className="mt-2 text-sm text-rose-500 font-medium">
                      {errors.paymentMethod.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
                <Label required className="text-slate-700 font-bold mb-2 block">
                  Keluhan Awal
                </Label>
                <textarea
                  {...register('initialComplaint')}
                  rows={3}
                  className="mt-1 block w-full rounded-xl border-slate-200 shadow-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 sm:text-sm border p-3 transition-all bg-white"
                  placeholder="Tuliskan keluhan pasien secara singkat..."
                />
                {errors.initialComplaint && (
                  <p className="mt-2 text-sm text-rose-500 font-medium">
                    {errors.initialComplaint.message}
                  </p>
                )}
              </div>

              <div className="pt-6 border-t border-slate-100 text-right">
                <Button
                  type="submit"
                  isLoading={isSubmitting}
                  size="lg"
                  className="shadow-lg hover:shadow-xl w-full sm:w-auto"
                >
                  Daftarkan Pasien
                </Button>
              </div>
            </form>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default RegistrasiKunjungan;
