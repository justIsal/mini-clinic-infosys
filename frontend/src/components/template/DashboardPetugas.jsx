import React from 'react';
import SearchPatientCard from '../fragment/SearchPatientCard';
import ActiveQueueCard from '../fragment/ActiveQueueCard';
import DoctorListCard from '../fragment/DoctorListCard';
import QueueTable from '../fragment/QueueTable';
import NewPatientModal from '../fragment/NewPatientModal';
import VisitModal from '../fragment/VisitModal';
import PaymentModal from '../fragment/PaymentModal';
import ScheduleModal from '../fragment/ScheduleModal';
import StatCard from '../fragment/StatCard';
import { useAdminDashboard } from '../../hooks/useDashboard';
import { Users, UserPlus, Clock, CheckCircle, Activity } from 'lucide-react';

const DashboardPetugas = ({
  activeCallId,
  searchQuery,
  setSearchQuery,
  showDropdown,
  setShowDropdown,
  scheduleModalOpen,
  setScheduleModalOpen,
  paymentModal,
  setPaymentModal,
  newPatientModalOpen,
  setNewPatientModalOpen,
  visitModalOpen,
  setVisitModalOpen,
  selectedPatient,
  setSelectedPatient,
  isLoading,
  doctors,
  activeQueues,
  currentCalling,
  nextQueue,
  searchResults,
  handleSelectPatient,
  handlePanggil,
  handleHadir,
  handleLewati,
  handleArahkan,
  handleSelesaikan,
  confirmPayment,
}) => {
  const { data: stats } = useAdminDashboard();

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

      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard
            title="Total Pasien"
            value={stats.summary?.totalPatients || 0}
            icon={Users}
            color="primary"
          />
          <StatCard
            title="Pasien Baru Hari Ini"
            value={stats.summary?.todayNewPatients || 0}
            icon={UserPlus}
            color="success"
          />
          <StatCard
            title="Antrean Hari Ini"
            value={stats.summary?.todayVisits || 0}
            icon={Activity}
            color="warning"
          />
          <StatCard
            title="Pasien Menunggu"
            value={stats.statusDistribution?.Menunggu || 0}
            icon={Clock}
            color="danger"
          />
          <StatCard
            title="Selesai Dilayani"
            value={stats.statusDistribution?.Selesai || 0}
            icon={CheckCircle}
            color="success"
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SearchPatientCard
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            showDropdown={showDropdown}
            setShowDropdown={setShowDropdown}
            searchResults={searchResults}
            handleSelectPatient={handleSelectPatient}
            setNewPatientModalOpen={setNewPatientModalOpen}
          />
          <ActiveQueueCard
            activeCallId={activeCallId}
            currentCalling={currentCalling}
            nextQueue={nextQueue}
          />
        </div>

        <div className="lg:col-span-1">
          <DoctorListCard doctors={doctors} setScheduleModalOpen={setScheduleModalOpen} />
        </div>
      </div>

      <QueueTable
        isLoading={isLoading}
        activeQueues={activeQueues}
        activeCallId={activeCallId}
        handlePanggil={handlePanggil}
        handleHadir={handleHadir}
        handleLewati={handleLewati}
        handleArahkan={handleArahkan}
        handleSelesaikan={handleSelesaikan}
      />

      <ScheduleModal
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
        doctors={doctors}
      />

      <NewPatientModal
        isOpen={newPatientModalOpen}
        onClose={() => setNewPatientModalOpen(false)}
        onSaveSuccess={(newPatient) => {
          setSelectedPatient(newPatient);
          setTimeout(() => setVisitModalOpen(true), 300);
        }}
      />

      <VisitModal
        isOpen={visitModalOpen}
        onClose={() => setVisitModalOpen(false)}
        selectedPatient={selectedPatient}
        doctors={doctors}
      />

      <PaymentModal
        isOpen={paymentModal.isOpen}
        onClose={() => setPaymentModal({ isOpen: false, data: null })}
        queueData={paymentModal.data}
        onConfirm={confirmPayment}
      />
    </div>
  );
};

export default DashboardPetugas;
