import Link from 'next/link';

export const revalidate = 86400;

const company = {
  legalName: 'CENTURION, trgovina in storitve, d.o.o.',
  brandName: 'Lumeli',
  tradeName: 'Lumeli',
  address: {
    street: 'Ob dolenjski železnici 12',
    postalCode: '1000',
    city: 'Ljubljana',
    country: 'Slovenija',
  },
  registration: {
    registrationNumber: '9184015000',
    vatId: 'SI95969977',
  },
  contact: {
    email: 'dan.grmusa@gmail.com',
    website: 'https://lumeli.net',
  },
  legal: {
    privacyPolicy: '/politika-zasebnosti',
    termsOfService: '/pogoji-uporabe',
    legalNotice: '/pravno-obvestilo',
    cookiePolicy: '/politika-piškotkov',
  },
};

function formatLegalEntity(c: typeof company): string {
  return `${c.legalName}, reg. št.: ${c.registration.registrationNumber}, DDV: ${c.registration.vatId}`;
}

export default function PravnoObvestiloPage() {
  const c = company;

  return (
    <>
      {/* Skip to content link */}
      <a href="#main" className="sr-only focus:not-sr-only skip-link">
        Preskoči na vsebino
      </a>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/60 border-b border-brand-border">
        <div className="container mx-auto flex items-center justify-between py-4 px-6">
          <Link href="/" className="flex items-center gap-3" prefetch={false}>
            <span className="text-2xl font-bold text-white">{c.tradeName}</span>
            <span className="text-sm text-brand-light -rotate-6 scale-105 transform opacity-75">
              {c.brandName}
            </span>
          </Link>

          <nav aria-label="Primarna navigacija">
            <ul className="flex gap-6">
              {[
                { href: '/storitve', label: 'Storitve' },
                { href: '/portfolio', label: 'Reference' },
                { href: '/paketi', label: 'Paketi' },
                { href: '/o-nas', label: 'O nas' },
                { href: '/o-nas-kontakt', label: 'Kontakt' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-brand-light hover:text-white transition-colors"
                    prefetch={false}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main id="main" className="flex-1">
        <section className="py-20 bg-brand-dark">
          <div className="container mx-auto px-6">
            <article className="max-w-3xl mx-auto">
              <h1 className="text-4xl font-bold text-white mb-8">Pravno obvestilo</h1>

              <div className="bg-brand-card rounded-2xl p-8 border border-brand-border mb-8">
                <p className="text-brand-light text-sm italic mb-4">
                  Zadnja posodobitev: {new Date().toLocaleDateString('sl-SI', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>

              <div className="space-y-10">
                {/* 1. Podjetje in registracija */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">1. Podjetje in registracija</h2>
                  <div className="space-y-3 text-brand-light">
                    <p className="text-lg"><strong>Poslovno ime:</strong> {c.legalName}</p>
                    <p className="text-lg"><strong>Trgovsko ime / Brand:</strong> {c.tradeName} ({c.brandName})</p>
                    <p className="text-lg"><strong>Naslov:</strong> {c.address.street}, {c.address.postalCode} {c.address.city}, {c.address.country}</p>
                    <p className="text-lg"><strong>Matična številka:</strong> {c.registration.registrationNumber}</p>
                    <p className="text-lg"><strong>Davčna številka (VAT ID):</strong> {c.registration.vatId}</p>
                    <p className="text-lg"><strong>Vpis v register:</strong> Okrožno sodišče Ljubljana</p>
                    <p className="text-lg"><strong>Dejavnost:</strong> Spletno oblikovanje in razvoj, digitalne storitve, svetovanje</p>
                  </div>
                </section>

                {/* 2. Kontakt */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">2. Kontakt</h2>
                  <div className="space-y-3 text-brand-light">
                    <p className="text-lg"><strong>E-pošta:</strong> <a href={`mailto:${c.contact.email}`} className="text-accent-primary hover:underline">{c.contact.email}</a></p>
                    <p className="text-lg"><strong>Spletna stran:</strong> <a href={c.contact.website} className="text-accent-primary hover:underline" target="_blank" rel="noopener noreferrer">{c.contact.website}</a></p>
                  </div>
                </section>

                {/* 3. Odgovorna oseba */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">3. Odgovorna oseba za uredniško vsebino</h2>
                  <div className="space-y-3 text-brand-light">
                    <p className="text-lg">Za vsebino na tej spletni strani je odgovoren:</p>
                    <p className="text-lg"><strong>Direktor:</strong> Lastnik podjetja CENTURION, trgovina in storitve, d.o.o.</p>
                    <p className="text-lg"><strong>Kontakt za uredniške vprašanja:</strong> <a href={`mailto:${c.contact.email}`} className="text-accent-primary hover:underline">{c.contact.email}</a></p>
                  </div>
                </section>

                {/* 4. Avtorske pravice */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">4. Avtorske pravice in intelektualna lastnina</h2>
                  <div className="space-y-3 text-brand-light">
                    <p className="text-lg">Vsa vsebina na tej spletni strani (besedila, slike, grafikoni, logotipi, ikone, programska koda, dizajn) je avtorsko zaščitena in pripada {c.legalName} ali njenim licencodajalcem.</p>
                    <p className="text-lg">Kakršnokoli reprodukcija, distribucija, javna izpostavitev ali prilagajanje brez predhodnega pisnega dovoljenja je prepovedana.</p>
                    <p className="text-lg">Brand {c.brandName} in povezani logotipi so zaščiteni znaki {c.legalName}.</p>
                  </div>
                </section>

                {/* 5. Odgovornost */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">5. Odgovornost za vsebino</h2>
                  <div className="space-y-3 text-brand-light">
                    <p className="text-lg">Vsebina te spletni strani služi informativnim namenom. {c.legalName} ne prevzema odgovornosti za:</p>
                    <ul className="list-disc list-inside space-y-2 pl-4 text-brand-light">
                      <li>popolnost, točnost ali aktualnost informacij,</li>
                      <li>škodo, ki bi izničila neposredno ali neposredno uporaba informacij,</li>
                      <li>vsebino povezanih zunanjih spletnih strani (povezave odprejo nove zavihke).</li>
                    </ul>
                  </div>
                </section>

                {/* 6. Varstvo podatkov */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">6. Varstvo osebnih podatkov</h2>
                  <div className="space-y-3 text-brand-light">
                    <p className="text-lg">Obdelava osebnih podatkov poteka v skladu z Uradno uredbo EU (GDPR) in Zakonom o varstvu osebnih podatkov (ZVOP-2).</p>
                    <p className="text-lg">Podrobnejša informacija: <Link href={c.legal.privacyPolicy} className="text-accent-primary hover:underline">Politika zasebnosti</Link>.</p>
                    <p className="text-lg">Upravljanje piškotkov: <Link href={c.legal.cookiePolicy} className="text-accent-primary hover:underline">Politika piškotkov</Link>.</p>
                  </div>
                </section>

                {/* 7. Pogoji uporabe */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">7. Pogoji uporabe</h2>
                  <div className="space-y-3 text-brand-light">
                    <p className="text-lg">Uporaba te spletne strani pomeni strinjanje s pogoji uporabe. Podrobnejša informacija: <Link href={c.legal.termsOfService} className="text-accent-primary hover:underline">Pogoji uporabe</Link>.</p>
                  </div>
                </section>

                {/* 8. Platforma za reševanje sporov (ODR) */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">8. Platforma za reševanje sporov (ODR)</h2>
                  <div className="space-y-3 text-brand-light">
                    <p className="text-lg">Evropska komisija zagotavlja platformo za reševanje sporov v povezavi s pogodbami o nakupu storitev na spletu (ODR platforma), dostopno na:</p>
                    <p className="text-lg"><a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-accent-primary hover:underline">https://ec.europa.eu/consumers/odr</a></p>
                    <p className="text-lg">Mi ne sodelujemo v postopkih reševanja sporov pred potrošniškimi arbitražnimi organi.</p>
                  </div>
                </section>

                {/* 9. Ustrezna zakonodaja */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">9. Ustrezna zakonodaja</h2>
                  <div className="space-y-3 text-brand-light">
                    <p className="text-lg">Na pravne razmerje med vami in {c.legalName} velja slovensko pravo.</p>
                    <p className="text-lg">Za vse spore je pristojno sodišče v Ljubljani.</p>
                  </div>
                </section>
              </div>
            </article>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-brand-border py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-white mb-3">{c.tradeName}</h3>
              <p className="text-sm text-brand-light">{c.brandName} - {formatLegalEntity(c)}</p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-3">Pravne strani</h3>
              <ul className="space-y-2 text-sm text-brand-light">
                <li><Link href={c.legal.privacyPolicy} className="hover:text-white transition-colors">Politika zasebnosti</Link></li>
                <li><Link href={c.legal.termsOfService} className="hover:text-white transition-colors">Pogoji uporabe</Link></li>
                <li><Link href={c.legal.cookiePolicy} className="hover:text-white transition-colors">Politika piškotkov</Link></li>
                <li><Link href={c.legal.legalNotice} className="hover:text-white transition-colors">Pravno obvestilo</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-3">Kontakt</h3>
              <ul className="space-y-2 text-sm text-brand-light">
                <li><a href={`mailto:${c.contact.email}`} className="hover:text-white transition-colors">{c.contact.email}</a></li>
                <li>{c.address.street}, {c.address.postalCode} {c.address.city}</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-3">Spletna stran</h3>
              <ul className="space-y-2 text-sm text-brand-light">
                <li><a href={c.contact.website} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{c.contact.website}</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-brand-border pt-8 text-center">
            <p className="text-xs text-brand-light">
              &copy; {new Date().getFullYear()} {c.tradeName}. Vsi pravice pridržani.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}