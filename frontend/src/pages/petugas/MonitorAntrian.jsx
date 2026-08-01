import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Megaphone,
  CheckCircle,
  Clock,
  User,
  Activity,
  Search,
  Calendar,
  ChevronRight,
  UserPlus,
  FileSignature,
  Stethoscope,
  UserX,
  UserCheck,
} from 'lucide-react';
import Card, { CardBody } from '../../components/element/Card';
import Button from '../../components/element/Button';
import Modal from '../../components/element/Modal';
import { useNavigate } from 'react-router';

import { mockQueues, mockPatients, mockDoctors } from '../../dummyData/largeMockData';
import TableSkeleton from '../../components/fragment/TableSkeleton';

const AntrianDashboard = () => {
  const navigate = useNavigate();
  const [queues, setQueues] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCallId, setActiveCallId] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [paymentModal, setPaymentModal] = useState({ isOpen: false, data: null });
  const [newPatientModalOpen, setNewPatientModalOpen] = useState(false);
  const [visitModalOpen, setVisitModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  const searchRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQueues([...mockQueues]);
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const activeQueues = useMemo(() => {
    return queues.filter((q) => q.status !== 'SELESAI' && q.status !== 'TERLEWATI').slice(0, 5);
  }, [queues]);

  const waitingQueues = queues.filter((q) => q.status === 'MENUNGGU');

  const activeCallQueue = activeCallId ? queues.find((q) => q.id === activeCallId) : null;
  const currentCalling =
    activeCallQueue ||
    activeQueues.find((q) => q.status === 'CHECK IN') ||
    activeQueues.find((q) => q.status === 'MENUNGGU');

  const nextQueue = currentCalling
    ? waitingQueues.find((q) => q.id !== currentCalling.id)
    : waitingQueues[0];

  // Smart Search Logic
  const searchResults = useMemo(() => {
    if (!searchQuery) return [];
    return mockPatients
      .filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.noRm.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.nik.includes(searchQuery),
      )
      .slice(0, 4);
  }, [searchQuery]);

  const handleSelectPatient = (patient) => {
    setSelectedPatient(patient);
    setShowDropdown(false);
    setSearchQuery('');
    setVisitModalOpen(true);
  };

  const handleSaveNewPatient = () => {
    setNewPatientModalOpen(false);
    const newPat = { ...mockPatients[0], name: 'Pasien Baru', noRm: 'RM-9999-00', type: 'Umum' };
    setSelectedPatient(newPat);
    setTimeout(() => {
      setVisitModalOpen(true);
    }, 300);
  };

  const handleSaveVisit = () => {
    setVisitModalOpen(false);
    alert('Kunjungan berhasil didaftarkan untuk ' + selectedPatient?.name);
  };

  const updateStatus = (id, newStatus) => {
    setQueues((prev) => prev.map((q) => (q.id === id ? { ...q, status: newStatus } : q)));
    if (activeCallId === id) setActiveCallId(null);
  };

  const handlePanggil = (id) => {
    setActiveCallId(id);
  };

  const handleHadir = (id) => updateStatus(id, 'CHECK IN');
  const handleLewati = (id) => updateStatus(id, 'TERLEWATI');
  const handleArahkan = (id) => updateStatus(id, 'DIPERIKSA');

  const handleSelesaikan = (queue) => setPaymentModal({ isOpen: true, data: queue });
  const confirmPayment = () => {
    if (paymentModal.data) {
      updateStatus(paymentModal.data.id, 'SELESAI');
    }
    setPaymentModal({ isOpen: false, data: null });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Monitor Antrean</h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Sistem Pendaftaran Cepat & Pemantauan Kunjungan.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl relative overflow-visible z-20">
            <CardBody className="p-6">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <Search className="w-5 h-5 mr-2 text-primary-500" />
                Pendaftaran Kunjungan Cepat
              </h2>
              <div className="relative" ref={searchRef}>
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-6 w-6 text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="Ketik Nama, NIK, atau No. Rekam Medis pasien..."
                  value={searchQuery}
                  onFocus={() => setShowDropdown(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowDropdown(true);
                  }}
                  className="block w-full pl-12 pr-4 py-4 text-lg border-2 border-slate-200 rounded-2xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium shadow-sm"
                />

                {showDropdown && searchQuery && (
                  <div className="absolute w-full mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-30 animate-in fade-in slide-in-from-top-2">
                    <div className="p-2">
                      {searchResults.length > 0 ? (
                        <>
                          <div className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                            Hasil Pencarian
                          </div>
                          {searchResults.map((patient) => (
                            <button
                              key={patient.id}
                              onClick={() => handleSelectPatient(patient)}
                              className="w-full text-left flex items-center p-3 hover:bg-slate-50 rounded-xl transition-colors group"
                            >
                              <div className="h-10 w-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold mr-3 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                                {patient.name.charAt(0)}
                              </div>
                              <div className="flex-1">
                                <div className="text-sm font-bold text-slate-800">
                                  {patient.name}
                                </div>
                                <div className="text-xs text-slate-500">
                                  {patient.noRm} • {patient.nik}
                                </div>
                              </div>
                              <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-primary-500" />
                            </button>
                          ))}
                        </>
                      ) : (
                        <div className="p-6 text-center text-slate-500 font-medium">
                          Pasien tidak ditemukan.
                        </div>
                      )}
                    </div>

                    <div className="bg-slate-50 p-3 border-t border-slate-100">
                      <Button
                        className="w-full bg-slate-800 hover:bg-slate-900 text-white border-none shadow-md"
                        onClick={() => {
                          setShowDropdown(false);
                          setNewPatientModalOpen(true);
                        }}
                      >
                        <UserPlus className="w-4 h-4 mr-2" />
                        Tambah Pasien Baru
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardBody>
          </Card>

          <Card className="border-none shadow-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white opacity-10 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 rounded-full bg-white opacity-10 blur-2xl"></div>

            <CardBody className="text-center py-6 relative z-10 flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-3 shadow-inner border border-white/30">
                <Megaphone
                  className={`h-8 w-8 text-white ${activeCallId ? 'animate-pulse' : ''}`}
                />
              </div>
              <h2 className="text-sm font-medium text-primary-100 uppercase tracking-widest mb-1">
                {activeCallId ? 'Sedang Memanggil...' : 'Antrean Berjalan'}
              </h2>
              <p className="text-6xl font-black text-white drop-shadow-md">
                {currentCalling ? currentCalling.queueNumber : '---'}
              </p>
              {currentCalling && (
                <div className="mt-4 inline-block bg-white/20 backdrop-blur-sm px-5 py-1.5 rounded-full border border-white/30 text-sm font-bold shadow-sm">
                  {currentCalling.patient?.name} • Ke {currentCalling.poli}
                </div>
              )}

              <div className="mt-6 pt-4 border-t border-white/20 w-full max-w-sm flex items-center justify-center text-primary-100">
                <Clock className="w-4 h-4 mr-2 opacity-70" />
                <span className="text-sm">
                  Antrean Selanjutnya:
                  <strong className="ml-1 text-white">
                    {nextQueue
                      ? `${nextQueue.patient?.name} (${nextQueue.queueNumber})`
                      : 'Belum Ada'}
                  </strong>
                </span>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl h-full flex flex-col">
            <CardBody className="p-0 flex flex-col h-full">
              <div className="p-5 border-b border-slate-100 bg-white/50 flex justify-between items-center">
                <h2 className="text-lg font-bold text-slate-800 flex items-center">
                  <Stethoscope className="w-5 h-5 mr-2 text-primary-500" />
                  Dokter Jaga
                </h2>
              </div>

              <div className="p-4 flex-1 overflow-y-auto space-y-3">
                {mockDoctors.slice(0, 4).map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center p-3 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors"
                  >
                    <div className="h-10 w-10 rounded-full bg-linear-to-br from-slate-700 to-slate-900 text-white flex items-center justify-center font-bold text-lg mr-3 shadow-sm">
                      {doc.image}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-slate-800 truncate">{doc.name}</div>
                      <div className="text-xs text-slate-500 flex items-center mt-0.5">
                        <Clock className="w-3 h-3 mr-1" /> {doc.jadwal}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-slate-100 bg-slate-50/50 mt-auto">
                <Button
                  variant="outline"
                  className="w-full bg-white text-primary-600 hover:bg-primary-50 hover:border-primary-200"
                  onClick={() => setScheduleModalOpen(true)}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Lihat Jadwal Lengkap
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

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
                      Poli & Dokter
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
                                {q.patient?.noRm}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-bold text-slate-700">{q.poli}</div>
                          <div className="text-xs font-medium text-slate-500 mt-1">
                            {q.doctor?.name}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                              q.status === 'DIPERIKSA'
                                ? 'bg-blue-50 text-blue-700 border-blue-200/50'
                                : q.status === 'CHECK IN'
                                  ? 'bg-purple-50 text-purple-700 border-purple-200/50'
                                  : 'bg-amber-50 text-amber-700 border-amber-200/50'
                            }`}
                          >
                            {q.status === 'DIPERIKSA' ? 'PEMERIKSAAN' : q.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end space-x-2">
                            {q.status === 'MENUNGGU' && activeCallId !== q.id && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handlePanggil(q.id)}
                              >
                                <Megaphone className="w-4 h-4 mr-1 text-primary-500" /> Panggil
                              </Button>
                            )}

                            {q.status === 'MENUNGGU' && activeCallId === q.id && (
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

                            {q.status === 'CHECK IN' && (
                              <Button
                                size="sm"
                                className="bg-purple-500 hover:bg-purple-600 text-white border-none shadow-sm"
                                onClick={() => handleArahkan(q.id)}
                              >
                                Arahkan Dokter <ChevronRight className="w-4 h-4 ml-1" />
                              </Button>
                            )}
                            {q.status === 'DIPERIKSA' && (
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

      <Modal
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
        title="Jadwal Dokter Lengkap"
        size="xl"
      >
        <div className="space-y-4">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase">
                  Dokter
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase">
                  Poli
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase">
                  Jadwal Praktik
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockDoctors.map((doc) => (
                <tr key={doc.id}>
                  <td className="px-4 py-3 text-sm font-bold text-slate-800">{doc.name}</td>
                  <td className="px-4 py-3 text-sm font-medium text-slate-600">{doc.poli}</td>
                  <td className="px-4 py-3 text-sm font-medium text-primary-600 flex items-center">
                    <Clock className="w-4 h-4 mr-2" /> {doc.jadwal}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex justify-end pt-4">
            <Button onClick={() => setScheduleModalOpen(false)}>Tutup</Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={newPatientModalOpen}
        onClose={() => setNewPatientModalOpen(false)}
        title="Tambah Pasien Baru"
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Nama Lengkap</label>
              <input
                type="text"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                placeholder="Masukkan nama..."
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">NIK</label>
              <input
                type="text"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                placeholder="16 digit NIK..."
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Tanggal Lahir</label>
              <input
                type="date"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Jenis Kelamin</label>
              <select className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500">
                <option>Laki-laki</option>
                <option>Perempuan</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 mt-4">
            <Button variant="outline" onClick={() => setNewPatientModalOpen(false)}>
              Batal
            </Button>
            <Button
              className="bg-primary-600 text-white border-none shadow-md"
              onClick={handleSaveNewPatient}
            >
              Simpan & Lanjut Kunjungan
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={visitModalOpen}
        onClose={() => setVisitModalOpen(false)}
        title="Buat Kunjungan"
        size="md"
      >
        {selectedPatient && (
          <div className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center mb-4">
              <div className="h-12 w-12 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold mr-4 text-xl">
                {selectedPatient.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">{selectedPatient.name}</h4>
                <p className="text-xs text-slate-500">
                  RM: {selectedPatient.noRm} • NIK: {selectedPatient.nik}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                Pilih Poli Tujuan
              </label>
              <select className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500">
                <option>Poli Umum</option>
                <option>Poli Gigi</option>
                <option>Poli KIA</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Pilih Dokter</label>
              <select className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500">
                <option>Dr. Andi Pratama (08:00 - 14:00)</option>
                <option>Dr. Doni Kurniawan (14:00 - 20:00)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Tipe Pembayaran</label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="payment"
                    className="text-primary-600 focus:ring-primary-500"
                    defaultChecked
                  />
                  <span className="ml-2 text-sm font-medium text-slate-700">Umum</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="payment"
                    className="text-primary-600 focus:ring-primary-500"
                  />
                  <span className="ml-2 text-sm font-medium text-slate-700">BPJS</span>
                </label>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 mt-4">
              <Button variant="outline" onClick={() => setVisitModalOpen(false)}>
                Batal
              </Button>
              <Button
                className="bg-primary-600 text-white border-none shadow-md"
                onClick={handleSaveVisit}
              >
                <FileSignature className="w-4 h-4 mr-2" />
                Daftarkan Kunjungan
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={paymentModal.isOpen}
        onClose={() => setPaymentModal({ isOpen: false, data: null })}
        title="Konfirmasi Selesai & Pembayaran"
      >
        {paymentModal.data && (
          <div className="space-y-4">
            <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100 text-center">
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">
                Total Tagihan
              </h4>
              <div className="text-4xl font-black text-emerald-700">
                {paymentModal.data.type === 'BPJS' ? 'Gratis' : 'Rp 150.000'}
              </div>
              {paymentModal.data.type === 'BPJS' && (
                <div className="text-xs font-bold text-emerald-600 mt-2 bg-emerald-100 inline-block px-3 py-1 rounded-full">
                  Ditanggung BPJS Kesehatan
                </div>
              )}
            </div>
            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 mt-4">
              <Button
                variant="outline"
                onClick={() => setPaymentModal({ isOpen: false, data: null })}
              >
                Batal
              </Button>
              <Button
                className="bg-emerald-500 hover:bg-emerald-600 text-white border-none shadow-md"
                onClick={confirmPayment}
              >
                <CheckCircle className="w-4 h-4 mr-2" /> Selesaikan Kunjungan
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AntrianDashboard;
