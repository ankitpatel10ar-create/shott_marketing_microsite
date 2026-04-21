interface FooterProps {
  specificLocation?: string;
}

export default function Footer({ specificLocation }: FooterProps) {
  const allLocations = {
    'andheri-mumbai': {
      name: 'MUMBAI - ANDHERI',
      address: '4th floor, Crystal Point Mall, New Link Rd, Sahayog Nagar, Bhudargarh Colony, Andheri West, Mumbai, Maharashtra 400053',
      mapUrl: 'https://www.google.com/maps/place/Crystal+Point+Mall,+Andheri+West,+Mumbai,+Maharashtra',
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.8076266266266!2d72.8347!3d19.1297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b7e1e1e1e1e1%3A0x1e1e1e1e1e1e1e1e!2sCrystal%20Point%20Mall!5e0!3m2!1sen!2sin!4v1234567890123',
    },
    'nesco': {
      name: 'MUMBAI - NESCO',
      address: 'SHOTT AMUSEMENT LTD, Gate No. -2 NESCO, Near Rajdhani hotel, Goregaon East, Mint Hall, Mumbai - 400063',
      mapUrl: 'https://www.google.com/maps/place/NESCO,+Goregaon+East,+Mumbai',
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.1234!2d72.8654!3d19.1654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b7654321!2sNesco%20IT%20Park!5e0!3m2!1sen!2sin!4v1234567890123',
    },
    'pune': {
      name: 'PUNE',
      address: 'SHOTT, 1st Floor, KOPA Mall, Mundhwa Rd, Koregaon Park Annexe, Pune, Maharashtra 411001',
      mapUrl: 'https://www.google.com/maps/place/KOPA+Mall,+Mundhwa+Rd,+Koregaon+Park+Annexe,+Pune',
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.1234!2d73.9234!3d18.5654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c1234567!2sPhoenix%20Marketcity!5e0!3m2!1sen!2sin!4v1234567890123',
    },
    'pune22Ani': {
      name: 'PUNE',
      address: 'SHOTT, 1st Floor, KOPA Mall, Mundhwa Rd, Koregaon Park Annexe, Pune, Maharashtra 411001',
      mapUrl: 'https://www.google.com/maps/place/KOPA+Mall,+Mundhwa+Rd,+Koregaon+Park+Annexe,+Pune',
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.1234!2d73.9234!3d18.5654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c1234567!2sPhoenix%20Marketcity!5e0!3m2!1sen!2sin!4v1234567890123',
    },
    'hyderabad': {
      name: 'HYDERABAD',
      address: 'Shott, Ground floor, Gate no 8 Sattva Knowledge City, Unit -2 Orwell block, Silpa Gram Craft Village, Madhapur, Hyderabad, Telangana-500081',
      mapUrl: 'https://www.google.com/maps/place/Sattva+Knowledge+City,+Madhapur,+Hyderabad',
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.1234!2d78.3654!3d17.4454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91234567!2sInorbit%20Mall!5e0!3m2!1sen!2sin!4v1234567890123',
    },
  };

  // If specificLocation is provided, show only that location
  // Otherwise show all locations (for home page)
  const locationsToShow = specificLocation 
    ? [allLocations[specificLocation as keyof typeof allLocations]]
    : Object.values(allLocations);

  return (
    <footer>
      {/* Yellow Section - Location Details */}
      <div className="bg-[#FFE713] py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {locationsToShow.length === 1 ? (
            // Single location - location details only
            <div className="max-w-4xl mx-auto">
              {/* Location Details */}
              <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-2xl">
                <h3 className="text-xl sm:text-2xl font-bold text-[#0A1E3C] mb-3" style={{ fontFamily: 'var(--font-oswald)' }}>
                  {locationsToShow[0].name}
                </h3>
                <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                  {locationsToShow[0].address}
                </p>
                
                {/* Contact Information - Single Line */}
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 text-xs sm:text-sm">
                  <a href="mailto:enquiry@shott.in" className="flex items-center gap-1.5 text-gray-700 hover:text-[#0A1E3C] font-semibold">
                    <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                    enquiry@shott.in
                  </a>
                  <span className="text-gray-400 hidden sm:inline">•</span>
                  <a href="tel:18004199055" className="flex items-center gap-1.5 text-gray-700 hover:text-[#0A1E3C] font-semibold">
                    <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    1800 419 9055
                  </a>
                </div>

                {/* Get Directions Button with Gradient Border */}
                <div className="inline-block p-[2px] bg-gradient-to-r from-purple-500 via-pink-500 via-orange-500 via-yellow-400 to-green-500 rounded-full">
                  <a
                    href={locationsToShow[0].mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-black text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-gray-900 transition-all uppercase"
                    style={{ fontFamily: 'var(--font-montserrat)' }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
          ) : (
          // Multiple locations - grid layout (for home page)
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {locationsToShow.map((location) => (
              <div key={location.name} className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-bold text-[#0A1E3C] mb-3 uppercase" style={{ fontFamily: 'var(--font-oswald)' }}>
                  {location.name}
                </h3>
                <p className="text-xs text-gray-700 mb-4 leading-relaxed line-clamp-2">
                  {location.address}
                </p>
                
                <div className="mb-4">
                  <div className="inline-block p-[2px] bg-gradient-to-r from-purple-500 via-pink-500 via-orange-500 to-green-500 rounded-full">
                    <a
                      href={location.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-xs font-bold hover:bg-gray-900 transition-all uppercase"
                      style={{ fontFamily: 'var(--font-montserrat)' }}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      Directions
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        </div>
      </div>

      {/* Copyright Section */}
      <div className="bg-[#0A1E3C] py-6 px-4">
        <div className="max-w-7xl mx-auto text-center">
              <p className="text-white/80 text-sm">
            Copyright © 2025 Shott
              </p>
        </div>
      </div>
    </footer>
  );
}

