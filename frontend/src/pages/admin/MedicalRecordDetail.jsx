import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, User, Calendar, Activity, HeartPulse, Clock, Stethoscope, FilePlus } from 'lucide-react';
import Card, { CardBody } from '../../components/element/Card';
import Button from '../../components/element/Button';
import Badge from '../../components/element/Badge';
import Skeleton from '../../components/element/Skeleton';
import { dummyMedicalRecords } from '../../dummyData/medicalRecords';
import { dummyPatients } from '../../dummyData/patients';

const MedicalRecordDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [record, setRecord] = useState(null);
  const [patient, setPatient] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch
    const timer = setTimeout(() => {
      const foundRecord = dummyMedicalRecords.find(r => r.id === id);
      if (foundRecord) {
        const foundPatient = dummyPatients.find(p => p.id === foundRecord.patientId);
        setPatient(foundPatient);
      }
      setRecord(foundRecord);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [id]);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center space-x-4">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div>
            <Skeleton className="h-8 w-64 mb-2" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>
        <Card className="border-none shadow-xl bg-white/80"><CardBody><Skeleton className="h-96 w-full" /></CardBody></Card>
      </div>
    );
  }

  if (!record) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-700">Rekam Medis Tidak Ditemukan</h2>
        <Button className="mt-4" onClick={() => navigate(-1)}>Kembali</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 bg-white rounded-full shadow-sm hover:bg-slate-50 text-slate-500 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Detail Rekam Medis</h1>
            <p className="text-sm font-medium text-slate-500 mt-1">ID Audit: {record.id}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Patient Summary Card */}
        <div className="md:col-span-1 space-y-6">
          <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl h-full">
            <CardBody className="p-0 flex flex-col h-full">
              <div className="p-6 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800 flex items-center">
                  <User className="w-4 h-4 mr-2 text-primary-500" /> Info Pasien
                </h3>
              </div>
              <div className="p-6 space-y-4">
                {patient ? (
                  <>
                    <div>
                      <p className="text-xs font-medium text-slate-500">Nama Pasien</p>
                      <p className="text-sm font-bold text-slate-800">{patient.name}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">No. Rekam Medis</p>
                      <Badge variant="primary" className="mt-1">{patient.medicalRecordNumber}</Badge>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">Umur</p>
                      <p className="text-sm font-bold text-slate-800">{patient.age} tahun</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">Golongan Darah</p>
                      <p className="text-sm font-bold text-slate-800">{patient.bloodType || '-'}</p>
                    </div>
                    <div className="pt-4 border-t border-slate-100">
                      <Button variant="outline" className="w-full text-xs shadow-sm" onClick={() => navigate(`/admin/pasien/${patient.id}`)}>
                        Lihat Profil Lengkap
                      </Button>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-slate-500 italic">Data pasien tidak tersedia.</p>
                )}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Medical Record Details */}
        <div className="md:col-span-2 space-y-6">
          <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl">
            <CardBody className="p-0">
              <div className="p-6 bg-gradient-to-r from-primary-50 to-white border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-primary-500 shadow-sm border border-slate-200">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">Pemeriksaan Dokter</h3>
                    <p className="text-sm font-medium text-slate-500 flex items-center">
                      <Clock className="w-3 h-3 mr-1" /> {new Date(record.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                </div>
                <Badge variant="success" className="shadow-sm">Selesai</Badge>
              </div>

              <div className="p-6 space-y-8">
                {/* SOAP: Subjective */}
                <div>
                  <h4 className="text-xs font-bold text-primary-600 uppercase tracking-wider mb-3 flex items-center">
                    <User className="w-4 h-4 mr-1.5" /> S - Subjektif (Keluhan)
                  </h4>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-sm font-medium text-slate-700 leading-relaxed">
                      {record.subjectiveComplaint}
                    </p>
                  </div>
                </div>

                {/* SOAP: Objective */}
                <div>
                  <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-3 flex items-center">
                    <HeartPulse className="w-4 h-4 mr-1.5" /> O - Objektif (Pemeriksaan Fisik)
                  </h4>
                  <div className="bg-emerald-50/30 p-4 rounded-xl border border-emerald-100">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                      <div className="bg-white p-3 rounded-lg border border-emerald-100 shadow-sm">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Tekanan Darah</p>
                        <p className="text-sm font-bold text-slate-800 mt-0.5">{record.objectivePhysical?.bloodPressure || '120/80 mmHg'}</p>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-emerald-100 shadow-sm">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Suhu</p>
                        <p className="text-sm font-bold text-slate-800 mt-0.5">{record.objectivePhysical?.temperature || '36.5 °C'}</p>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-emerald-100 shadow-sm">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Detak Jantung</p>
                        <p className="text-sm font-bold text-slate-800 mt-0.5">{record.objectivePhysical?.heartRate || '80 bpm'}</p>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-emerald-100 shadow-sm">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Berat Badan</p>
                        <p className="text-sm font-bold text-slate-800 mt-0.5">{record.objectivePhysical?.weight || '65 kg'}</p>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-slate-700 leading-relaxed border-t border-emerald-100 pt-3">
                      {record.objectivePhysical?.notes || 'Pasien tampak sakit sedang. Kesadaran compos mentis.'}
                    </p>
                  </div>
                </div>

                {/* SOAP: Assessment */}
                <div>
                  <h4 className="text-xs font-bold text-rose-600 uppercase tracking-wider mb-3 flex items-center">
                    <Activity className="w-4 h-4 mr-1.5" /> A - Assessment (Diagnosa)
                  </h4>
                  <div className="bg-rose-50/50 p-4 rounded-xl border border-rose-100 flex items-start">
                    <Stethoscope className="w-5 h-5 text-rose-400 mr-3 mt-0.5" />
                    <p className="text-base font-bold text-rose-900 leading-relaxed">
                      {record.assessmentDiagnosis}
                    </p>
                  </div>
                </div>

                {/* SOAP: Plan */}
                <div>
                  <h4 className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-3 flex items-center">
                    <FilePlus className="w-4 h-4 mr-1.5" /> P - Plan (Terapi & Tindakan)
                  </h4>
                  <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                    <p className="text-sm font-medium text-slate-700 leading-relaxed whitespace-pre-wrap">
                      {record.planTherapy}
                    </p>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default MedicalRecordDetail;
