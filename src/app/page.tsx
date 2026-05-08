'use client';

import { AppShell } from '@/components/layout/AppShell';
import { ServiceWorkerRegistration } from '@/components/providers/ServiceWorkerRegistration';
import { OnboardingTour } from '@/components/providers/OnboardingTour';
import { CapacitorProvider } from '@/components/providers/CapacitorProvider';
import { I18nProvider } from '@/lib/i18n';

export default function Home() {
  return (
    <I18nProvider>
      <CapacitorProvider>
        <ServiceWorkerRegistration />
        <AppShell />
        <OnboardingTour />
      </CapacitorProvider>
    </I18nProvider>
  );
}
