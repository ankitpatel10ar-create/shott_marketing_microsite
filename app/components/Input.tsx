import React from 'react';

interface InputProps {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  maxLength?: number;
  pattern?: string;
  disabled?: boolean;
}

export default function Input({
  label,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  required = false,
  maxLength,
  pattern,
  disabled = false,
}: InputProps) {
  return (
    <div className="w-full">
      <label className="block text-[#0A1E3C] font-semibold mb-1.5 lg:mb-2 text-xs sm:text-sm lg:text-base">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        pattern={pattern}
        disabled={disabled}
        className="w-full px-3 py-2.5 sm:px-4 sm:py-3 lg:px-6 lg:py-4 border-2 border-gray-300 rounded-lg focus:border-[#FFE713] focus:outline-none focus:ring-2 focus:ring-[#FFE713] focus:ring-opacity-50 transition-all text-sm sm:text-base lg:text-lg disabled:bg-gray-100 disabled:cursor-not-allowed"
      />
    </div>
  );
}

