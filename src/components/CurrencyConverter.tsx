import React, { useState, useEffect } from 'react';
import { ArrowDownUp, RefreshCw, TrendingUp } from 'lucide-react';
import CurrencySelect from './CurrencySelect';
import AmountInput from './AmountInput';
import { Currency } from '../types/currency';
import { getCurrencyByCode } from '../data/currencies';
import { fetchExchangeRates } from '../services/exchangeRateService';

const CurrencyConverter: React.FC = () => {
  const [fromCurrency, setFromCurrency] = useState<Currency>(getCurrencyByCode('USD')!);
  const [toCurrency, setToCurrency] = useState<Currency>(getCurrencyByCode('IDR')!);
  const [amount, setAmount] = useState<string>('100');
  const [convertedAmount, setConvertedAmount] = useState<string>('0');
  const [exchangeRate, setExchangeRate] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const loadExchangeRates = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchExchangeRates(fromCurrency.code);
      const rate = data.rates[toCurrency.code] || 0;
      setExchangeRate(rate);
      setLastUpdated(new Date());
      
      const numAmount = parseFloat(amount) || 0;
      const result = numAmount * rate;
      setConvertedAmount(result.toFixed(2));
    } catch (err) {
      setError('Gagal memuat data kurs. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExchangeRates();
  }, [fromCurrency, toCurrency]);

  useEffect(() => {
    const numAmount = parseFloat(amount) || 0;
    const result = numAmount * exchangeRate;
    setConvertedAmount(result.toFixed(2));
  }, [amount, exchangeRate]);

  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Konversi Mata Uang</h2>
            <p className="text-blue-100 text-sm mt-1">Kurs real-time dan akurat</p>
          </div>
          <TrendingUp className="w-8 h-8 text-blue-200" />
        </div>
      </div>

      <div className="p-6 space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
            {error}
          </div>
        )}

        <div>
          <AmountInput
            value={amount}
            onChange={setAmount}
            currency={fromCurrency.code}
            label="Jumlah"
          />
        </div>

        <div>
          <CurrencySelect
            value={fromCurrency}
            onChange={setFromCurrency}
            label="Dari"
          />
        </div>

        <div className="flex justify-center -my-2">
          <button
            onClick={handleSwapCurrencies}
            className="bg-white border-2 border-gray-200 rounded-full p-3 hover:bg-blue-50 hover:border-blue-500 transition-all transform hover:scale-110 active:scale-95 shadow-md"
            disabled={loading}
          >
            <ArrowDownUp className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div>
          <CurrencySelect
            value={toCurrency}
            onChange={setToCurrency}
            label="Ke"
          />
        </div>

        <div>
          <AmountInput
            value={convertedAmount}
            onChange={() => {}}
            currency={toCurrency.code}
            label="Hasil Konversi"
            readOnly
          />
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Kurs saat ini:</span>
            <button
              onClick={loadExchangeRates}
              disabled={loading}
              className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Perbarui
            </button>
          </div>
          <div className="text-lg font-bold text-gray-900">
            1 {fromCurrency.code} = {exchangeRate.toFixed(4)} {toCurrency.code}
          </div>
          {lastUpdated && (
            <div className="text-xs text-gray-500 mt-2">
              Terakhir diperbarui: {formatTime(lastUpdated)}
            </div>
          )}
        </div>
      </div>

      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          Data kurs ditampilkan untuk referensi. Kurs aktual dapat berbeda.
        </p>
      </div>
    </div>
  );
};

export default CurrencyConverter;
