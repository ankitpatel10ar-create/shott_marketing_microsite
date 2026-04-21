'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import SuccessPage from '@/app/components/SuccessPage';

function SuccessContent() {
  const searchParams = useSearchParams();
  const couponCode = searchParams.get('coupon') || '';

  if (!couponCode) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0A1E3C] text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Invalid Access</h1>
          <p>No coupon code found.</p>
        </div>
      </div>
    );
  }

  return <SuccessPage locationName="Mumbai - Andheri" couponCode={couponCode} location="andheri-mumbai" />;
}

export default function AndheriMumbaiSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#0A1E3C]">
        <div className="text-white">Loading...</div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}

