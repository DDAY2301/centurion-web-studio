import type { Metadata } from 'next';
import StoritveClient from './StoritveClient';

export const metadata: Metadata = { title: 'Storitve', description: 'Oblikovanje, izdelava in izboljševanje spletnih strani z Lumeli.' };

export default function StoritvePage() {
  return <StoritveClient />;
}
