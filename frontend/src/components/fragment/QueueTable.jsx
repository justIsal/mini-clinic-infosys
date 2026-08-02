import React from 'react';
import { Activity, ChevronRight, CheckCircle, Megaphone, UserCheck, UserX } from 'lucide-react';
import { useNavigate } from 'react-router';
import Card, { CardBody } from '../element/Card';
import Button from '../element/Button';
import TableSkeleton from './TableSkeleton';

const QueueTable = ({
  isLoading,
  activeQueues,
  activeCallId,
  handlePanggil,
  handleHadir,
  handleLewati,
  handleArahkan,
  handleSelesaikan,
}) => {
  const navigate = useNavigate();

  return (
    <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl z-10">
      <CardBody className="p-0">
        <div className="p-5 border-b border-slate-100 bg-white/50 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-primary-500" />
            Antrean Berjalan
          </h2>
          <Button size="sm" variant="outline" onClick={() => navigate('/petugas/semua-antrian')}>
            Lihat Semua Antrean <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="overflow-x-auto">
          {isLoading ? (
            <TableSkeleton rows={5} columns={4} />
          ) : (
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                    No. Antrean & Pasien
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Poli
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white/40 divide-y divide-slate-100">
                {activeQueues.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-slate-500 font-medium">
                      <div className="flex flex-col items-center justify-center">
                        <CheckCircle className="w-8 h-8 text-slate-300 mb-3" />
                        Semua antrean telah selesai.
                      </div>
                    </td>
                  </tr>
                ) : (
                  activeQueues.map((q) => (
                    <tr
                      key={q.id}
                      className={`transition-colors ${activeCallId === q.id ? 'bg-primary-50/50' : 'hover:bg-slate-50/80'}`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div
                            className={`shrink-0 h-10 w-10 rounded-xl flex flex-col items-center justify-center text-primary-700 shadow-sm border ${
                              activeCallId === q.id
                                ? 'bg-primary-500 text-white border-primary-600 animate-pulse'
                                : 'bg-primary-50 border-primary-100/50'
                            }`}
                          >
                            <span className="text-xs font-semibold opacity-70 leading-none mt-1">
                              {q.queueNumber.split('-')[0]}
                            </span>
                            <span className="text-sm font-bold leading-none mt-0.5">
                              {q.queueNumber.split('-')[1]}
                            </span>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-bold text-slate-800">
                              {q.patient?.name || 'Unknown'}
                            </div>
                            <div className="text-xs font-medium text-slate-500 mt-0.5">
                              {q.patient?.noRm || '-'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-bold text-slate-700">{q.poli}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                            q.status === 'Pemeriksaan'
                              ? 'bg-blue-50 text-blue-700 border-blue-200/50'
                              : q.status === 'Check_In'
                                ? 'bg-purple-50 text-purple-700 border-purple-200/50'
                                : 'bg-amber-50 text-amber-700 border-amber-200/50'
                          }`}
                        >
                          {q.status === 'Check_In' ? 'Check In' : q.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end space-x-2">
                          {q.status === 'Menunggu' && activeCallId !== q.id && (
                            <Button size="sm" variant="outline" onClick={() => handlePanggil(q.id)}>
                              <Megaphone className="w-4 h-4 mr-1 text-primary-500" /> Panggil
                            </Button>
                          )}

                          {q.status === 'Menunggu' && activeCallId === q.id && (
                            <>
                              <Button
                                size="sm"
                                className="bg-emerald-500 hover:bg-emerald-600 text-white border-none shadow-sm"
                                onClick={() => handleHadir(q.id)}
                              >
                                <UserCheck className="w-4 h-4 mr-1" /> Hadir
                              </Button>
                              <Button
                                size="sm"
                                className="bg-rose-500 hover:bg-rose-600 text-white border-none shadow-sm"
                                onClick={() => handleLewati(q.id)}
                              >
                                <UserX className="w-4 h-4 mr-1" /> Lewati
                              </Button>
                            </>
                          )}

                          {q.status === 'Check_In' && (
                            <Button
                              size="sm"
                              className="bg-purple-500 hover:bg-purple-600 text-white border-none shadow-sm"
                              onClick={() => handleArahkan(q.id)}
                            >
                              Arahkan Dokter <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                          )}
                          {q.status === 'Pemeriksaan' && (
                            <Button
                              size="sm"
                              className="bg-emerald-500 hover:bg-emerald-600 text-white border-none shadow-sm"
                              onClick={() => handleSelesaikan(q)}
                            >
                              <CheckCircle className="w-4 h-4 mr-1" /> Selesaikan
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </CardBody>
    </Card>
  );
};

export default QueueTable;
