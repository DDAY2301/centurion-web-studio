import type { Metadata } from 'next';
import CouponPageContent from '@/components/CouponPageContent';

export const revalidate = 300;
export const metadata: Metadata = {
  title: 'Black Friday kuponi',
  description: 'Lumeli Black Friday 2026: 30 % popusta na spletne strani, prenove, pristajalne strani in digitalne projekte po meri.',
};

export default function CouponsPage() {
  return <CouponPageContent />;
}
