import type { Metadata } from 'next';
import KontaktClient from './KontaktClient';

export const metadata: Metadata = { title: 'Kontakt', description: 'Začnite pogovor z Lumeli o svoji spletni strani ali digitalnem projektu.' };

export default function ContactPage() {
  return <KontaktClient />;
}
