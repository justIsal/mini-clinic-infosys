# 🏥 Sistem Informasi Klinik

Sistem Informasi Klinik adalah aplikasi **Fullstack** yang dirancang untuk membantu operasional klinik mulai dari **pendaftaran pasien**, **manajemen antrean secara real-time**, **rekam medis**, hingga **pengelolaan resep obat**.

Project ini terdiri dari dua bagian utama:

- ⚙️ **Backend** (REST API)
- 🎨 **Frontend** (React Application)

---

# 🚀 Tech Stack

## Backend

- Node.js
- Express.js 5
- Prisma ORM 7
- Prisma MariaDB Adapter
- MariaDB
- JWT Authentication
- Bcrypt
- Zod Validation
- Helmet
- Morgan
- CORS
- Cookie Parser

## Frontend

- React 19
- React Router 8
- React Query (TanStack Query)
- React Hook Form
- Zod
- Axios
- JWT Decode
- Tailwind CSS v4
- Lucide React

---

# 📦 Backend

## Konfigurasi Environment

Masuk ke folder **backend**, kemudian buat file `.env`.

```env
# Server
PORT=5000

# Database
DATABASE_URL="mysql://root:@localhost:3306/mini_clinic_infosys"

# JWT
JWT_SECRET="your_super_secret_key"
JWT_REFRESH_SECRET = "Your_super_refresh_secret_key"
JWT_EXPIRES_IN="1d"
```

> Sesuaikan `DATABASE_URL` dengan konfigurasi MariaDB yang digunakan.

---

## Instalasi

```bash
cd backend

npm install
```

---

## Migrasi Database

Jalankan migrasi database menggunakan Prisma.

```bash
npx prisma migrate dev --name init
```

Apabila sudah mengimpor database .sql

```bash
npx prisma generate
```

---

## Menjalankan Backend

### Development

```bash
npm run dev
```

### Production

```bash
npm start
```

Backend akan berjalan pada:

```text
http://localhost:5000
```

---

## Struktur Folder Backend

```text

📦 backend
├── 📂 prisma
│   ├── 📂 migrations
│   └── 📄 schema.prisma
├── 📂 src
│   ├── 📂 config
│   ├── 📂 controllers
│   ├── 📂 middlewares
│   ├── 📂 routes
│   ├── 📂 sandbox
│   ├── 📂 utils
│   ├── 📂 validations
│   ├── 📄 app.js
│   └── 📄 server.js
├── 📄 .env
├── 📄 .gitignore
├── 📄 prisma.config.ts
├── 📄 package.json
└── 📄 package-lock.json
```

---

## Dependencies Backend

| Package                | Kegunaan                      |
| ---------------------- | ----------------------------- |
| Express                | REST API Framework            |
| Prisma ORM             | ORM Database                  |
| Prisma MariaDB Adapter | Driver MariaDB                |
| MariaDB                | Database Driver               |
| JWT                    | Authentication                |
| bcrypt                 | Password Hashing              |
| Zod                    | Request Validation            |
| Helmet                 | Security Headers              |
| Morgan                 | HTTP Logger                   |
| CORS                   | Cross-Origin Resource Sharing |
| Cookie Parser          | Cookie Handling               |
| dotenv                 | Environment Variables         |

---

# 🎨 Frontend

Frontend dibangun menggunakan **React 19** dengan **Vite** sebagai build tool.

---

## Konfigurasi Environment

Buat file `.env` pada folder frontend.

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Instalasi

```bash
cd frontend

npm install
```

---

## Menjalankan Frontend

```bash
npm run dev
```

Frontend akan berjalan pada:

```text
http://localhost:5173
```

---

## Struktur Folder Frontend

```text
📦 frontend
├── 📂 public
├── 📂 src
│   ├── 📂 assets
│   ├── 📂 components
│   │   ├── 📂 element
│   │   ├── 📂 fragment
│   │   ├── 📂 layout
│   │   └── 📂 template
│   ├── 📂 context
│   ├── 📂 hooks
│   ├── 📂 pages
│   │   ├── 📂 admin
│   │   ├── 📂 auth
│   │   ├── 📂 dokter
│   │   ├── 📂 petugas
│   │   ├── 📄 AllRoutes.jsx
│   │   └── 📄 ProfilePage.jsx
│   ├── 📂 routes
│   ├── 📂 schemas
│   ├── 📂 services
│   ├── 📂 utils
│   ├── 📄 App.jsx
│   ├── 📄 index.css
│   └── 📄 main.jsx
├── 📂 utils
├── 📄 .gitignore
├── 📄 eslint.config.js
├── 📄 index.html
├── 📄 package.json
├── 📄 package-lock.json
└── 📄 vite.config.js
```

---

## Dependencies Frontend

| Package         | Kegunaan                |
| --------------- | ----------------------- |
| React           | UI Library              |
| React Router    | Routing                 |
| React Query     | Data Fetching & Caching |
| React Hook Form | Form Management         |
| Zod             | Form Validation         |
| Axios           | HTTP Client             |
| JWT Decode      | Decode JWT Token        |
| Tailwind CSS v4 | Styling                 |
| Lucide React    | Icons                   |

---

# 📌 Menjalankan Project

## 1. Clone Repository

```bash
git clone https://github.com/justIsal/mini-clinic-infosys.git

cd mini-clinic-infosys
```

---

## 2. Jalankan Backend

### Jika database masih kosong

```bash
cd backend

npm install

npx prisma migrate dev --name init

npm run dev
```

### Jika sudah mengimpor database `.sql`

```bash
cd backend

npm install

npx prisma generate

npm run dev
```

Backend:

```text
http://localhost:5000
```

---

## 3. Jalankan Frontend

Buka terminal baru.

```bash
cd frontend

npm install

npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

# ✨ Fitur

- 🔐 Login & Authentication (JWT)
- 👨‍⚕️ Manajemen Dokter
- 👩‍⚕️ Manajemen Petugas
- 👤 Data Pasien
- 📝 Pendaftaran Pasien
- ⏳ Sistem Antrean
- 📋 Rekam Medis
- 💊 Resep Obat
- 📊 Dashboard Klinik
- 🔍 Pencarian Data
- ✅ Validasi Form Menggunakan Zod
- 📱 Responsive Interface

---
# 👤 Akun Default

Gunakan akun berikut untuk login ke dalam aplikasi.

| Role | Username | Password |
|------|----------|----------|
| Administrator | `Admin` | `password123` |
| Petugas | `Jhon` | `password123` |
| Dokter | `dr_andi` | `password123` |

> **Catatan:** Akun di atas hanya tersedia apabila menggunakan database bawaan atau telah mengimpor file `.sql` yang disediakan
---

# 🔐 Authentication

Autentikasi menggunakan **JSON Web Token (JWT)**.

Setelah login berhasil:

- Access Token digunakan untuk autentikasi request API.
- Token dikirim melalui header:

```http
Authorization: Bearer <access_token>
```
