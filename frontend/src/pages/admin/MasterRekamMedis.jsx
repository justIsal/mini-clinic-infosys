import React, { useState, useEffect } from 'react';
import Card, { CardBody } from '../../components/element/Card';
import Button from '../../components/element/Button';
import { Search, FileText, Calendar, User, Activity, Eye } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useAllMedicalRecords } from '../../hooks/useMedicalRecord';
import Pagination from '../../components/fragment/Pagination';
import TableSkeleton from '../../components/fragment/TableSkeleton';

const MasterRekamMedis = () => {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();
  const itemsPerPage = 5;

  const { data: medicalRecords = [], isLoading } = useAllMedicalRecords();

  const filteredRecords = medicalRecords.filter(
    (r) =>
      r.patient?.medicalRecordNumber?.toLowerCase().includes(search.toLowerCase()) ||
      r.patient?.name?.toLowerCase().includes(search.toLowerCase()) ||
      r.assessmentDiagnosis?.toLowerCase().includes(search.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredRecords.length / itemsPerPage);
  const currentData = filteredRecords.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
            Master Data Rekam Medis (Audit)
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Halaman ini bersifat read-only. Administrator hanya berhak melihat rekam medis untuk
            keperluan audit data silang.
          </p>
        </div>
      </div>

      <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl">
        <CardBody className="p-0">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white/50">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                className="block w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                placeholder="Cari ID Pasien atau Diagnosa..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            {isLoading ? (
              <TableSkeleton rows={5} columns={4} />
            ) : (
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Tanggal & Pasien
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Diagnosa (A)
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Terapi (P)
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white/40 divide-y divide-slate-100">
                  {currentData.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="px-6 py-8 text-center text-slate-500 font-medium">
                        Tidak ada riwayat rekam medis yang sesuai pencarian
                      </td>
                    </tr>
                  ) : (
                    currentData.map((r) => (
                      <tr key={r.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shadow-sm border border-slate-200">
                              <FileText className="w-5 h-5" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-bold text-slate-800 flex items-center">
                                <Calendar className="w-3.5 h-3.5 mr-1 text-primary-500" />
                                {new Date(r.createdAt || r.registration?.visitDate).toLocaleDateString('id-ID', {
                                  day: 'numeric',
                                  month: 'long',
                                  year: 'numeric',
                                })}
                              </div>
                              <div className="text-xs font-medium text-slate-500 flex flex-col mt-1">
                                <span className="flex items-center"><User className="w-3 h-3 mr-1" /> {r.patient?.name || 'Pasien Tidak Diketahui'}</span>
                                <span className="text-slate-400 mt-0.5">RM: {r.patient?.medicalRecordNumber || '-'}</span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-start">
                            <Activity className="w-4 h-4 mr-2 text-rose-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm font-bold text-slate-700">
                              {r.assessmentDiagnosis}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-600">
                          <div className="line-clamp-2">{r.planTherapy || '-'}</div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-primary-600 border-primary-200 hover:bg-primary-50 rounded-lg shadow-sm"
                            onClick={() => navigate(`/admin/rekam-medis/${r.id}`)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>

          {!isLoading && filteredRecords.length > 0 && (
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

export default MasterRekamMedis;
