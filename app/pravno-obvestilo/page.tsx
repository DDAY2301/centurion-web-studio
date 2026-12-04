import Link from 'next/link';
import { COMPANY_INFO } from '@/lib/company-info';
import LegalPageFrame from '@/components/LegalPageFrame';

export const revalidate = 86400;

export default function PravnoObvestiloPage() {
  const c = COMPANY_INFO;
  return (
    <LegalPageFrame eyebrow="Pravni podatki" title="Pravno obvestilo" description="Podatki o družbi, kontaktih in uporabi spletne strani Lumeli.">
      {/* 1. Podjetje in registracija */}
                <section>
                  <h2 className="text-2xl font-bold text-[#293b34] mb-4">1. Podjetje in registracija</h2>
                  <div className="space-y-3 text-[#425b4e]">
                    <p className="text-base"><strong>Poslovno ime:</strong> {c.legalName}</p>
                    <p className="text-base"><strong>Trgovsko ime / Brand:</strong> {c.tradeName} ({c.brandName})</p>
                    <p className="text-base"><strong>Naslov:</strong> {c.address.street}, {c.address.postalCode} {c.address.city}, {c.address.country}</p>
                    <p className="text-base"><strong>Matična številka:</strong> {c.registration.registrationNumber}</p>
                    <p className="text-base"><strong>Davčna številka (VAT ID):</strong> {c.registration.vatId}</p>
                    <p className="text-base"><strong>Vpis v register:</strong> Okrožno sodišče Ljubljana</p>
                    <p className="text-base"><strong>Dejavnost:</strong> Spletno oblikovanje in razvoj, digitalne storitve, svetovanje</p>
                  </div>
                </section>

                {/* 2. Kontakt */}
                <section>
                  <h2 className="text-2xl font-bold text-[#293b34] mb-4">2. Kontakt</h2>
                  <div className="space-y-3 text-[#425b4e]">
                    <p className="text-base"><strong>E-pošta:</strong> <a href={`mailto:${c.contact.primaryEmail}`} className="text-[#416b59] underline underline-offset-4 hover:underline">{c.contact.primaryEmail}</a>, <a href={`mailto:${c.contact.emails[1]}`} className="text-[#416b59] underline underline-offset-4 hover:underline">{c.contact.emails[1]}</a></p>
                    <p className="text-base"><strong>Spletna stran:</strong> <a href={c.contact.website} className="text-[#416b59] underline underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">{c.contact.website}</a></p>
                  </div>
                </section>

                {/* 3. Odgovorna oseba */}
                <section>
                  <h2 className="text-2xl font-bold text-[#293b34] mb-4">3. Odgovorna oseba za uredniško vsebino</h2>
                  <div className="space-y-3 text-[#425b4e]">
                    <p className="text-base">Za vsebino na tej spletni strani je odgovoren:</p>
                    <p className="text-base"><strong>Direktor:</strong> Lastnik podjetja CENTURION, trgovina in storitve, d.o.o.</p>
                    <p className="text-base"><strong>Kontakt za uredniške vprašanja:</strong> <a href={`mailto:${c.contact.primaryEmail}`} className="text-[#416b59] underline underline-offset-4 hover:underline">{c.contact.primaryEmail}</a>, <a href={`mailto:${c.contact.emails[1]}`} className="text-[#416b59] underline underline-offset-4 hover:underline">{c.contact.emails[1]}</a></p>
                  </div>
                </section>

                {/* 4. Avtorske pravice */}
                <section>
                  <h2 className="text-2xl font-bold text-[#293b34] mb-4">4. Avtorske pravice in intelektualna lastnina</h2>
                  <div className="space-y-3 text-[#425b4e]">
                    <p className="text-base">Vsa vsebina na tej spletni strani (besedila, slike, grafikoni, logotipi, ikone, programska koda, dizajn) je avtorsko zaščitena in pripada {c.legalName} ali njenim licencodajalcem.</p>
                    <p className="text-base">Kakršnokoli reprodukcija, distribucija, javna izpostavitev ali prilagajanje brez predhodnega pisnega dovoljenja je prepovedana.</p>
                    <p className="text-base">Brand {c.brandName} in povezani logotipi so zaščiteni znaki {c.legalName}.</p>
                  </div>
                </section>

                {/* 5. Odgovornost */}
                <section>
                  <h2 className="text-2xl font-bold text-[#293b34] mb-4">5. Odgovornost za vsebino</h2>
                  <div className="space-y-3 text-[#425b4e]">
                    <p className="text-base">Vsebina te spletni strani služi informativnim namenom. {c.legalName} ne prevzema odgovornosti za:</p>
                    <ul className="list-disc list-inside space-y-2 pl-4 text-[#425b4e]">
                      <li>popolnost, točnost ali aktualnost informacij,</li>
                      <li>škodo, ki bi izničila neposredno ali neposredno uporaba informacij,</li>
                      <li>vsebino povezanih zunanjih spletnih strani (povezave odprejo nove zavihke).</li>
                    </ul>
                  </div>
                </section>

                {/* 6. Varstvo podatkov */}
                <section>
                  <h2 className="text-2xl font-bold text-[#293b34] mb-4">6. Varstvo osebnih podatkov</h2>
                  <div className="space-y-3 text-[#425b4e]">
                    <p className="text-base">Obdelava osebnih podatkov poteka v skladu z Uradno uredbo EU (GDPR) in Zakonom o varstvu osebnih podatkov (ZVOP-2).</p>
                    <p className="text-base">Podrobnejša informacija: <Link href={c.legal.privacyPolicy} className="text-[#416b59] underline underline-offset-4 hover:underline">Politika zasebnosti</Link>.</p>
                    <p className="text-base">Upravljanje piškotkov: <Link href={c.legal.cookiePolicy} className="text-[#416b59] underline underline-offset-4 hover:underline">Politika piškotkov</Link>.</p>
                  </div>
                </section>

                {/* 7. Pogoji uporabe */}
                <section>
                  <h2 className="text-2xl font-bold text-[#293b34] mb-4">7. Pogoji uporabe</h2>
                  <div className="space-y-3 text-[#425b4e]">
                    <p className="text-base">Uporaba te spletne strani pomeni strinjanje s pogoji uporabe. Podrobnejša informacija: <Link href={c.legal.termsOfService} className="text-[#416b59] underline underline-offset-4 hover:underline">Pogoji uporabe</Link>.</p>
                  </div>
                </section>

                {/* 8. Ustrezna zakonodaja */}
                <section>
                  <h2 className="text-2xl font-bold text-[#293b34] mb-4">8. Ustrezna zakonodaja</h2>
                  <div className="space-y-3 text-[#425b4e]">
                    <p className="text-base">Na pravne razmerje med vami in {c.legalName} velja slovensko pravo.</p>
                    <p className="text-base">Za vse spore je pristojno sodišče v Ljubljani.</p>
                  </div>
                </section>
              
    </LegalPageFrame>
  );
}
