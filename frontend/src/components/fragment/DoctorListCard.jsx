import React from 'react';
import { Stethoscope, Clock, Calendar } from 'lucide-react';
import Card, { CardBody } from '../element/Card';
import Button from '../element/Button';

const DoctorListCard = ({ doctors, setScheduleModalOpen }) => {
  return (
    <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl h-full flex flex-col">
      <CardBody className="p-0 flex flex-col h-full">
        <div className="p-5 border-b border-slate-100 bg-white/50 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800 flex items-center">
            <Stethoscope className="w-5 h-5 mr-2 text-primary-500" />
            Dokter Jaga
          </h2>
        </div>

        <div className="p-4 flex-1 overflow-y-auto space-y-3">
          {doctors?.slice(0, 4).map((doc) => (
            <div
              key={doc.id}
              className="flex items-center p-3 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors"
            >
              <div className="h-10 w-10 rounded-full bg-linear-to-br from-slate-700 to-slate-900 text-white flex items-center justify-center font-bold text-lg mr-3 shadow-sm">
                {doc.name?.charAt(0) || 'D'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-slate-800 truncate">{doc.name}</div>
                <div className="text-xs text-slate-500 flex items-center mt-0.5">
                  <Clock className="w-3 h-3 mr-1" /> {doc.jadwal || '08:00 - 14:00'}
                </div>
              </div>
            </div>
          ))}
          {(!doctors || doctors.length === 0) && (
            <div className="text-center text-slate-500 text-sm py-4">
              Tidak ada dokter jaga
            </div>
          )}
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
  );
};

export default DoctorListCard;
