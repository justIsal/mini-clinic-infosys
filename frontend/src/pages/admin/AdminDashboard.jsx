import React, { useMemo } from 'react';
import { useAdminDashboard } from '../../hooks/useDashboard';
import StatCard from '../../components/fragment/StatCard';
import { Users, Stethoscope, Clock, ShieldPlus, Activity, UserPlus, ClipboardList } from 'lucide-react';
import Card, { CardHeader, CardBody } from '../../components/element/Card';

const AdminDashboard = () => {
  const { data, isLoading } = useAdminDashboard();

  const maxLast7Days = useMemo(() => {
    if (!data?.last7DaysChart) return 1;
    const max = Math.max(...data.last7DaysChart.map(d => d.count));
    return max === 0 ? 1 : max;
  }, [data]);

  if (isLoading || !data) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  const { summary, statusDistribution, last7DaysChart, recentActivity } = data;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Dashboard Administrator</h1>
          <p className="text-slate-500 mt-1 font-medium">Ringkasan sistem dan aktivitas klinik hari ini</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Pasien" value={summary.totalPatients} icon={Users} color="primary" />
        <StatCard title="Kunjungan Hari Ini" value={summary.todayVisits} icon={Activity} color="success" />
        <StatCard title="Total Dokter" value={summary.totalDoctors} icon={Stethoscope} color="info" />
        <StatCard title="Total Petugas" value={summary.totalStaff} icon={ShieldPlus} color="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-none shadow-xl bg-white/60 backdrop-blur-xl">
          <CardHeader className="border-b border-slate-100 bg-white/50 pb-4">
            <h2 className="text-xl font-bold text-slate-800 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-primary-500" />
              Kunjungan 7 Hari Terakhir
            </h2>
          </CardHeader>
          <CardBody className="pt-6">
            <div className="flex items-end justify-between h-48 mt-4 gap-2">
              {last7DaysChart.map((day, idx) => {
                const height = `${(day.count / maxLast7Days) * 100}%`;
                const dateObj = new Date(day.date);
                const dayName = dateObj.toLocaleDateString('id-ID', { weekday: 'short' });
                
                return (
                  <div key={idx} className="flex flex-col items-center flex-1 group">
                    <div className="relative w-full flex justify-center h-full items-end group-hover:bg-slate-50/50 rounded-t-lg transition-colors">
                      <div 
                        className="w-full max-w-[40px] bg-primary-500 rounded-t-md transition-all duration-500 ease-out group-hover:bg-primary-400 relative"
                        style={{ height: day.count > 0 ? height : '4px' }}
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 whitespace-nowrap shadow-lg">
                          {day.count} Kunjungan
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-slate-500 mt-2">{dayName}</span>
                  </div>
                );
              })}
            </div>
          </CardBody>
        </Card>

        <Card className="border-none shadow-xl bg-white/60 backdrop-blur-xl">
          <CardHeader className="border-b border-slate-100 bg-white/50 pb-4">
            <h2 className="text-xl font-bold text-slate-800 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-warning-500" />
              Status Antrean Hari Ini
            </h2>
          </CardHeader>
          <CardBody className="pt-6 space-y-6">
            {['Menunggu', 'Check_In', 'Pemeriksaan', 'Selesai'].map((status) => {
              const count = statusDistribution[status] || 0;
              const percentage = summary.todayVisits > 0 ? Math.round((count / summary.todayVisits) * 100) : 0;
              
              let colorClass = 'bg-amber-500';
              if (status === 'Check_In') colorClass = 'bg-blue-500';
              if (status === 'Pemeriksaan') colorClass = 'bg-indigo-500';
              if (status === 'Selesai') colorClass = 'bg-emerald-500';

              return (
                <div key={status}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-slate-700">{status.replace('_', ' ')}</span>
                    <span className="text-sm font-bold text-slate-900">{count} <span className="text-slate-400 text-xs font-medium">({percentage}%)</span></span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                    <div className={`h-2.5 rounded-full ${colorClass} transition-all duration-1000 ease-out`} style={{ width: `${percentage}%` }}></div>
                  </div>
                </div>
              );
            })}
          </CardBody>
        </Card>
      </div>

      <Card className="border-none shadow-xl bg-white/60 backdrop-blur-xl">
        <CardHeader className="border-b border-slate-100 bg-white/50 pb-4">
          <h2 className="text-xl font-bold text-slate-800 flex items-center">
            <ClipboardList className="w-5 h-5 mr-2 text-info-500" />
            5 Pasien Terakhir Mendaftar
          </h2>
        </CardHeader>
        <CardBody className="pt-6">
          <div className="space-y-4">
            {recentActivity.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <UserPlus className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                Belum ada pasien mendaftar hari ini.
              </div>
            ) : (
              recentActivity.map((q) => (
                <div key={q.id} className="flex p-4 bg-white/80 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow items-center justify-between group">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary-50 text-primary-600 font-extrabold flex items-center justify-center border border-primary-100">
                      {q.queueNumber.split('-')[1]}
                    </div>
                    <div className="ml-4">
                      <p className="text-base font-bold text-slate-800">{q.patient?.name || 'Unknown'}</p>
                      <p className="text-xs font-medium text-slate-500 mt-0.5 flex items-center">
                        <span className="mr-2 text-slate-400">Poli: {q.poli}</span>
                        <span className="w-1 h-1 bg-slate-300 rounded-full mr-2"></span>
                        RM: {q.patient?.medicalRecordNumber || '-'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm mb-1 ${
                      q.status === 'Selesai' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                      q.status === 'Pemeriksaan' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                      'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {q.status}
                    </span>
                    <span className="text-xs font-medium text-slate-400 group-hover:text-primary-500 transition-colors">
                      {new Date(q.createdAt || q.visitDate).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default AdminDashboard;
