import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
  className?: string;
  loading?: boolean;
}

export default function Button({
  children,
  onClick,
  type = 'button',
  disabled = false,
  variant = 'primary',
  className = '',
  loading = false,
}: ButtonProps) {
  const baseStyles = 'w-full py-3 px-6 sm:py-3.5 lg:py-4 lg:px-8 rounded-[40px] font-bold text-sm sm:text-base lg:text-xl uppercase transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed tracking-wide';
  
  const variantStyles = {
    primary: 'bg-[#FFE713] text-black hover:bg-[#FFD700] active:scale-95 shadow-lg font-montserrat',
    secondary: 'bg-[#0A1E3C] text-white hover:bg-[#1A2C4A] active:scale-95 shadow-lg font-montserrat',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Processing...
        </span>
      ) : (
        children
      )}
    </button>
  );
}

