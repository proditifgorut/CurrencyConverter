import axios from 'axios';
import { ExchangeRates } from '../types/currency';

const API_BASE_URL = 'https://api.exchangerate-api.com/v4/latest';

export const fetchExchangeRates = async (baseCurrency: string): Promise<ExchangeRates> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/${baseCurrency}`);
    return {
      base: response.data.base,
      rates: response.data.rates,
      timestamp: response.data.time_last_updated,
    };
  } catch (error) {
    throw new Error('Gagal mengambil data kurs mata uang');
  }
};

export const convertCurrency = (
  amount: number,
  fromRate: number,
  toRate: number
): number => {
  return (amount / fromRate) * toRate;
};
