export const convertCurrency = async (amount: number, fromCurrency: string, toCurrency: string) => {
  try {
    // Assuming a function fetchConversionRate exists which fetches conversion rate
    const rate = await fetchConversionRate(fromCurrency, toCurrency);
    return amount * rate;
  } catch (error) {
    console.error(`Error converting currency: ${error.message}`);
    return null;
  }
};

export const formatCurrency = (amount: number, currency: string = 'USD') => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
};