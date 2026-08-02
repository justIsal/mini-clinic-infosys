import React from 'react';
import StatCard from '../../components/fragment/StatCard';
import { Users, Server, Shield, Activity } from 'lucide-react';
import Card, { CardHeader, CardBody } from '../../components/element/Card';

const AdminDashboard = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Dashboard Administrator</h1>
          <p className="text-slate-500 mt-1 font-medium">Ringkasan sistem dan aktivitas terkini</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value="124" icon={Users} color="primary" trend="up" trendValue="12%" />
        <StatCard title="Sistem Uptime" value="99.9%" icon={Server} color="success" />
        <StatCard title="Akses Ditolak" value="23" icon={Shield} color="danger" trend="down" trendValue="5%" />
        <StatCard title="Rata-rata Respon" value="1.2s" icon={Activity} color="warning" />
      </div>

      <Card className="border-none shadow-xl bg-white/60 backdrop-blur-xl">
        <CardHeader className="border-b border-slate-100 bg-white/50 pb-4">
          <h2 className="text-xl font-bold text-slate-800">Log Aktivitas Sistem</h2>
        </CardHeader>
        <CardBody className="pt-6">
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-slate-500" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-bold text-slate-700">Admin login sukses</p>
                  <p className="text-xs text-slate-500 mt-0.5">{item * 2} menit yang lalu - IP: 192.168.1.10</p>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default AdminDashboard;
