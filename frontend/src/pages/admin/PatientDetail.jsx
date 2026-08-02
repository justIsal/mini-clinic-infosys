import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, User, MapPin, Phone, Calendar, Heart, FileText, AlertTriangle, Syringe, Trash2, Edit } from 'lucide-react';
import Card, { CardBody } from '../../components/element/Card';
import Button from '../../components/element/Button';
import Badge from '../../components/element/Badge';
import Skeleton from '../../components/element/Skeleton';
import { dummyPatients } from '../../dummyData/patients';

const PatientDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch
    const timer = setTimeout(() => {
      const foundPatient = dummyPatients.find(p => p.id === id);
      setPatient(foundPatient);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [id]);

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center space-x-4">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div>
            <Skeleton className="h-8 w-64 mb-2" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>
        <Card className="border-none shadow-xl bg-white/80"><CardBody><Skeleton className="h-64 w-full" /></CardBody></Card>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-700">Pasien Tidak Ditemukan</h2>
        <Button className="mt-4" onClick={() => navigate(-1)}>Kembali</Button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 bg-white rounded-full shadow-sm hover:bg-slate-50 text-slate-500 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Detail Pasien</h1>
            <p className="text-sm font-medium text-slate-500 mt-1">Rekam medis No: {patient.medicalRecordNumber}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="shadow-sm">
            <Edit className="w-4 h-4 mr-2" /> Edit
          </Button>
          <Button variant="outline" className="text-rose-600 border-rose-200 hover:bg-rose-50 shadow-sm">
            <Trash2 className="w-4 h-4 mr-2" /> Hapus
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Patient Info */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl h-full">
            <CardBody className="p-0 flex flex-col h-full">
              <div className="p-6 bg-gradient-to-br from-primary-50 to-white flex flex-col items-center text-center border-b border-slate-100">
                <div className="w-24 h-24 rounded-full bg-primary-100 flex items-center justify-center border-4 border-white shadow-lg mb-4">
                  <User className="w-12 h-12 text-primary-500" />
                </div>
                <h2 className="text-xl font-bold text-slate-800 mb-1">{patient.name}</h2>
                <Badge variant="primary" className="mb-2">RM: {patient.medicalRecordNumber}</Badge>
                <p className="text-sm text-slate-500 font-medium">NIK: {patient.nik}</p>
              </div>
              
              <div className="p-6 space-y-4 flex-1">
                <div className="flex items-start">
                  <Calendar className="w-5 h-5 text-slate-400 mr-3 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Tanggal Lahir / Umur</p>
                    <p className="text-sm font-bold text-slate-800">{patient.birthDate} ({patient.age} tahun)</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <User className="w-5 h-5 text-slate-400 mr-3 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Jenis Kelamin</p>
                    <p className="text-sm font-bold text-slate-800">{patient.gender}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-slate-400 mr-3 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Alamat Lengkap</p>
                    <p className="text-sm font-bold text-slate-800 leading-relaxed">{patient.address}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="w-5 h-5 text-slate-400 mr-3 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">No. Telepon / WhatsApp</p>
                    <p className="text-sm font-bold text-slate-800">{patient.phone || '-'}</p>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Right Column - Medical Summary & History */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl">
            <CardBody>
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <Heart className="w-5 h-5 mr-2 text-rose-500" /> Ringkasan Medis
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-100">
                  <h4 className="text-xs font-bold text-orange-600 uppercase tracking-wider mb-2 flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-1" /> Alergi
                  </h4>
                  <p className="text-sm font-medium text-slate-700">
                    {patient.allergies?.length > 0 ? patient.allergies.join(', ') : 'Tidak ada riwayat alergi yang tercatat.'}
                  </p>
                </div>
                <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                  <h4 className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2 flex items-center">
                    <Syringe className="w-4 h-4 mr-1" /> Golongan Darah
                  </h4>
                  <p className="text-sm font-medium text-slate-700">
                    {patient.bloodType || 'Belum diketahui'}
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl">
            <CardBody className="p-0">
              <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="text-lg font-bold text-slate-800 flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-primary-500" /> Riwayat Kunjungan & Pemeriksaan
                </h3>
              </div>
              <div className="p-6">
                <div className="text-center py-10 bg-slate-50 rounded-xl border border-slate-100 border-dashed">
                  <FileText className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm font-medium text-slate-500">Belum ada riwayat kunjungan.</p>
                  <Button variant="outline" className="mt-4 shadow-sm">
                    Buat Kunjungan Baru
                  </Button>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PatientDetail;
