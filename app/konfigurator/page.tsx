import type { Metadata } from 'next';
import KonfiguratorClient from './KonfiguratorClient';

export const metadata: Metadata = {
  title: 'Konfigurator projekta | Lumeli',
  description: 'Interaktivni konfigurator za ocenitev vašega spletnega projekta. Izberite tip, obseg, funkcionalnosti in pridobite neobvezno oceno.',
};

export default function KonfiguratorPage() {
  return <KonfiguratorClient />;
}