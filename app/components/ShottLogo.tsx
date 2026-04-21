import Image from 'next/image';

export default function ShottLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <Image 
        src="/shott-logo.png" 
        alt="Shott Logo" 
        width={120} 
        height={40}
        priority
        className="h-auto w-full"
      />
    </div>
  );
}

