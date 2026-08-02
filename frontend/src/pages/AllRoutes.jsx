import { Link } from 'react-router';

export default function AllRoutes() {
  return (
    <div className="flex flex-col gap-2 p-4">
      <Link className="text-blue-500 hover:text-blue-700" to="/login">
        Login
      </Link>
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-gray-900">ADMIN</h2>
        <Link className="text-blue-500 hover:text-blue-700" to="/admin/dashboard">
          Admin Dashboard
        </Link>
        <Link className="text-blue-500 hover:text-blue-700" to="/admin/users">
          Admin Users
        </Link>
        <Link className="text-blue-500 hover:text-blue-700" to="/admin/pasien">
          Admin Pasien
        </Link>
        <Link className="text-blue-500 hover:text-blue-700" to="/admin/rekam-medis">
          Admin Rekam Medis
        </Link>
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-gray-900">PETUGAS</h2>
        <Link className="text-blue-500 hover:text-blue-700" to="/petugas/dashboard">
          Petugas Dashboard
        </Link>
        <Link className="text-blue-500 hover:text-blue-700" to="/petugas/registrasi">
          Petugas Registrasi
        </Link>
        <Link className="text-blue-500 hover:text-blue-700" to="/petugas/pasien">
          Petugas Pasien
        </Link>
        <Link className="text-blue-500 hover:text-blue-700" to="/petugas/semua-antrian">
          Semua Antrian
        </Link>
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-gray-900">DOKTER</h2>
        <Link className="text-blue-500 hover:text-blue-700" to="/dokter/dashboard">
          Dokter Dashboard
        </Link>
        <Link className="text-blue-500 hover:text-blue-700" to="/dokter/pemeriksaan">
          Dokter Pemeriksaan
        </Link>
        <Link className="text-blue-500 hover:text-blue-700" to="/dokter/pemeriksaan/123">
          Dokter Pemeriksaan Detail
        </Link>
      </div>

      <Link className="text-blue-500 hover:text-blue-700" to="/profile">
        Profile
      </Link>
      <Link className="text-blue-500 hover:text-blue-700" to="/unauthorized">
        Unauthorized
      </Link>
      <Link className="text-blue-500 hover:text-blue-700" to="/notfound">
        Not Found
      </Link>
    </div>
  );
}
