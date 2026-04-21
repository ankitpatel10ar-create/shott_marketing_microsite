'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import toast from 'react-hot-toast';
import Header from './Header';
import Input from './Input';
import Button from './Button';
import OTPInput from './OTPInput';
import AdvertisementBanner from './AdvertisementBanner';
import Footer from './Footer';
import API_URL from '@/lib/api';
import { trackFormFilled, trackFormSubmitted, trackFormCompleted, trackResendOTP, trackPageView } from '@/lib/analytics';

interface LocationLandingProps {
  location: string;
  locationName: string;
}

type Step = 'details' | 'otp' | 'success';

export default function LocationLanding({ location, locationName }: LocationLandingProps) {
  const router = useRouter();
  const [step, setStep] = useState<Step>('details');
  const [loading, setLoading] = useState(false);
  
  // Form state
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [formFilledTracked, setFormFilledTracked] = useState(false);

  // Track page view with traffic source on mount
  useEffect(() => {
    trackPageView(location);
  }, [location]);

  // Track when form is filled (both name and mobile entered)
  useEffect(() => {
    if (name.trim() && mobile.length === 10 && !formFilledTracked && step === 'details') {
      trackFormFilled(location);
      setFormFilledTracked(true);
    }
  }, [name, mobile, location, formFilledTracked, step]);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      toast.error('Please enter your name');
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      toast.error('Please enter a valid 10-digit mobile number');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/send-otp`, {
        mobile,
        location,
      });

      if (response.data.success) {
        toast.success(response.data.message);
        trackFormSubmitted(location);
        setStep('otp');
      }
    } catch (error: any) {
      if (error.response?.data?.alreadyRegistered) {
        toast.error(error.response.data.error);
        // Optionally redirect to their existing coupon
      } else {
        toast.error(error.response?.data?.error || 'Failed to send OTP');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();

    if (otp.length !== 4) {
      toast.error('Please enter the complete 4-digit OTP');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/verify-otp`, {
        name,
        mobile,
        otp,
        location,
      });

      if (response.data.success) {
        toast.success('Registration successful! 🎉');
        trackFormCompleted(location, response.data.user.coupon_code);
        // Redirect to congratulations page
        router.push(`/${location}/success?coupon=${response.data.user.coupon_code}`);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to verify OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/send-otp`, {
        mobile,
        location,
      });

      if (response.data.success) {
        toast.success('OTP resent successfully!');
        trackResendOTP(location);
        setOtp('');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to resend OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1E3C] via-[#1A2C4A] to-[#0A1E3C] flex flex-col">
      {/* Header */}
      <Header badgeText={locationName} maxWidth="md" />

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
        <div className="w-full max-w-md lg:max-w-2xl">
          {/* Offer Badge */}
          <div className="text-center mb-6 lg:mb-10 animate-slide-up">
            <div className={`inline-block bg-[#FFE713] text-black px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-5 rounded-full font-black shadow-2xl uppercase tracking-wide ${location === 'pune22Ani' ? 'text-sm sm:text-lg lg:text-2xl max-w-full break-words' : 'text-lg sm:text-2xl lg:text-4xl whitespace-nowrap'}`} style={{ fontFamily: 'var(--font-montserrat)' }}>
              {location === 'pune22Ani' ? 'Bowling and Liquor at ₹22 Offer' : 'Get ₹1000 Free Credits'}
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-5 sm:p-8 lg:p-12 animate-slide-up mx-2 sm:mx-0" style={{ animationDelay: '0.1s' }}>
            {step === 'details' && (
              <form onSubmit={handleSendOTP} className="space-y-5 lg:space-y-8">
                <div className="text-center mb-4 lg:mb-8">
                  <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#0A1E3C] mb-2 lg:mb-4" style={{ fontFamily: 'var(--font-oswald)' }}>
                    REGISTER NOW!
                  </h2>
                  <p className="text-gray-600 text-xs sm:text-sm lg:text-lg">
                    {location === 'pune22Ani' 
                      ? 'Enter your details to get Bowling and Liquor only in 22 Rs.' 
                      : 'Enter your details to get 1,000 free on your next recharge'}
                  </p>
                </div>

                <Input
                  label="Full Name"
                  type="text"
                  value={name}
                  onChange={setName}
                  placeholder="Enter your name"
                  required
                />

                <Input
                  label="Mobile Number"
                  type="tel"
                  value={mobile}
                  onChange={setMobile}
                  placeholder="10-digit mobile number"
                  required
                  maxLength={10}
                  pattern="[0-9]{10}"
                />

                <Button type="submit" loading={loading}>
                  Generate OTP
                </Button>
              </form>
            )}

            {step === 'otp' && (
              <form onSubmit={handleVerifyOTP} className="space-y-5 lg:space-y-8">
                <div className="text-center mb-4 lg:mb-8">
                  <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#0A1E3C] mb-2 lg:mb-4" style={{ fontFamily: 'var(--font-oswald)' }}>
                    VERIFY OTP
                  </h2>
                  <p className="text-gray-600 text-xs sm:text-sm lg:text-lg">
                    Enter the 4-digit code sent to <br />
                    <span className="font-semibold text-[#0A1E3C]">{mobile}</span>
                  </p>
                </div>

                <div className="py-4">
                  <OTPInput value={otp} onChange={setOtp} length={4} />
                </div>

                <Button type="submit" loading={loading}>
                  Verify & Submit
                </Button>

                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={loading}
                  className="w-full text-[#0A1E3C] font-semibold text-sm hover:underline"
                >
                  Didn't receive? Resend OTP
                </button>

                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="w-full text-gray-500 text-sm hover:underline"
                >
                  ← Back to edit details
                </button>
              </form>
            )}
          </div>

          {/* Advertisement Banners */}
          <div className="mt-6 lg:mt-12 animate-slide-up mx-2 sm:mx-0" style={{ animationDelay: '0.2s' }}>
            <AdvertisementBanner />
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer specificLocation={location} />
    </div>
  );
}

