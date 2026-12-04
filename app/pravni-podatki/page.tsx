import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Pravni podatki | Legal notice',
  description: 'Registrski in kontaktni podatki družbe Centurion d.o.o., nosilke blagovne znamke Lumeli.',
};

const company = [
  { label: 'Firma / Company name', value: 'CENTURION, trgovina in storitve, d.o.o.' },
  { label: 'Sedež / Registered office', value: 'Ob dolenjski železnici 12, 1000 Ljubljana, Slovenija' },
  { label: 'Matična številka / Registration number', value: '9184015000' },
  { label: 'ID za DDV / VAT ID', value: 'SI95969977' },
  { label: 'Zastopnik / Legal representative', value: 'Maj Klemenc, direktor / Managing Director' },
];

export default function LegalNoticePage() {
  return (
    <main id="main" className="bg-[#f6f3ec] text-[#20362d]">
      <section className="mx-auto max-w-4xl px-6 py-16 sm:px-10 sm:py-24">
        <p className="text-xs font-semibold uppercase tracking-[.17em] text-[#416b59]">Lumeli · Centurion d.o.o.</p>
        <h1 className="mt-5 text-4xl font-semibold tracking-[-.05em] sm:text-6xl">Pravni podatki <span className="block font-serif text-3xl font-normal italic text-[#667c6a] sm:text-4xl">Legal notice</span></h1>
        <p className="mt-7 max-w-2xl text-base leading-8 text-[#53675d]">
          Lumeli je blagovna znamka družbe Centurion d.o.o. / Lumeli is a digital studio brand operated by Centurion d.o.o.
        </p>
        <dl className="mt-12 divide-y divide-[#cfdace] border-y border-[#cfdace]">
          {company.map(({ label, value }) => (
            <div key={label} className="grid gap-2 py-5 sm:grid-cols-[minmax(0,230px)_1fr] sm:gap-6">
              <dt className="text-sm font-semibold text-[#526b5b]">{label}</dt>
              <dd className="text-base font-medium">{value}</dd>
            </div>
          ))}
          <div className="grid gap-2 py-5 sm:grid-cols-[minmax(0,230px)_1fr] sm:gap-6">
            <dt className="text-sm font-semibold text-[#526b5b]">Kontakt / Contact</dt>
            <dd><a className="break-all text-[#416b59] underline underline-offset-4" href="mailto:centurion@klemec.org">centurion@klemec.org</a></dd>
          </div>
          <div className="grid gap-2 py-5 sm:grid-cols-[minmax(0,230px)_1fr] sm:gap-6">
            <dt className="text-sm font-semibold text-[#526b5b]"></dt>
            <dd><a className="break-all text-[#416b59] underline underline-offset-4" href="mailto:dan.grmusa@gmail.com">dan.grmusa@gmail.com</a></dd>
          </div>
        </dl>
        <p className="mt-8 text-sm leading-7 text-[#53675d]">
          Za informacije o obdelavi osebnih podatkov glejte <Link href="/politika-zasebnosti" className="font-semibold underline underline-offset-4">politiko zasebnosti</Link>.
          {' '}For information about personal data processing, see the <Link href="/politika-zasebnosti" className="font-semibold underline underline-offset-4">privacy notice</Link>.
        </p>
        <Link href="/" className="mt-10 inline-flex text-sm font-semibold text-[#416b59] underline underline-offset-4">← Lumeli</Link>
      </section>
    </main>
  );
}
