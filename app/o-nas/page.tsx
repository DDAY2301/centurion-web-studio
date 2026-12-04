import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = { title: 'O nas', description: 'Spoznajte Lumeli, kreativni digitalni studio pod okriljem Centurion d.o.o.' };

export default function AboutPage() {
  return <AboutClient />;
}
