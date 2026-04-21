'use client';

import { useEffect, useState } from 'react';

const banners = [
  {
    id: 1,
    title: "Get Free Game",
    subtitle: "on your birthday celebration",
    type: "Bowling",
    badge: "Strike it. To win it",
    bgColor: "from-red-500 to-orange-500",
  },
  {
    id: 2,
    title: "Pay Once Play Twice*",
    subtitle: "Special Student Offer",
    type: "Gaming",
    badge: "Limited Time Offer",
    bgColor: "from-blue-500 to-cyan-500",
  },
  {
    id: 3,
    title: "50% Off on Beer",
    subtitle: "with 4 games of bowling",
    type: "Bowling",
    badge: "Play More. Get More",
    bgColor: "from-purple-500 to-pink-500",
  },
  {
    id: 4,
    title: "Party Package",
    subtitle: "Special birthday offers",
    type: "Party",
    badge: "Celebrate in Style",
    bgColor: "from-green-500 to-teal-500",
  },
];

export default function AdvertisementBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, 3000); // Change banner every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl shadow-2xl h-[200px] lg:h-[280px]">
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            index === currentIndex ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'
          }`}
        >
          <div className={`w-full h-full bg-gradient-to-r ${banner.bgColor} p-6 sm:p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden`}>
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 lg:w-48 lg:h-48 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 lg:w-40 lg:h-40 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
            
            {/* Content */}
            <div className="relative z-10">
              <div className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 lg:px-4 lg:py-2 rounded-full mb-2 lg:mb-3">
                <span className="text-white text-xs lg:text-sm font-bold uppercase">{banner.type}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white mb-1 lg:mb-2" style={{ fontFamily: 'var(--font-oswald)' }}>
                {banner.title}
              </h3>
              <p className="text-white/90 text-sm sm:text-base lg:text-xl font-medium">
                {banner.subtitle}
              </p>
            </div>
            
            <div className="relative z-10">
              <div className="inline-block bg-white/30 backdrop-blur-sm px-4 py-2 lg:px-6 lg:py-3 rounded-lg">
                <span className="text-white text-xs lg:text-base font-bold">{banner.badge}</span>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? 'bg-white w-6' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

