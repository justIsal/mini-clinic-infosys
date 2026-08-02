import { Navigate, Route, Routes } from 'react-router';

import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';

import LoginPage from '../pages/auth/LoginPage';
import DashboardLayout from '../components/template/DashboardLayout';

import ProfilePage from '../pages/ProfilePage';

import AdminDashboard from '../pages/admin/AdminDashboard';
import KelolaUser from '../pages/admin/KelolaUser';
import UserDetail from '../pages/admin/UserDetail';
import MasterPasien from '../pages/admin/MasterPasien';
import PatientDetail from '../pages/admin/PatientDetail';
import MasterRekamMedis from '../pages/admin/MasterRekamMedis';
import MedicalRecordDetail from '../pages/admin/MedicalRecordDetail';

import MonitorAntrian from '../pages/petugas/MonitorAntrian';
import RegistrasiKunjungan from '../pages/petugas/RegistrasiKunjungan';
import SemuaAntrian from '../pages/petugas/SemuaAntrian';
import DataPasien from '../pages/petugas/DataPasien';

import DokterDashboard from '../pages/dokter/DokterDashboard';
import PemeriksaanPasien from '../pages/dokter/PemeriksaanPasien';
import PemeriksaanPasienById from '../pages/dokter/PemeriksaanPasienById';
import SemuaPasienHariIni from '../pages/dokter/SemuaPasienHariIni';
import PatientDetailDokter from '../pages/dokter/PatientDetailDokter';
import { ROLES } from './roles';

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMINISTRATOR]} />}>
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
      </Route>

      <Route element={<ProtectedRoute allowedRoles={[ROLES.PETUGAS]} />}>
        <Route path="/petugas" element={<DashboardLayout />}>
          <Route path="dashboard" element={<MonitorAntrian />} />

          <Route path="registrasi" element={<RegistrasiKunjungan />} />

          <Route path="semua-antrian" element={<SemuaAntrian />} />

          <Route path="pasien" element={<DataPasien />} />

          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={[ROLES.DOKTER]} />}>
        <Route path="/dokter" element={<DashboardLayout />}>
          <Route path="dashboard" element={<DokterDashboard />} />

          <Route path="semua-pasien" element={<SemuaPasienHariIni />} />

          <Route path="pemeriksaan" element={<PemeriksaanPasien />} />

          <Route path="pemeriksaan/:patientId" element={<PemeriksaanPasienById />} />

          <Route path="pasien/:id" element={<PatientDetailDokter />} />

          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Route>

      <Route path="/unauthorized" element={<h1>403 Unauthorized</h1>} />

      <Route path="/notfound" element={<h1>404 Not Found</h1>} />

      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="*" element={<Navigate to="/notfound" replace />} />
    </Routes>
  );
};

export default AppRoutes;
