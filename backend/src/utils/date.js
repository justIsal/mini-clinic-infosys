export const getDayRangeJakarta = (dateInput = new Date()) => {
  const d = new Date(dateInput);
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const parts = formatter.formatToParts(d);
  const year = parts.find((p) => p.type === 'year').value;
  const month = parts.find((p) => p.type === 'month').value;
  const day = parts.find((p) => p.type === 'day').value;

  const startOfDay = new Date(`${year}-${month}-${day}T00:00:00.000+07:00`);
  const endOfDay = new Date(`${year}-${month}-${day}T23:59:59.999+07:00`);

  return { startOfDay, endOfDay };
};
