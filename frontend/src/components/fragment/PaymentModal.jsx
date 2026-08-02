import React from 'react';
import { CheckCircle } from 'lucide-react';
import Modal from '../element/Modal';
import Button from '../element/Button';

const PaymentModal = ({ isOpen, onClose, queueData, onConfirm }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Konfirmasi Selesai & Pembayaran">
      {queueData && (
        <div className="space-y-4">
          <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100 text-center">
            <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">
              Total Tagihan
            </h4>
            <div className="text-4xl font-black text-emerald-700">
              {queueData.paymentMethod === 'BPJS' ? 'Gratis' : 'Rp 150.000'}
            </div>
            {queueData.paymentMethod === 'BPJS' && (
              <div className="text-xs font-bold text-emerald-600 mt-2 bg-emerald-100 inline-block px-3 py-1 rounded-full">
                Ditanggung BPJS Kesehatan
              </div>
            )}
          </div>
          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 mt-4">
            <Button variant="outline" onClick={onClose}>
              Batal
            </Button>
            <Button
              className="bg-emerald-500 hover:bg-emerald-600 text-white border-none shadow-md"
              onClick={() => onConfirm(queueData.id)}
            >
              <CheckCircle className="w-4 h-4 mr-2" /> Selesaikan Kunjungan
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default PaymentModal;
