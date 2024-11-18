import { format } from 'date-fns';

export function calculateDateRange(startDate: string, endDate: string): string {
  if (!startDate || !endDate) return 'Date range unavailable';

  const formattedStartDate = format(new Date(startDate), 'MMM dd');
  const formattedEndDate = format(new Date(endDate), 'MMM dd');

  return `${formattedStartDate} - ${formattedEndDate}`;
}
