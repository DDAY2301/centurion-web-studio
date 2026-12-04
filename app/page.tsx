import type { Metadata } from 'next';
import HomeClient from './HomeClient';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Lumeli — Oblikovanje in razvoj spletnih strani',
  description: 'Oblikujemo in razvijamo spletne strani, ki vaše podjetje predstavijo jasno, samozavestno in profesionalno. Brez generičnih predlog. S premislekom o vsaki podrobnosti.',
  openGraph: {
    title: 'Lumeli — Oblikovanje in razvoj spletnih strani',
    description: 'Oblikujemo in razvijamo spletne strani, ki vaše podjetje predstavijo jasno, samozavestno in profesionalno.',
    type: 'website',
    locale: 'sl_SI',
    siteName: 'Lumeli',
  },
};

export default function HomePage() {
  return <HomeClient />;
}
