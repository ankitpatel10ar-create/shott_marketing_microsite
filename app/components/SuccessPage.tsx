'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import ShottLogo from './ShottLogo';
import Footer from './Footer';
import { trackSuccess } from '@/lib/analytics';

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

interface SuccessPageProps {
  locationName: string;
  couponCode: string;
  location?: string;
}

export default function SuccessPage({ locationName, couponCode, location }: SuccessPageProps) {
  const router = useRouter();
  const pathname = usePathname();
  const ticketRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [countdown, setCountdown] = useState(120); // 2 minutes

  // Track success event immediately on page load if URL matches /success
  useEffect(() => {
    if (typeof window !== 'undefined' && pathname && pathname.endsWith('/success')) {
      // Track to Google Analytics
      if (location) {
        trackSuccess(location, couponCode);
      }

      // Track to Facebook Pixel
      if (typeof window !== 'undefined' && window.fbq) {
        window.fbq('track', 'CompleteRegistration', {
          content_name: 'Registration Success',
          content_category: 'Conversion',
          value: 1000,
          currency: 'INR',
        });
      }
    }
  }, [pathname, location, couponCode]);

  // Countdown timer to redirect
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          router.push('https://www.shott.in');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [router]);

  const handleDownload = async () => {
    if (!ticketRef.current) return;

    setDownloading(true);

    try {
      // Hide elements that shouldn't be in the PDF
      const circles = ticketRef.current.parentElement?.querySelectorAll('.absolute.top-1\\/2');
      circles?.forEach(el => (el as HTMLElement).style.display = 'none');

      // Wait for render
      await new Promise(resolve => setTimeout(resolve, 100));

      // Take screenshot of the exact ticket design
      const canvas = await html2canvas(ticketRef.current, {
        backgroundColor: null,
        scale: 3,
        useCORS: true,
        allowTaint: true,
        logging: true,
        foreignObjectRendering: true,
      });

      // Restore hidden elements
      circles?.forEach(el => (el as HTMLElement).style.display = '');

      // Convert to image
      const imgData = canvas.toDataURL('image/png', 1.0);

      // Create PDF with screenshot
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      // Yellow background
      pdf.setFillColor(255, 231, 19);
      pdf.rect(0, 0, 210, 297, 'F');

      // Calculate dimensions to fit ticket
      const maxWidth = 180;
      const imgWidth = maxWidth;
      const imgHeight = (canvas.height * maxWidth) / canvas.width;

      // Center the ticket image
      const xPos = (210 - imgWidth) / 2;
      const yPos = 40;

      // Add header
      pdf.setFontSize(24);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(10, 30, 60);
      pdf.text('SHOTT GAMING ZONE', 105, 20, { align: 'center' });
      
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      pdf.text('Your Free Gaming Credits', 105, 30, { align: 'center' });

      // Add the ticket screenshot
      pdf.addImage(imgData, 'PNG', xPos, yPos, imgWidth, imgHeight);

      // Add footer
      const footerY = yPos + imgHeight + 15;
      if (footerY < 280) {
        pdf.setFontSize(10);
        pdf.setTextColor(60, 60, 60);
        pdf.text('Present this coupon at the counter', 105, footerY, { align: 'center' });
        pdf.text('enquiry@shott.in | 1800 419 9055 | www.shott.in', 105, footerY + 6, { align: 'center' });
      }

      // Save the PDF
      pdf.save(`Shott-Coupon-${couponCode}.pdf`);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      
      // Simple fallback - try direct canvas download as PNG
      try {
        if (!ticketRef.current) return;
        
        const canvas = await html2canvas(ticketRef.current, {
          backgroundColor: '#FFE713',
          scale: 2,
        });
        
        const link = document.createElement('a');
        link.download = `Shott-Coupon-${couponCode}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      } catch (fallbackError) {
        alert('Download failed. Please screenshot this page.');
      }
    } finally {
      setDownloading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1E3C] via-[#1A2C4A] to-[#0A1E3C] flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        {/* Success Animation */}
        <div className="text-center animate-slide-up">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#FFE713] rounded-full mb-4">
            <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-4xl font-black text-white mb-2 uppercase" style={{ fontFamily: 'var(--font-oswald)' }}>
            Congratulations! 🎉
          </h1>
          <p className="text-[#FFE713] text-lg font-semibold">
            {location === 'pune22Ani' 
              ? 'Your Bowling is Ready to Play!' 
              : 'Your ₹1000 Gaming Credits Are Ready!'}
          </p>
        </div>

        {/* Ticket */}
        <div 
          ref={ticketRef}
          className="relative animate-slide-up"
          style={{ animationDelay: '0.2s' }}
        >
          {/* Ticket Background with Perforated Edges */}
          <div className="relative bg-[#FFE713] rounded-2xl overflow-hidden shadow-2xl">
            {/* Top perforation */}
            <div className="absolute top-0 left-0 right-0 h-4 bg-[#0A1E3C]" style={{
              backgroundImage: 'radial-gradient(circle at 50% 0%, transparent 8px, #FFE713 8px)',
              backgroundSize: '20px 20px',
              backgroundPosition: '0 0',
            }}></div>

            {/* Main Content */}
            <div className="pt-8 pb-6 px-6">
              {/* Logo */}
              <div className="flex justify-between items-start mb-6">
                <img 
                  src="/shott-logo.png" 
                  alt="Shott Logo" 
                  className="w-20 h-auto"
                  crossOrigin="anonymous"
                />
                <div className="text-right">
                  <div className="text-xs font-semibold text-[#0A1E3C]">
                    {locationName}
                  </div>
                </div>
              </div>

              {/* Coupon Code */}
              <div className="text-center py-6 bg-white rounded-xl shadow-inner mb-6">
                <div className="text-sm font-semibold text-gray-600 mb-2">
                  YOUR COUPON CODE
                </div>
                <div className="text-4xl font-black text-[#0A1E3C] tracking-wider mb-2 font-mono">
                  {couponCode}
                </div>
                <div className="text-xs text-gray-500">
                  Show this code at the counter
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3 text-sm text-[#0A1E3C]">
                {location !== 'pune22Ani' && (
                <div className="flex justify-between">
                  <span className="font-semibold">Gaming Credits:</span>
                  <span className="font-bold">₹1000</span>
                </div>
                )}
                <div className="flex justify-between">
                  <span className="font-semibold">Valid Till:</span>
                  <span className="font-bold">{location === 'pune22Ani' ? '27th November 2025' : '31st Dec 2025'}</span>
                </div>
                <div className="border-t-2 border-dashed border-[#0A1E3C] pt-3 mt-3">
                  <p className="text-xs leading-relaxed">
                    {location === 'pune22Ani' ? (
                      <strong>Bowling and Liquor at ₹22 Offer - *T&C Apply</strong>
                    ) : (
                      <>
                        <strong>Terms and Conditions:</strong><br />
                        • Offer applicable on slab recharges at the counter only<br />
                        • Offer code can be used only once<br />
                        • Only one offer code can be generated per number<br />
                        • Offer code must be shown at the time of recharge<br />
                        • No 2 recharge offers / discounts can be clubbed in same transaction
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom perforation */}
            <div className="absolute bottom-0 left-0 right-0 h-4 bg-[#0A1E3C]" style={{
              backgroundImage: 'radial-gradient(circle at 50% 100%, transparent 8px, #FFE713 8px)',
              backgroundSize: '20px 20px',
              backgroundPosition: '0 0',
            }}></div>
          </div>

          {/* Decorative circles on sides */}
          <div className="absolute top-1/2 -left-4 w-8 h-8 bg-[#0A1E3C] rounded-full transform -translate-y-1/2"></div>
          <div className="absolute top-1/2 -right-4 w-8 h-8 bg-[#0A1E3C] rounded-full transform -translate-y-1/2"></div>
        </div>

        {/* Download Button - Hidden for now */}
        {/* <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="w-full bg-[#FFE713] text-black py-4 px-6 rounded-[40px] font-bold text-base uppercase hover:bg-[#FFD700] active:scale-95 transition-all shadow-xl disabled:opacity-50 flex items-center justify-center gap-2 tracking-wide"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            {downloading ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Downloading...
              </>
            ) : (
              <>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Coupon
              </>
            )}
          </button>
        </div> */}

        {/* Redirect Notice */}
        <div className="text-center text-white text-sm animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <p className="mb-2">
            Redirecting to main page in{' '}
            <span className="font-bold text-[#FFE713]">{formatTime(countdown)}</span>
          </p>
          <a 
            href="https://www.shott.in" 
            className="text-[#FFE713] hover:underline"
          >
            Go now →
          </a>
        </div>

        {/* SMS Notice */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-white text-sm text-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
          <div className="flex items-center justify-center gap-2 mb-2">
            <svg className="w-5 h-5 text-[#FFE713]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            <span className="font-semibold">SMS Sent!</span>
          </div>
          <p className="text-xs">
            Your coupon code has been sent via SMS for your convenience.
          </p>
        </div>
      </div>
      </div>

      {/* Footer */}
      <Footer specificLocation={location} />
    </div>
  );
}

