import type { Metadata } from 'next';
import PartnerjiClient from './PartnerjiClient';

export const metadata: Metadata = {
  title: 'Partnerji | Lumeli',
  description: 'Postanite partner Lumeli. Referalni, tehniški in agencijski partnerji s specialnimi pogoji in podporo.',
};

export default function PartnerjiPage() {
  return <PartnerjiClient />;
}