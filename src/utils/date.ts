import { format, parseISO } from 'date-fns';

export const formatDate = (date: string | Date, formatString: string = 'yyyy-MM-dd') => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatString);
  } catch (error) {
    console.error(`Error formatting date: ${error.message}`);
    return '';
  }
};

export const addDays = (date: Date, days: number) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};