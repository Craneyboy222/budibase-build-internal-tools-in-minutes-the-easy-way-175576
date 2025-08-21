export const formatCurrency = (amount: number, currency: string = 'USD') => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
};

export const formatDate = (date: Date, locale: string = 'en-US') => {
  return new Intl.DateTimeFormat(locale).format(date);
};

export const formatNumber = (number: number, locale: string = 'en-US') => {
  return new Intl.NumberFormat(locale).format(number);
};