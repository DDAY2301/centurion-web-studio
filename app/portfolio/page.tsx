import type { Metadata } from 'next';
import PortfolioClient from './PortfolioClient';

export const metadata: Metadata = {
  title: 'Reference',
  description: 'Izbor spletnih projektov Lumeli: BlogLab, Black Raven Solutions, Zavod ZZT in Moj Glas Šteje.',
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
