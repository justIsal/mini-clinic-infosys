import { Link, Navigate, Outlet, Route, Routes } from 'react-router';
import LoginPage from '../pages/auth/LoginPage';
import Sidebar from '../components/layout/Sidebar';
import DashboardLayout from '../components/template/DashboardLayout';
import AllRoutes from '../pages/AllRoutes';
import AdminDashboard from '../pages/admin/AdminDashboard';
import KelolaUser from '../pages/admin/KelolaUser';
import MasterPasien from '../pages/admin/MasterPasien';
import MasterRekamMedis from '../pages/admin/MasterRekamMedis';
import UserDetail from '../pages/admin/UserDetail';
import PatientDetail from '../pages/admin/PatientDetail';
import MedicalRecordDetail from '../pages/admin/MedicalRecordDetail';
import MonitorAntrian from '../pages/petugas/MonitorAntrian';
import RegistrasiKunjungan from '../pages/petugas/RegistrasiKunjungan';
import DataPasien from '../pages/petugas/DataPasien';
import SemuaAntrian from '../pages/petugas/SemuaAntrian';
import ProfilePage from '../pages/ProfilePage';
import DokterDashboard from '../pages/dokter/DokterDashboard';
import PemeriksaanPasien from '../pages/dokter/PemeriksaanPasien';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<AllRoutes />} />

      <Route path="/login" element={<LoginPage />} />

      <Route path="/petugas" element={<DashboardLayout />}>
        <Route path="dashboard" element={<MonitorAntrian />} />
        <Route path="registrasi" element={<RegistrasiKunjungan />} />
        <Route path="semua-antrian" element={<SemuaAntrian />} />
        <Route path="pasien" element={<DataPasien />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      <Route path="/dokter" element={<DashboardLayout />}>
        <Route path="dashboard" element={<DokterDashboard />} />
        <Route path="pemeriksaan/:patientId" element={<PemeriksaanPasien />} />
        <Route
          path="pemeriksaan"
          element={
            <div className="p-8 text-gray-500">
              Silakan pilih pasien dari Dashboard terlebih dahulu.
            </div>
          }
        />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      <Route path="/admin" element={<DashboardLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<KelolaUser />} />
        <Route path="users/:id" element={<UserDetail />} />
        <Route path="pasien" element={<MasterPasien />} />
        <Route path="pasien/:id" element={<PatientDetail />} />
        <Route path="rekam-medis" element={<MasterRekamMedis />} />
        <Route path="rekam-medis/:id" element={<MedicalRecordDetail />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/unauthorized" element={<h1>Halaman Unauthorized</h1>} />
      <Route path="/notfound" element={<h1>Halaman Not Found</h1>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
