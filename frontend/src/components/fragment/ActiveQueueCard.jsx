import React from 'react';
import { Megaphone, Clock } from 'lucide-react';
import Card, { CardBody } from '../element/Card';

const ActiveQueueCard = ({ activeCallId, currentCalling, nextQueue }) => {
  return (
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
  );
};

export default ActiveQueueCard;
