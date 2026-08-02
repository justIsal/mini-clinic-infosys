import React from 'react';
import { Clock } from 'lucide-react';
import Modal from '../element/Modal';
import Button from '../element/Button';

const ScheduleModal = ({ isOpen, onClose, doctors }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Jadwal Dokter Lengkap" size="xl">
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
            {doctors?.map((doc) => (
              <tr key={doc.id}>
                <td className="px-4 py-3 text-sm font-bold text-slate-800">{doc.name}</td>
                <td className="px-4 py-3 text-sm font-medium text-slate-600">
                  {doc.specialization || 'Umum'}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-primary-600 flex items-center">
                  <Clock className="w-4 h-4 mr-2" /> {doc.jadwal || '08:00 - 14:00'}
                </td>
              </tr>
            ))}
            {(!doctors || doctors.length === 0) && (
              <tr>
                <td colSpan="3" className="px-4 py-8 text-center text-slate-500 text-sm">
                  Tidak ada dokter yang terdaftar
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="flex justify-end pt-4">
          <Button onClick={onClose}>Tutup</Button>
        </div>
      </div>
    </Modal>
  );
};

export default ScheduleModal;
