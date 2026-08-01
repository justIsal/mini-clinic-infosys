import { Navigate, Route, Routes } from 'react-router';
import LoginPage from '../pages/auth/LoginPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<h1>Halaman Utama</h1>} />

      <Route path="/login" element={<LoginPage />} />

      <Route path="/dashboard" element={<h1>Halaman Dashboard</h1>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
