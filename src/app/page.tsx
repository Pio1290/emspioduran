'use client';

import { AppShell } from '@/components/layout/AppShell';
import { ServiceWorkerRegistration } from '@/components/providers/ServiceWorkerRegistration';
import { OnboardingTour } from '@/components/providers/OnboardingTour';
import { I18nProvider } from '@/lib/i18n';

export default function Home() {
  return (
    <I18nProvider>
      <ServiceWorkerRegistration />
      <AppShell />
      <OnboardingTour />
    </I18nProvider>
  );
}
