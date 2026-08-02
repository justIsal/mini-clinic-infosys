import React, { useState } from 'react';
import Card, { CardBody } from '../../components/element/Card';
import Button from '../../components/element/Button';
import { Search, AlertTriangle, FileText, User, Eye } from 'lucide-react';
import { useNavigate } from 'react-router';
import Pagination from '../../components/fragment/Pagination';
import TableSkeleton from '../../components/fragment/TableSkeleton';
import { useDeletePatient, usePatients } from '../../hooks/usePatient';

const MasterPasien = () => {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();
  const itemsPerPage = 5;
  const { data: patients = [], isLoading } = usePatients();

  const deletePatientMutation = useDeletePatient();

  const handleDelete = (id) => {
    if (
      window.confirm('PERINGATAN: Menghapus pasien ini akan menghapus seluruh riwayat rekam medis.')
    ) {
      deletePatientMutation.mutate(id);
    }
  };

  const filteredPatients = patients.filter(
    (p) =>
      p.nik?.includes(search) ||
      p.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.medicalRecordNumber?.includes(search),
  );

  const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);
  const currentData = filteredPatients.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
            Master Data Pasien
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Kelola informasi pasien terdaftar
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
                placeholder="Cari NIK, Nama, atau No. RM..."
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
                      Pasien
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      No. RM & NIK
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Kontak
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Aksi (God Mode)
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white/40 divide-y divide-slate-100">
                  {currentData.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="px-6 py-8 text-center text-slate-500 font-medium">
                        Tidak ada data pasien yang sesuai pencarian
                      </td>
                    </tr>
                  ) : (
                    currentData.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shadow-sm border border-slate-200">
                              <User className="w-5 h-5" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-bold text-slate-800">{p.name}</div>
                              <div className="text-xs text-slate-500 font-medium">
                                {p.gender} • {p.birthDate}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-bold text-primary-600 flex items-center">
                            <FileText className="w-3.5 h-3.5 mr-1" />
                            {p.medicalRecordNumber}
                          </div>
                          <div className="text-xs text-slate-500 font-medium mt-1">
                            NIK: {p.nik}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-slate-700 font-medium">{p.phone || '-'}</div>
                          <div
                            className="text-xs text-slate-500 truncate max-w-[200px]"
                            title={p.address}
                          >
                            {p.address}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-primary-600 border-primary-200 hover:bg-primary-50 rounded-lg shadow-sm"
                              onClick={() => navigate(`/admin/pasien/${p.id}`)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-rose-600 border-rose-200 hover:bg-rose-50 flex items-center shadow-sm rounded-lg"
                              onClick={() => handleDelete(p.id)}
                            >
                              <AlertTriangle className="w-4 h-4 mr-1.5" /> Cascade Delete
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>

          {!isLoading && filteredPatients.length > 0 && (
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

export default MasterPasien;
