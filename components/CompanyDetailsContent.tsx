import Link from 'next/link';
import { COMPANY_INFO, formatAddress } from '@/lib/company-info';
import { englishPath } from '@/lib/locales';
import LegalPageFrame from '@/components/LegalPageFrame';

export default function CompanyDetailsContent({ english = false }: { english?: boolean }) {
  const t = (sl: string, en: string) => english ? en : sl;
  const href = (path: string) => english ? englishPath(path) : path;
  const company = [
    { label: t('Firma', 'Company name'), value: COMPANY_INFO.legalName },
    { label: t('Sedež', 'Registered office'), value: formatAddress(COMPANY_INFO.address) },
    { label: t('Matična številka', 'Registration number'), value: COMPANY_INFO.registration.registrationNumber },
    { label: t('ID za DDV', 'VAT ID'), value: COMPANY_INFO.registration.vatId },
    { label: t('Zastopnik', 'Legal representative'), value: t('Maj Klemenc, direktor', 'Maj Klemenc, Managing Director') },
  ];
  return (
    <LegalPageFrame english={english} eyebrow="Lumeli · Centurion d.o.o." title={t('Pravni podatki', 'Company details')} description={t('Lumeli je blagovna znamka družbe Centurion d.o.o.', 'Lumeli is a digital studio brand operated by Centurion d.o.o.')}>
      <dl className="divide-y divide-[#cfdace] border-y border-[#cfdace]">
        {company.map(({ label, value }) => (
          <div key={label} className="grid gap-2 py-5 sm:grid-cols-[minmax(0,200px)_1fr] sm:gap-6">
            <dt className="text-sm font-semibold text-[#526b5b]">{label}</dt>
            <dd className="text-base font-medium">{value}</dd>
          </div>
        ))}
        <div className="grid gap-2 py-5 sm:grid-cols-[minmax(0,200px)_1fr] sm:gap-6">
          <dt className="text-sm font-semibold text-[#526b5b]">{t('Kontakt', 'Contact')}</dt>
          <dd className="flex min-w-0 flex-col gap-3">
            {COMPANY_INFO.contact.emails.map(email => <a key={email} href={'mailto:' + email} className="text-[#416b59] underline underline-offset-4 [overflow-wrap:anywhere]">{email}</a>)}
          </dd>
        </div>
      </dl>
      <p className="text-sm leading-7 text-[#53675d]">{t('Za informacije o obdelavi osebnih podatkov glejte', 'For information about personal data processing, see the')} <Link href={href('/politika-zasebnosti')} className="font-semibold underline underline-offset-4">{t('politiko zasebnosti', 'privacy notice')}</Link>.</p>
      <Link href={href('/')} className="inline-flex text-sm font-semibold text-[#416b59] underline underline-offset-4">← Lumeli</Link>
    </LegalPageFrame>
  );
}
