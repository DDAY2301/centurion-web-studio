import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/components/PageIntro';
import { COMPANY_INFO } from '@/lib/company-info';

export const metadata: Metadata = {
  title: 'Pogoji uporabe | Lumeli',
  description: 'Pogoji uporabe za spletno stran Lumeli - Centurion Web Studio.',
};

export default function TermsPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Pogoji uporabe"
        title="Pogoji uporabe"
        description="Pogoji za uporabo spletne strani Lumeli in njenih storitev."
      />
      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl space-y-10 text-base leading-8 text-[#425b4e]">
          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">1. Sprejem pogojев</h2>
            <p className="mt-4">Z dostopom do te spletne strani in uporabo njenih storitev se strinjate s temi pogoji uporabe. Če se ne strinjate, prosimo, ne uporabljate te strani.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">2. Opis storitev</h2>
            <p className="mt-4">{COMPANY_INFO.brandName} ({COMPANY_INFO.tradeName}) ponuja storitve spletnega oblikovanja, razvoja, SEO optimizacije, vzdrževanja in digitalnega svetovanja. Podrobnosti storitev so na voljo na strani <Link href="/storitve" className="text-accent-primary hover:underline">Storitve</Link> in <Link href="/paketi" className="text-accent-primary hover:underline">Paketi</Link>.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">3. Uporabniški računi in odgovornost</h2>
            <p className="mt-4">Za določene storitve je morda potrebna registracija. Odgovorni ste za ohranjanje gesel in za vse aktivnosti pod vašim računom. Obvestite nas takoj o nepooblaščeni uporabi.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">4. Intellectualna lastnina</h2>
            <p className="mt-4">Vsa vsebina, dizajn, kode in materiali na tej strani so last {COMPANY_INFO.legalName} ali njenim licencodajalcem. Brez pisnega dovoljenja ni dovoljeno kopiranje, reproduciranje ali distribucija.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">5. Uporabniška vsebina</h2>
            <p className="mt-4">Če posredujete vsebino (npr. preko kontaktnega obrazca), nam dajate neizključno licenco za uporabo te vsebine za namen zagotavljanja storitev. Ne posredujete nobene nezakonite, škodljive ali avtorsko zaščiteno vsebine.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">6. Omejitev odgovornosti</h2>
            <p className="mt-4">Storitve so zagotovljene &quot;takšne, kakršne so&quot; in &quot;kjer so na voljo&quot;. {COMPANY_INFO.legalName} ne daje nobenih jamstev, izrecno ali implicitno, vključno z jamstvi uporabnosti za določen namen. V nobenem primeru ne bomo odgovorni za neposredne, neposredne, naključne, posebne ali posledične škode.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">7. Spremembe storitev in pogojев</h2>
            <p className="mt-4">Pravico pridržujemo do spreminjanja, prekinitev ali ustavitve storitev in teh pogojев v vsakem trenutku. Spremembe veljajo od objave na tej strani.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">8. Ločljivost</h2>
            <p className="mt-4">Če je kakšen del teh pogojев neveljaven, ostanejo ostali deli v veljavi. Neveljaven del bo nadomeščen z veljavno določbo, ki najbolje ustreza nameri izvirne.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">9. Ustrezno pravo in pristojnost</h2>
            <p className="mt-4">Na te pogoji velja slovensko pravo. Vse spore se rešujejo v pristojnem sodišču v Ljubljani.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">10. Stik</h2>
            <p className="mt-4">Za vprašanja glede teh pogojев nas kontaktirajte na <a href={`mailto:${COMPANY_INFO.contact.primaryEmail}`} className="text-accent-primary hover:underline">{COMPANY_INFO.contact.primaryEmail}</a>.</p>
          </section>

          <Link href="/" className="inline-flex rounded-full bg-[#416b59] px-7 py-3 text-sm font-semibold text-white hover:bg-[#304f42]">Nazaj na domačo stran ↗</Link>
        </div>
      </section>
    </main>
  );
}