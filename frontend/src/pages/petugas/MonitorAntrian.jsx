import React, { useState, useMemo } from 'react';
import DashboardPetugas from '../../components/template/DashboardPetugas';
import { useTodayQueues, useCallQueue, useUpdateQueueStatus } from '../../hooks/useQueue';
import { usePatients } from '../../hooks/usePatient';
import { useUsers } from '../../hooks/useUsers';
import { ROLES } from '../../utils/constants';

const MonitorAntrian = () => {
  const [activeCallId, setActiveCallId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [paymentModal, setPaymentModal] = useState({ isOpen: false, data: null });
  const [newPatientModalOpen, setNewPatientModalOpen] = useState(false);
  const [visitModalOpen, setVisitModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  const { data: queuesData, isLoading } = useTodayQueues();
  const queues = queuesData || [];
  
  const { data: patientsData } = usePatients();
  const patients = patientsData || [];

  const { data: usersData } = useUsers();
  const doctors = (usersData || []).filter(u => u.role === ROLES.DOKTER);

  const callQueueMutation = useCallQueue();
  const updateQueueStatusMutation = useUpdateQueueStatus();

  const activeQueues = useMemo(() => {
    return queues.filter((q) => q.status !== 'Selesai' && q.status !== 'Dilewati').slice(0, 5);
  }, [queues]);

  const waitingQueues = queues.filter((q) => q.status === 'Menunggu');

  const activeCallQueue = activeCallId ? queues.find((q) => q.id === activeCallId) : null;
  const currentCalling =
    activeCallQueue ||
    activeQueues.find((q) => q.status === 'Check_In') ||
    activeQueues.find((q) => q.status === 'Menunggu');

  const nextQueue = currentCalling
    ? waitingQueues.find((q) => q.id !== currentCalling.id)
    : waitingQueues[0];

  const searchResults = useMemo(() => {
    if (!searchQuery) return [];
    return patients
      .filter(
        (p) =>
          p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.noRm?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.nik?.includes(searchQuery),
      )
      .slice(0, 4);
  }, [searchQuery, patients]);

  const handleSelectPatient = (patient) => {
    setSelectedPatient(patient);
    setShowDropdown(false);
    setSearchQuery('');
    setVisitModalOpen(true);
  };

  const handlePanggil = (id) => {
    setActiveCallId(id);
    callQueueMutation.mutate(id);
  };

  const handleHadir = (id) => {
    updateQueueStatusMutation.mutate({ id, status: 'Check_In' });
    setActiveCallId(null);
  };

  const handleLewati = (id) => {
    updateQueueStatusMutation.mutate({ id, status: 'Dilewati' });
    setActiveCallId(null);
  };

  const handleArahkan = (id) => {
    updateQueueStatusMutation.mutate({ id, status: 'Pemeriksaan' });
  };

  const handleSelesaikan = (queue) => {
    setPaymentModal({ isOpen: true, data: queue });
  };

  const confirmPayment = (id) => {
    updateQueueStatusMutation.mutate(
      { id, status: 'Selesai' },
      {
        onSuccess: () => setPaymentModal({ isOpen: false, data: null })
      }
    );
  };

  return (
    <DashboardPetugas
      activeCallId={activeCallId}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      showDropdown={showDropdown}
      setShowDropdown={setShowDropdown}
      scheduleModalOpen={scheduleModalOpen}
      setScheduleModalOpen={setScheduleModalOpen}
      paymentModal={paymentModal}
      setPaymentModal={setPaymentModal}
      newPatientModalOpen={newPatientModalOpen}
      setNewPatientModalOpen={setNewPatientModalOpen}
      visitModalOpen={visitModalOpen}
      setVisitModalOpen={setVisitModalOpen}
      selectedPatient={selectedPatient}
      setSelectedPatient={setSelectedPatient}
      isLoading={isLoading}
      doctors={doctors}
      activeQueues={activeQueues}
      currentCalling={currentCalling}
      nextQueue={nextQueue}
      searchResults={searchResults}
      handleSelectPatient={handleSelectPatient}
      handlePanggil={handlePanggil}
      handleHadir={handleHadir}
      handleLewati={handleLewati}
      handleArahkan={handleArahkan}
      handleSelesaikan={handleSelesaikan}
      confirmPayment={confirmPayment}
    />
  );
};

export default MonitorAntrian;
