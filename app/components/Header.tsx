import ShottLogo from './ShottLogo';

interface HeaderProps {
  badgeText?: string;
  maxWidth?: 'md' | 'xl';
}

export default function Header({ badgeText = 'Select Location', maxWidth = 'xl' }: HeaderProps) {
  const maxWidthClass = maxWidth === 'md' ? 'max-w-md lg:max-w-2xl' : 'max-w-7xl';
  
  return (
    <div className="bg-[#0A1E3C] py-4 lg:py-5 px-4 shadow-lg">
      <div className={`${maxWidthClass} mx-auto flex justify-between items-center`}>
        <div className="w-24 sm:w-28 lg:w-32">
          <ShottLogo />
        </div>
        <div className="relative inline-block p-[2px] bg-gradient-to-r from-red-500 via-orange-500 via-yellow-400 to-blue-500 rounded-full">
          <div className="px-3 sm:px-4 py-1.5 sm:py-2 lg:px-5 lg:py-2.5 bg-black text-white text-xs sm:text-sm lg:text-base font-semibold rounded-full whitespace-nowrap">
            {badgeText}
          </div>
        </div>
      </div>
    </div>
  );
}

