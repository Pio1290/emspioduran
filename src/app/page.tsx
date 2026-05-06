'use client';

import { AppShell } from '@/components/layout/AppShell';
import { ServiceWorkerRegistration } from '@/components/providers/ServiceWorkerRegistration';

export default function Home() {
  return (
    <>
      <ServiceWorkerRegistration />
      <AppShell />
    </>
  );
}
