import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../hooks/useAuth';
import Card, { CardBody } from '../../components/element/Card';
import Button from '../../components/element/Button';
import { Users, Search, Eye, Clock, User } from 'lucide-react';
import { useTodayQueues } from '../../hooks/useQueue';
import Pagination from '../../components/fragment/Pagination';
import TableSkeleton from '../../components/fragment/TableSkeleton';

const SemuaPasienHariIni = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 10;

  const { data: allQueues = [], isLoading } = useTodayQueues();

  const doctorId = user?.id;

  const myAllQueues = useMemo(() => {
    let filtered = allQueues.filter(q => q.doctorId === doctorId);

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        q =>
          q.patient?.name?.toLowerCase().includes(query) ||
          q.patient?.noRm?.toLowerCase().includes(query) ||
          q.patient?.medicalRecordNumber?.toLowerCase().includes(query) ||
          q.queueNumber?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [allQueues, doctorId, searchQuery]);

  const totalPages = Math.ceil(myAllQueues.length / itemsPerPage);
  const currentData = myAllQueues.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Semua Pasien Hari Ini</h1>
          <p className="text-sm font-medium text-slate-500 mt-1">Daftar seluruh pasien yang dijadwalkan untuk Anda hari ini.</p>
        </div>
        
        <div className="relative w-full sm:w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 sm:text-sm transition-all shadow-sm"
            placeholder="Cari nama, RM, no antrean..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl">
        <CardBody className="p-0">
          <div className="p-6 border-b border-slate-100 bg-white/50">
            <h2 className="text-lg font-bold text-slate-800 flex items-center">
              <Users className="w-5 h-5 mr-2 text-primary-500" />
              Daftar Pasien
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            {isLoading ? (
              <TableSkeleton rows={5} columns={5} />
            ) : (
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">No. Antrean & Pasien</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Keluhan Awal</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Waktu Daftar</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody className="bg-white/40 divide-y divide-slate-100">
                  {currentData.length === 0 ? (
                    <tr><td colSpan="5" className="px-6 py-12 text-center text-slate-500 font-medium">
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-3">
                          <Clock className="w-8 h-8 text-slate-300" />
                        </div>
                        {searchQuery ? 'Pasien tidak ditemukan' : 'Tidak ada pasien untuk Anda hari ini.'}
                      </div>
                    </td></tr>
                  ) : currentData.map((q) => (
                    <tr key={q.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className={`flex-shrink-0 h-10 w-10 rounded-xl flex items-center justify-center font-bold text-sm shadow-sm ${
                            q.status === 'Selesai' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                            q.status === 'Batal' || q.status === 'Dilewati' ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                            'bg-primary-50 text-primary-700 border border-primary-100/50'
                          }`}>
                            {q.queueNumber.split('-')[1]}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-bold text-slate-800">{q.patient?.name || 'Unknown'}</div>
                            <div className="text-xs font-medium text-slate-500 flex items-center mt-1">
                              <User className="w-3 h-3 mr-1" />
                              {q.patient?.medicalRecordNumber || q.patient?.noRm || q.patientId}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-medium text-slate-600 line-clamp-2">{q.initialComplaint || '-'}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-medium text-slate-600">
                          {new Date(q.createdAt || q.visitDate).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                          q.status === 'Selesai' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/50' :
                          q.status === 'Pemeriksaan' ? 'bg-blue-50 text-blue-700 border border-blue-200/50' :
                          q.status === 'Batal' || q.status === 'Dilewati' ? 'bg-rose-50 text-rose-700 border border-rose-200/50' :
                          'bg-amber-50 text-amber-700 border border-amber-200/50'
                        }`}>
                          {q.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button 
                          variant="outline"
                          size="sm" 
                          onClick={() => navigate(`/dokter/pasien/${q.patientId}`)}
                          className="shadow-sm"
                        >
                          <Eye className="w-4 h-4 mr-2" /> Detail
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {!isLoading && myAllQueues.length > 0 && (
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

export default SemuaPasienHariIni;
