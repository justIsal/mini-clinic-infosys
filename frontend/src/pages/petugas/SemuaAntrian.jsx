import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Clock,
  User,
  Activity,
  MoreVertical,
  RefreshCcw,
  UserPlus,
} from 'lucide-react';

import { mockQueues } from '../../dummyData/largeMockData';
import Card, { CardBody } from '../../components/element/Card';
import Button from '../../components/element/Button';
import TableSkeleton from '../../components/fragment/TableSkeleton';

const TABS = [
  { id: 'SEMUA', label: 'Semua Antrean' },
  { id: 'MENUNGGU', label: 'Menunggu' },
  { id: 'CHECK IN', label: 'Check In' },
  { id: 'DIPERIKSA', label: 'Pemeriksaan' },
  { id: 'TERLEWATI', label: 'Terlewati' },
  { id: 'SELESAI', label: 'Selesai' },
];

const SemuaAntrian = () => {
  const [queues, setQueues] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('SEMUA');
  const [searchQuery, setSearchQuery] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    const timer = setTimeout(() => {
      setQueues([...mockQueues]);
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredQueues = useMemo(() => {
    let result = queues;

    if (activeTab !== 'SEMUA') {
      result = result.filter((q) => q.status === activeTab);
    }

    if (searchQuery) {
      const qLower = searchQuery.toLowerCase();
      result = result.filter(
        (q) =>
          q.patient?.name.toLowerCase().includes(qLower) ||
          q.patient?.noRm.toLowerCase().includes(qLower) ||
          q.queueNumber.toLowerCase().includes(qLower),
      );
    }

    return result;
  }, [queues, activeTab, searchQuery]);

  const totalPages = Math.ceil(filteredQueues.length / itemsPerPage);
  const currentQueues = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredQueues.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredQueues, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchQuery]);

  const updateStatus = (id, newStatus) => {
    setQueues((prev) => prev.map((q) => (q.id === id ? { ...q, status: newStatus } : q)));
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'DIPERIKSA':
        return (
          <span className="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200/50 rounded-full text-xs font-bold">
            PEMERIKSAAN
          </span>
        );
      case 'CHECK IN':
        return (
          <span className="px-3 py-1 bg-purple-50 text-purple-700 border border-purple-200/50 rounded-full text-xs font-bold">
            CHECK IN
          </span>
        );
      case 'SELESAI':
        return (
          <span className="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200/50 rounded-full text-xs font-bold">
            SELESAI
          </span>
        );
      case 'TERLEWATI':
        return (
          <span className="px-3 py-1 bg-rose-50 text-rose-700 border border-rose-200/50 rounded-full text-xs font-bold">
            TERLEWATI
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200/50 rounded-full text-xs font-bold">
            MENUNGGU
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
            Semua Antrean Hari Ini
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Kelola seluruh riwayat antrean dan kembalikan pasien terlewati.
          </p>
        </div>
        <div className="flex bg-white rounded-xl shadow-sm border border-slate-200 p-1">
          <div className="flex items-center px-4 border-r border-slate-100">
            <span className="text-2xl font-black text-primary-600">{queues.length}</span>
            <span className="text-xs font-bold text-slate-400 uppercase ml-2 leading-tight">
              Total
              <br />
              Kunjungan
            </span>
          </div>
        </div>
      </div>

      <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl">
        <CardBody className="p-0">
          <div className="p-5 border-b border-slate-100 bg-white/50 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-between">
              <div className="relative w-full sm:max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="Cari nama, RM, atau no. antrean..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm font-medium"
                />
              </div>
              <Button
                variant="outline"
                className="bg-white"
                onClick={() => {
                  setIsLoading(true);
                  setTimeout(() => setIsLoading(false), 500);
                }}
              >
                <RefreshCcw className="w-4 h-4 mr-2" /> Segarkan
              </Button>
            </div>

            <div className="flex overflow-x-auto pb-2 scrollbar-hide space-x-2">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? 'bg-slate-800 text-white shadow-md'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                  <span className="ml-2 inline-flex items-center justify-center bg-white/20 px-2 py-0.5 rounded-full text-xs">
                    {tab.id === 'SEMUA'
                      ? queues.length
                      : queues.filter((q) => q.status === tab.id).length}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto min-h-100">
            {isLoading ? (
              <TableSkeleton rows={8} columns={5} />
            ) : (
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      No. Antrean & Waktu
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Data Pasien
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Tujuan Poli
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Aksi Cepat
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white/40 divide-y divide-slate-100">
                  {currentQueues.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center text-slate-500 font-medium">
                        Tidak ada data antrean ditemukan.
                      </td>
                    </tr>
                  ) : (
                    currentQueues.map((q) => (
                      <tr key={q.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="shrink-0 h-10 w-10 rounded-xl bg-slate-100 text-slate-700 flex flex-col items-center justify-center font-bold shadow-sm border border-slate-200">
                              {q.queueNumber.split('-')[1]}
                            </div>
                            <div className="ml-3">
                              <div className="text-sm font-bold text-slate-800">
                                {q.queueNumber}
                              </div>
                              <div className="text-xs font-medium text-slate-500">{q.time}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-bold text-slate-800">{q.patient?.name}</div>
                          <div className="text-xs font-medium text-slate-500 mt-0.5">
                            {q.patient?.noRm} • {q.patient?.type}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-bold text-slate-700">{q.poli}</div>
                          <div className="text-xs font-medium text-slate-500 mt-1">
                            {q.doctor?.name}
                          </div>
                        </td>
                        <td className="px-6 py-4">{getStatusBadge(q.status)}</td>
                        <td className="px-6 py-4 text-right">
                          {q.status === 'TERLEWATI' ? (
                            <Button
                              size="sm"
                              className="bg-purple-500 hover:bg-purple-600 text-white border-none shadow-sm"
                              onClick={() => updateStatus(q.id, 'CHECK IN')}
                            >
                              <UserPlus className="w-4 h-4 mr-1" /> Hadirkan
                            </Button>
                          ) : (
                            <span className="text-xs text-slate-400 font-medium">-</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>

          {!isLoading && filteredQueues.length > 0 && (
            <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div className="text-sm text-slate-500 font-medium">
                Menampilkan{' '}
                <span className="font-bold text-slate-800">
                  {(currentPage - 1) * itemsPerPage + 1}
                </span>{' '}
                hingga{' '}
                <span className="font-bold text-slate-800">
                  {Math.min(currentPage * itemsPerPage, filteredQueues.length)}
                </span>{' '}
                dari <span className="font-bold text-slate-800">{filteredQueues.length}</span> data
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="bg-white"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" /> Prev
                </Button>
                <div className="flex items-center px-3 font-bold text-slate-700">
                  {currentPage} / {totalPages}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="bg-white"
                >
                  Next <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
};

export default SemuaAntrian;
