export const calculateTotalMeals = (record) => {
  if (!record) return 0;
  const breakfast = Number(record.breakfast) || 0;
  const lunch = Number(record.lunch) || 0;
  const dinner = Number(record.dinner) || 0;
  const guestMeals = Number(record.guestMeals) || 0;
  return breakfast + lunch + dinner + guestMeals;
};

export const normalizeDate = (dateInput) => {
  const d = dateInput ? new Date(dateInput) : new Date();
  d.setUTCHours(0, 0, 0, 0);
  return d;
};

/**
 * Parses a YYYY-MM month query string (defaulting to the current month)
 * into UTC date boundaries, a YYYY-MM key, and a human-readable month label.
 * Returns null if the provided month string is invalid.
 */
export const parseMonthRange = (monthQuery) => {
  let year;
  let monthIndex;

  if (monthQuery !== undefined && monthQuery !== null && String(monthQuery).trim() !== '') {
    const match = String(monthQuery).trim().match(/^(\d{4})-(0[1-9]|1[0-2])$/);
    if (!match) {
      return null;
    }
    year = Number(match[1]);
    monthIndex = Number(match[2]) - 1;
  } else {
    const now = new Date();
    year = now.getFullYear();
    monthIndex = now.getMonth();
  }

  const startDate = new Date(Date.UTC(year, monthIndex, 1, 0, 0, 0, 0));
  const endDate = new Date(Date.UTC(year, monthIndex + 1, 1, 0, 0, 0, 0));
  const monthKey = `${year}-${String(monthIndex + 1).padStart(2, '0')}`;
  const monthLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(startDate);

  return { startDate, endDate, monthKey, monthLabel };
};
