import type { Metadata } from 'next';
import QuotePageContent from '@/components/QuotePageContent';

export const revalidate = 300;

export const metadata: Metadata = { title: 'Ponudba', description: 'Kako poteka priprava ponudbe za spletno stran ali digitalni projekt pri Lumeli.' };

export default function PonudbaPage() {
  return <QuotePageContent />;
}
