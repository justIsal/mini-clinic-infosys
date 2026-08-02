import prisma from '../config/prisma.js';
import { catchAsync } from '../utils/catchAsync.js';
import { successResponse } from '../utils/response.js';
import { getDayRangeJakarta } from '../utils/date.js';

export const getAdminDashboardStats = catchAsync(async (req, res, next) => {
  const totalPatients = await prisma.patient.count();
  const totalDoctors = await prisma.user.count({ where: { role: 'Dokter' } });
  const totalStaff = await prisma.user.count({ where: { role: 'Petugas' } });

  const { startOfDay: todayStart, endOfDay: todayEnd } = getDayRangeJakarta();

  const todayNewPatients = await prisma.patient.count({
    where: {
      createdAt: { gte: todayStart, lte: todayEnd },
    },
  });

  const todaysQueues = await prisma.registration.findMany({
    where: {
      visitDate: {
        gte: todayStart,
        lte: todayEnd,
      },
    },
    include: {
      patient: { select: { name: true, medicalRecordNumber: true } },
    },
    orderBy: { queueNumber: 'asc' },
  });

  const todayVisitsCount = todaysQueues.length;

  const statusDistribution = todaysQueues.reduce((acc, q) => {
    acc[q.status] = (acc[q.status] || 0) + 1;
    return acc;
  }, {});

  const poliDistribution = todaysQueues.reduce((acc, q) => {
    acc[q.poli] = (acc[q.poli] || 0) + 1;
    return acc;
  }, {});

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const last7DaysQueues = await prisma.registration.findMany({
    where: {
      visitDate: {
        gte: sevenDaysAgo,
        lte: todayEnd,
      },
    },
    select: {
      visitDate: true,
    },
  });

  const visitsByDay = {};
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    visitsByDay[dateStr] = 0;
  }

  last7DaysQueues.forEach((q) => {
    const dateStr = q.visitDate.toISOString().split('T')[0];
    if (visitsByDay[dateStr] !== undefined) {
      visitsByDay[dateStr]++;
    }
  });

  const last7DaysChart = Object.keys(visitsByDay).map(date => ({
    date,
    count: visitsByDay[date]
  }));

  const recentActivity = [...todaysQueues]
    .sort((a, b) => new Date(b.visitDate) - new Date(a.visitDate))
    .slice(0, 5);

  const data = {
    summary: {
      totalPatients,
      totalDoctors,
      totalStaff,
      todayVisits: todayVisitsCount,
      todayNewPatients,
    },
    statusDistribution,
    poliDistribution,
    last7DaysChart,
    recentActivity,
  };

  successResponse(res, 200, 'Berhasil mengambil data dashboard admin', data);
});
