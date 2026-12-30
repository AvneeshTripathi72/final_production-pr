"use client";

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

const ContactModal = dynamic(() => import('@/app/components/common/ContactModal'), { ssr: false });
const RegisterModal = dynamic(() => import('@/app/components/common/RegisterModal'), { ssr: false });
const GoogleAdsOfferInstantForm = dynamic(() => import('@/app/components/campaign/GoogleAdsOfferInstantForm'), { ssr: false });
const DiwaliOfferBookingForm = dynamic(() => import('@/app/components/campaign/DiwaliOfferBookingForm'), { ssr: false });
const FloatingWhatsApp = dynamic(() => import('@/app/components/common/FloatingWhatsApp'), { ssr: false });
const AIAssistantModal = dynamic(() => import('@/app/components/common/AIAssistantModal'), { ssr: false });
const Tracker = dynamic(() => import('@/app/components/common/Tracker'), { ssr: false });
const InspectGuard = dynamic(() => import('@/app/components/common/InspectGuard'), { ssr: false });

export default function DeferredLayoutWidgets() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => setReady(true), { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!ready) return null;

  return (
    <>
      <ContactModal />
      <RegisterModal />
      <GoogleAdsOfferInstantForm />
      <DiwaliOfferBookingForm />
      <FloatingWhatsApp />
      <AIAssistantModal />
      <Tracker />
      <InspectGuard />
    </>
  );
}
