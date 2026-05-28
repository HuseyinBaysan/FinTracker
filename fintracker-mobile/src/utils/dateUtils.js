export const getCycleDates = (billingCycleDay = 1, referenceDate = new Date()) => {
  const now = new Date(referenceDate);
  let startMonth = now.getMonth();
  let startYear = now.getFullYear();

  // If today is before the billing cycle day, the cycle started last month
  if (now.getDate() < billingCycleDay) {
    startMonth -= 1;
    if (startMonth < 0) {
      startMonth = 11;
      startYear -= 1;
    }
  }

  const startDate = new Date(startYear, startMonth, billingCycleDay);
  
  // End date is one month after start date, minus 1 millisecond
  const endDate = new Date(startYear, startMonth + 1, billingCycleDay);
  endDate.setMilliseconds(-1);

  return { startDate, endDate };
};

export const formatDateText = (date) => {
  const months = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  return `${date.getDate()} ${months[date.getMonth()]}`;
};
