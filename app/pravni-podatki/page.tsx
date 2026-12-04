import type { Metadata } from 'next';
import CompanyDetailsContent from '@/components/CompanyDetailsContent';

export const metadata: Metadata = {
  title: 'Pravni podatki',
  description: 'Registrski in kontaktni podatki družbe Centurion d.o.o., nosilke blagovne znamke Lumeli.',
};

export default function LegalNoticePage() {
  return <CompanyDetailsContent />;
}
