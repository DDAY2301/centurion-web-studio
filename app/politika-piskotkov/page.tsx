import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/components/PageIntro';
import { COMPANY_INFO } from '@/lib/company-info';

export const metadata: Metadata = {
  title: 'Politika piškotkov | Lumeli',
  description: 'Politika uporabe piškotkov na spletni strani Lumeli - Centurion Web Studio.',
};

export default function CookiePolicyPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Politika piškotkov"
        title="Politika piškotkov"
        description="Informacije o uporabi piškotkov in podobnih tehnologij na spletni strani Lumeli."
      />
      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl space-y-10 text-base leading-8 text-[#425b4e]">
          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">1. Kaj so piškotki</h2>
            <p className="mt-4">Piškotki so majhne besedilne datoteke, ki jih spletna stran shrani v vaš brskalnik. Omogočajo delovanje strani, analitiko in boljšo uporabniško izkušnjo.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">2. Kategorije piškotkov</h2>
            <div className="mt-4 space-y-3">
              <div>
                <h3 className="font-semibold text-[#293b34]">Obvezni (Essential)</h3>
                <p className="mt-2">Neobhodni za delovanje strani (navigacija, varnost, dostop do varnih območij). Ne morejo biti onemogočeni.</p>
              </div>
              <div>
                <h3 className="font-semibold text-[#293b34]">Funkcionalni</h3>
                <p className="mt-2">Omogočajo izboljšano funkcionalnost in personalizacijo (npr. izbrano jezikovo različico).</p>
              </div>
              <div>
                <h3 className="font-semibold text-[#293b34]">Analitični</h3>
                <p className="mt-2">Pomagajo nam razumeti, kako obiskovalci uporabljajo stran (Google Analytics itd.). Samo z vašim soglasjem.</p>
              </div>
              <div>
                <h3 className="font-semibold text-[#293b34]">Marketing</h3>
                <p className="mt-2">Uporabljeni za ciljano oglaševanje. Samo z vašim soglasjem.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">3. Upravljanje piškotkov</h2>
            <p className="mt-4">Nastavitve piškotkov lahko spremenite v vašem brskalniku. Večina brskalnikov omogoča blokiranje ali brisanje piškotkov. Opomba: onemogočanje obveznin piškotkov lahko prepreči delovanje dela strani.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">4. Podrobnejši seznam piškotkov</h2>
            <p className="mt-4">Trenutno na tej strani ne uporabljamo analitičnih ali marketingovih piškotkov. Uporabljamo le obvezne piškotke za delovanje sesión in varnost. Ko bodo dodani drugi tipi, bodo navedeni tukaj z namenom, ponudnikom in trajanjem.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">5. Strinjanje in odpoved</h2>
            <p className="mt-4">Za neobvezne piškotke vam bomo pred uporabo zahtevali izrecno strinjanje (opt-in). Strinjanje lahko kadarkoli odpoveste z brisanjem piškotkov v nastavitvah brskalnika ali preko našega upravitelja soglasja (bo dodan ob uvedbi analitike in marketinga).</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">6. Stik</h2>
            <p className="mt-4">Za vprašanja glede piškotkov nas kontaktirajte na <a href={`mailto:${COMPANY_INFO.contact.primaryEmail}`} className="text-accent-primary hover:underline">{COMPANY_INFO.contact.primaryEmail}</a> ali <a href={`mailto:${COMPANY_INFO.contact.emails[1]}`} className="text-accent-primary hover:underline">{COMPANY_INFO.contact.emails[1]}</a>.</p>
          </section>

          <Link href="/" className="inline-flex rounded-full bg-[#416b59] px-7 py-3 text-sm font-semibold text-white hover:bg-[#304f42]">Nazaj na domačo stran ↗</Link>
        </div>
      </section>
    </main>
  );
}