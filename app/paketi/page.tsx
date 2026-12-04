import type { Metadata } from 'next';
import PaketiClient from './PaketiClient';

export const revalidate = 300;

export const metadata: Metadata = { title: 'Paketi', description: 'Primerjajte tri izhodišča za spletni projekt pri Lumeli.' };

export default function PaketiPage() {
  return <PaketiClient />;
}
