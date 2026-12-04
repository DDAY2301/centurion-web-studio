'use client';

import PartnershipPage from '@/components/PartnershipPage';
import PageIntro from '@/components/PageIntro';
import { localePath } from '@/lib/locales';
import { usePathname } from 'next/navigation';

export default function PartnerjiClient() {
  const pathname = usePathname();
  const { english } = localePath(pathname);

  return (
    <main id="main">
      <PartnershipPage />
    </main>
  );
}