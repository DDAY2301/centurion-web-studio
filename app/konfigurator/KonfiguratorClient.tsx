'use client';

import ProjectConfigurator from '@/components/ProjectConfigurator';
import PageIntro from '@/components/PageIntro';
import { localePath } from '@/lib/locales';
import { usePathname } from 'next/navigation';

export default function KonfiguratorClient() {
  const pathname = usePathname();
  const { english } = localePath(pathname);

  return (
    <main id="main">
      <PageIntro
        eyebrow={english ? 'Project Configurator' : 'Konfigurator projekta'}
        title={english ? 'Configure your web project' : 'Konfigurirajte svoj spletni projekt'}
        description={english ? 'Select project type, scope, features and timeline to get a non-binding estimate instantly.' : 'Izberite tip, obseg, funkcionalnosti in časovni okvir za takojšnjo neobvezno oceno.'}
      />
      <ProjectConfigurator />
    </main>
  );
}