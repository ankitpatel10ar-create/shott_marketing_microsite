import Link from "next/link";
import Header from "./components/Header";
import AdvertisementBanner from "./components/AdvertisementBanner";
import Footer from "./components/Footer";

export default function Home() {
  const locations = [
    { id: 'andheri-mumbai', name: 'Mumbai - Andheri', color: 'from-orange-500 to-red-500' },
    { id: 'nesco', name: 'Mumbai - Nesco', color: 'from-teal-500 to-cyan-500' },
    { id: 'pune', name: 'Pune', color: 'from-pink-500 to-purple-500' },
    { id: 'hyderabad', name: 'Hyderabad', color: 'from-blue-500 to-indigo-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1E3C] via-[#1A2C4A] to-[#0A1E3C]">
      {/* Header */}
      <Header badgeText="Select Location" />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:py-20">
        <div className="text-center mb-12 lg:mb-16 px-4">
          <div className="inline-block bg-[#FFE713] text-black px-6 sm:px-10 lg:px-14 py-3 sm:py-4 lg:py-6 rounded-full font-black text-xl sm:text-2xl md:text-3xl lg:text-4xl shadow-2xl mb-6 lg:mb-8 animate-slide-up uppercase tracking-wide" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Get ₹1000 Free Credits
          </div>
          <h1 className="text-white text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 lg:mb-6 animate-slide-up uppercase" style={{ fontFamily: 'var(--font-oswald)', animationDelay: '0.1s' }}>
            Select Your Location
          </h1>
          <p className="text-gray-300 text-base sm:text-lg lg:text-xl animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Register now and get ₹1000 credits to play games at your nearest Shott
          </p>
        </div>

        {/* Location Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12 lg:mb-16">
          {locations.map((location, index) => (
            <Link
              key={location.id}
              href={`/${location.id}`}
              className="group animate-slide-up"
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
            >
              <div className={`bg-gradient-to-r ${location.color} rounded-2xl p-8 lg:p-12 shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-3xl`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-white text-2xl lg:text-4xl font-bold mb-2 lg:mb-3">
                      {location.name}
                    </h2>
                    <p className="text-white/90 text-sm lg:text-lg font-semibold">
                      Click to register →
                    </p>
                  </div>
                  <div className="w-16 h-16 lg:w-24 lg:h-24 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all">
                    <svg className="w-8 h-8 lg:w-12 lg:h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Advertisement Banners */}
        <div className="animate-slide-up max-w-5xl mx-auto" style={{ animationDelay: '0.7s' }}>
          <AdvertisementBanner />
        </div>

        {/* Admin Link */}
        <div className="text-center mt-8">
          <Link 
            href="/admin" 
            className="text-gray-400 hover:text-[#FFE713] text-sm transition-colors"
          >
            Admin Access →
          </Link>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
