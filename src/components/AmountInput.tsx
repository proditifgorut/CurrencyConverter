import React from 'react';

interface AmountInputProps {
  value: string;
  onChange: (value: string) => void;
  currency: string;
  label: string;
  readOnly?: boolean;
}

const AmountInput: React.FC<AmountInputProps> = ({
  value,
  onChange,
  currency,
  label,
  readOnly = false,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (newValue === '' || /^\d*\.?\d*$/.test(newValue)) {
      onChange(newValue);
    }
  };

  const formatNumber = (num: string): string => {
    if (!num || num === '.') return num;
    const parts = num.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  };

  const displayValue = readOnly ? formatNumber(value) : value;

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <div className="relative">
        <input
          type="text"
          value={displayValue}
          onChange={handleChange}
          readOnly={readOnly}
          placeholder="0.00"
          className={`w-full px-4 py-3 pr-16 text-lg font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
            readOnly ? 'bg-gray-50 text-gray-700' : 'bg-white text-gray-900'
          }`}
        />
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
          {currency}
        </div>
      </div>
    </div>
  );
};

export default AmountInput;
