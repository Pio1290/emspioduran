'use client';

import { AppShell } from '@/components/layout/AppShell';
import { ServiceWorkerRegistration } from '@/components/providers/ServiceWorkerRegistration';
import { OnboardingTour } from '@/components/providers/OnboardingTour';

export default function Home() {
  return (
    <>
      <ServiceWorkerRegistration />
      <AppShell />
      <OnboardingTour />
    </>
  );
}
