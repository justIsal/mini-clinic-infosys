import React, { useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Trash2, Save, User, FileText, Activity, AlertCircle } from 'lucide-react';

import { medicalRecordSchema } from '../../schemas/medicalRecordSchema';
import Card, { CardBody } from '../../components/element/Card';
import Button from '../../components/element/Button';
import Label from '../../components/element/Label';
import FormField from '../../components/fragment/FormField';

import { usePatient } from '../../hooks/usePatient';
import { useMedicalRecordsByPatient, useCreateMedicalRecord } from '../../hooks/useMedicalRecord';
import { useCreatePrescription } from '../../hooks/usePrescription';

const PemeriksaanPasienById = () => {
  const { patientId } = useParams();
  const [searchParams] = useSearchParams();
  const registrationId = searchParams.get('regId');
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: patient } = usePatient(patientId);
  const { data: history = [] } = useMedicalRecordsByPatient(patientId);
  
  const createMedicalRecord = useCreateMedicalRecord();
  const createPrescription = useCreatePrescription();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(medicalRecordSchema),
    defaultValues: {
      subjectiveComplaint: '',
      objectiveBloodPressure: '',
      objectiveTemperature: '',
      objectiveWeight: '',
      objectiveHeight: '',
      assessmentDiagnosis: '',
      planTherapy: '',
      prescriptions: [{ medicineName: '', dosage: '', notes: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'prescriptions',
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const payload = {
        registrationId,
        patientId,
        subjectiveComplaint: data.subjectiveComplaint,
        objectiveBloodPressure: data.objectiveBloodPressure,
        objectiveTemperature: parseFloat(data.objectiveTemperature),
        objectiveWeight: parseFloat(data.objectiveWeight),
        objectiveHeight: parseFloat(data.objectiveHeight),
        assessmentDiagnosis: data.assessmentDiagnosis,
        planTherapy: data.planTherapy,
      };
      
      const recordRes = await createMedicalRecord.mutateAsync(payload);
      const newRecordId = recordRes.data.data.id;

      if (data.prescriptions && data.prescriptions.length > 0) {
        const validPrescriptions = data.prescriptions.filter(p => p.medicineName && p.dosage);
        for (const p of validPrescriptions) {
          await createPrescription.mutateAsync({
            medicalRecordId: newRecordId,
            medicineName: p.medicineName,
            dosage: p.dosage,
            notes: p.notes,
          });
        }
      }
      
      navigate('/dokter/dashboard');
    } catch (error) {
      console.error('Failed to save medical record', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!patient)
    return (
      <div className="p-8 text-center text-slate-500 font-medium">Pasien tidak ditemukan.</div>
    );

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)] animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="w-full lg:w-1/3 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
        <Card className="border-none shadow-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white">
          <CardBody className="p-6 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mr-4 border border-white/30 shadow-inner">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold">{patient?.name}</h2>
                <div className="text-primary-100 text-sm mt-1 flex items-center">
                  <FileText className="w-3.5 h-3.5 mr-1" />
                  RM: {patient?.noRm || patient?.medicalRecordNumber || patientId}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
              <div>
                <p className="text-primary-200 text-xs font-semibold uppercase tracking-wider mb-1">
                  Gender
                </p>
                <p className="font-medium">
                  {patient?.gender === 'L'
                    ? 'Laki-laki'
                    : patient?.gender === 'P'
                      ? 'Perempuan'
                      : patient?.gender}
                </p>
              </div>
              <div>
                <p className="text-primary-200 text-xs font-semibold uppercase tracking-wider mb-1">
                  Gol. Darah
                </p>
                <p className="font-medium">{patient?.bloodType || '-'}</p>
              </div>
              <div className="col-span-2">
                <p className="text-primary-200 text-xs font-semibold uppercase tracking-wider mb-1">
                  Kontak
                </p>
                <p className="font-medium">{patient?.phone || '-'}</p>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card className="flex-1 border-none shadow-xl bg-white/80 backdrop-blur-xl flex flex-col">
          <CardBody className="p-6 flex-1 flex flex-col overflow-hidden">
            <h2 className="font-bold text-slate-800 text-lg mb-4 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-primary-500" />
              Riwayat Medis
            </h2>

            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              {history.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-40 text-slate-400">
                  <AlertCircle className="w-8 h-8 mb-2 opacity-50" />
                  <p className="text-sm font-medium">Belum ada riwayat</p>
                </div>
              ) : (
                history.map((record) => (
                  <div
                    key={record.id}
                    className="relative pl-6 pb-6 border-l-2 border-slate-100 last:border-0 last:pb-0"
                  >
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary-100 border-2 border-primary-500"></div>
                    <p className="text-xs font-bold text-primary-600 bg-primary-50 inline-block px-2 py-1 rounded-md mb-3">
                      {new Date(record.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 shadow-sm space-y-2">
                      <div>
                        <span className="text-xs font-bold text-slate-400 w-6 inline-block">S</span>
                        <span className="text-sm font-medium text-slate-700">
                          {record.subjectiveComplaint}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-400 w-6 inline-block">O</span>
                        <span className="text-sm text-slate-600">
                          {record.objectiveBloodPressure} mmHg
                          {record.objectiveWeight ? `, ${record.objectiveWeight}kg` : ''}
                          {record.objectiveTemperature ? `, ${record.objectiveTemperature}°C` : ''}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-400 w-6 inline-block">A</span>
                        <span className="text-sm font-bold text-rose-600">
                          {record.assessmentDiagnosis}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-400 w-6 inline-block">P</span>
                        <span className="text-sm text-slate-600">{record.planTherapy}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="w-full lg:w-2/3 flex flex-col">
        <Card className="flex-1 border-none shadow-xl bg-white/80 backdrop-blur-xl flex flex-col">
          <CardBody className="p-0 flex-1 flex flex-col overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <h2 className="font-extrabold text-slate-800 text-xl tracking-tight">
                Pemeriksaan & Resep Obat
              </h2>
              <p className="text-sm font-medium text-slate-500 mt-1">
                Silakan isi hasil SOAP dan berikan resep jika diperlukan.
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                <div className="space-y-6">
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
                    <Label required className="text-slate-700 font-bold mb-2 block">
                      S (Subjective) - Keluhan
                    </Label>
                    <textarea
                      {...register('subjectiveComplaint')}
                      rows={2}
                      className="mt-1 block w-full border-slate-200 rounded-xl bg-white shadow-sm p-3 text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                      placeholder="Keluhan pasien..."
                    />
                    {errors.subjectiveComplaint && (
                      <p className="text-rose-500 text-xs mt-2 font-medium">
                        {errors.subjectiveComplaint.message}
                      </p>
                    )}
                  </div>

                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
                    <h3 className="text-sm font-bold text-slate-700 mb-4">
                      O (Objective) - Pemeriksaan Fisik
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <FormField
                        label="Tensi (mmHg)"
                        placeholder="120/80"
                        {...register('objectiveBloodPressure')}
                      />
                      <FormField
                        type="number"
                        step="0.1"
                        label="Suhu (°C)"
                        placeholder="36.5"
                        {...register('objectiveTemperature')}
                      />
                      <FormField
                        type="number"
                        step="0.1"
                        label="BB (kg)"
                        placeholder="60"
                        {...register('objectiveWeight')}
                      />
                      <FormField
                        type="number"
                        step="0.1"
                        label="TB (cm)"
                        placeholder="165"
                        {...register('objectiveHeight')}
                      />
                    </div>
                  </div>

                  <div className="bg-rose-50/50 p-5 rounded-2xl border border-rose-100 shadow-sm">
                    <Label required className="text-rose-800 font-bold mb-2 block">
                      A (Assessment) - Diagnosa
                    </Label>
                    <textarea
                      {...register('assessmentDiagnosis')}
                      rows={2}
                      className="mt-1 block w-full border-rose-200 rounded-xl bg-white shadow-sm p-3 text-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all"
                      placeholder="Diagnosa..."
                    />
                    {errors.assessmentDiagnosis && (
                      <p className="text-rose-500 text-xs mt-2 font-medium">
                        {errors.assessmentDiagnosis.message}
                      </p>
                    )}
                  </div>

                  <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100 shadow-sm">
                    <Label required className="text-blue-800 font-bold mb-2 block">
                      P (Plan) - Terapi / Tindakan
                    </Label>
                    <textarea
                      {...register('planTherapy')}
                      rows={2}
                      className="mt-1 block w-full border-blue-200 rounded-xl bg-white shadow-sm p-3 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      placeholder="Rencana terapi atau tindakan medis..."
                    />
                    {errors.planTherapy && (
                      <p className="text-rose-500 text-xs mt-2 font-medium">
                        {errors.planTherapy.message}
                      </p>
                    )}
                  </div>
                </div>

                <hr className="border-slate-100" />

                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">Resep Obat</h3>
                      <p className="text-xs font-medium text-slate-500 mt-1">
                        Tambahkan obat yang diresepkan untuk pasien
                      </p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => append({ medicineName: '', dosage: '', notes: '' })}
                      className="shadow-md"
                    >
                      <Plus className="w-4 h-4 mr-1.5" /> Tambah Obat
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {fields.map((field, index) => (
                      <div
                        key={field.id}
                        className="flex flex-col sm:flex-row gap-3 items-start bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-sm group"
                      >
                        <div className="flex-1 w-full">
                          <Label className="text-xs mb-1">Nama Obat</Label>
                          <input
                            {...register(`prescriptions.${index}.medicineName`)}
                            placeholder="Contoh: Paracetamol 500mg"
                            className="block w-full text-sm border-slate-200 rounded-lg bg-white p-2.5 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                          />
                          {errors?.prescriptions?.[index]?.medicineName && (
                            <p className="text-rose-500 text-xs mt-1 font-medium">
                              {errors.prescriptions[index].medicineName.message}
                            </p>
                          )}
                        </div>
                        <div className="w-full sm:w-32">
                          <Label className="text-xs mb-1">Dosis</Label>
                          <input
                            {...register(`prescriptions.${index}.dosage`)}
                            placeholder="3 x 1"
                            className="block w-full text-sm border-slate-200 rounded-lg bg-white p-2.5 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                          />
                          {errors?.prescriptions?.[index]?.dosage && (
                            <p className="text-rose-500 text-xs mt-1 font-medium">
                              {errors.prescriptions[index].dosage.message}
                            </p>
                          )}
                        </div>
                        <div className="flex-1 w-full">
                          <Label className="text-xs mb-1">Catatan Tambahan</Label>
                          <div className="flex gap-2">
                            <input
                              {...register(`prescriptions.${index}.notes`)}
                              placeholder="Sesudah makan"
                              className="block w-full text-sm border-slate-200 rounded-lg bg-white p-2.5 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                            />
                            <button
                              type="button"
                              onClick={() => remove(index)}
                              className="p-2.5 text-rose-500 bg-rose-50 hover:bg-rose-100 hover:text-rose-700 rounded-lg transition-colors border border-rose-100 self-end"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                    {fields.length === 0 && (
                      <div className="text-center p-8 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                        <p className="text-sm font-medium text-slate-500">
                          Belum ada obat yang diresepkan.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-6 mt-8 border-t border-slate-100 flex justify-end">
                  <Button
                    type="submit"
                    isLoading={isSubmitting}
                    size="lg"
                    className="shadow-lg hover:shadow-xl w-full sm:w-auto"
                  >
                    <Save className="w-5 h-5 mr-2" /> Simpan & Selesaikan Pemeriksaan
                  </Button>
                </div>
              </form>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};

export default PemeriksaanPasienById;
