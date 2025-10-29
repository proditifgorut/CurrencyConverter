import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { Currency } from '../types/currency';
import { currencies } from '../data/currencies';

interface CurrencySelectProps {
  value: Currency;
  onChange: (currency: Currency) => void;
  label: string;
}

const CurrencySelect: React.FC<CurrencySelectProps> = ({ value, onChange, label }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredCurrencies = currencies.filter(
    currency =>
      currency.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      currency.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (currency: Currency) => {
    onChange(currency);
    setIsOpen(false);
    setSearchQuery('');
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 flex items-center justify-between hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{value.flag}</span>
          <div className="text-left">
            <div className="font-semibold text-gray-900">{value.code}</div>
            <div className="text-xs text-gray-500">{value.name}</div>
          </div>
        </div>
        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-xl max-h-80 overflow-hidden">
          <div className="p-3 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Cari mata uang..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                autoFocus
              />
            </div>
          </div>
          <div className="overflow-y-auto max-h-64">
            {filteredCurrencies.map((currency) => (
              <button
                key={currency.code}
                type="button"
                onClick={() => handleSelect(currency)}
                className={`w-full px-4 py-3 flex items-center gap-3 hover:bg-blue-50 transition-colors ${
                  value.code === currency.code ? 'bg-blue-50' : ''
                }`}
              >
                <span className="text-2xl">{currency.flag}</span>
                <div className="text-left flex-1">
                  <div className="font-semibold text-gray-900">{currency.code}</div>
                  <div className="text-xs text-gray-500">{currency.name}</div>
                </div>
                {value.code === currency.code && (
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                )}
              </button>
            ))}
            {filteredCurrencies.length === 0 && (
              <div className="px-4 py-8 text-center text-gray-500">
                Tidak ada mata uang yang ditemukan
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CurrencySelect;
