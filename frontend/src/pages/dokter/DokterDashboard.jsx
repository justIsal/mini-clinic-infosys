import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../hooks/useAuth';
import Card, { CardBody } from '../../components/element/Card';
import Button from '../../components/element/Button';
import { Stethoscope, User, Activity, Clock } from 'lucide-react';
import { dummyRegistrations } from '../../dummyData/registrations';
import { dummyPatients } from '../../dummyData/patients';
import Pagination from '../../components/fragment/Pagination';
import TableSkeleton from '../../components/fragment/TableSkeleton';

const DokterDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const itemsPerPage = 5;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Asumsi: user.id menyimpan ID dokter, default 'u2' for dummy testing
  const doctorId = user?.id || 'u2'; 
  
  const myQueues = dummyRegistrations
    .filter(q => q.doctorId === doctorId && (q.status === 'MENUNGGU' || q.status === 'DIPERIKSA'))
    .map(q => ({
      ...q,
      patient: dummyPatients.find(p => p.id === q.patientId)
    }));

  const totalPages = Math.ceil(myQueues.length / itemsPerPage);
  const currentData = myQueues.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Dashboard Dokter</h1>
        <p className="text-sm font-medium text-slate-500 mt-1">Selamat datang kembali, dr. {user?.name || 'Dokter'}</p>
      </div>

      <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl">
        <CardBody className="p-0">
          <div className="p-6 border-b border-slate-100 bg-white/50">
            <h2 className="text-lg font-bold text-slate-800 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-primary-500" />
              Antrean Pasien Saya (My Queue)
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            {isLoading ? (
              <TableSkeleton rows={5} columns={4} />
            ) : (
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">No. Antrean & Pasien</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Keluhan Awal</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody className="bg-white/40 divide-y divide-slate-100">
                  {currentData.length === 0 ? (
                    <tr><td colSpan="4" className="px-6 py-12 text-center text-slate-500 font-medium">
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-3">
                          <Clock className="w-8 h-8 text-slate-300" />
                        </div>
                        Tidak ada pasien di antrean saat ini
                      </div>
                    </td></tr>
                  ) : currentData.map((q) => (
                    <tr key={q.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-primary-50 flex flex-col items-center justify-center text-primary-700 shadow-sm border border-primary-100/50">
                            <span className="text-xs font-semibold opacity-70">No</span>
                            <span className="text-sm font-bold">{q.queueNumber.split('-')[1]}</span>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-bold text-slate-800">{q.patient?.name || 'Unknown Patient'}</div>
                            <div className="text-xs font-medium text-slate-500 flex items-center mt-1">
                              <User className="w-3 h-3 mr-1" />
                              {q.patient?.noRm || q.patientId}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-medium text-slate-600 line-clamp-2">{q.initialComplaint}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                          q.status === 'DIPERIKSA' 
                            ? 'bg-blue-50 text-blue-700 border border-blue-200/50' 
                            : 'bg-amber-50 text-amber-700 border border-amber-200/50'
                        }`}>
                          {q.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button 
                          size="sm" 
                          onClick={() => navigate(`/dokter/pemeriksaan/${q.patientId}?regId=${q.id}`)}
                          className="shadow-md hover:shadow-lg transition-all"
                        >
                          <Stethoscope className="w-4 h-4 mr-2" /> 
                          {q.status === 'DIPERIKSA' ? 'Lanjut Periksa' : 'Periksa'}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {!isLoading && myQueues.length > 0 && (
            <div className="p-4 border-t border-slate-100 bg-white/50">
              <Pagination 
                currentPage={currentPage} 
                totalPages={totalPages} 
                onPageChange={setCurrentPage} 
              />
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
};

export default DokterDashboard;
