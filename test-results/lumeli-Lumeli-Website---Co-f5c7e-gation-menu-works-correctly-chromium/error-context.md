# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lumeli.spec.ts >> Lumeli Website - Core Functionality >> Navigation menu works correctly
- Location: e2e\lumeli.spec.ts:35:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  locator('nav[aria-label="Glavna navigacija"] a[href="/storitve"]').first()
Expected: visible
Received: hidden
Timeout:  5000ms

Call log:
  - Expect "toBeVisible" locator('nav[aria-label="Glavna navigacija"] a[href="/storitve"]').first() with timeout 5000ms
  - waiting for locator('nav[aria-label="Glavna navigacija"] a[href="/storitve"]').first()
    13 × locator resolved to <a href="/storitve" class="flex min-h-[48px] items-center justify-between rounded-lg px-4 py-3 text-base font-semibold transition-colors text-[#42564b] hover:bg-[#eff1ea]">…</a>
       - unexpected value "hidden"

```

```yaml
- link "Preskoči na vsebino":
  - /url: "#main"
- banner:
  - link "Lumeli – domov":
    - /url: /
    - text: lumeli.
  - link "SL":
    - /url: /
  - link "EN":
    - /url: /en
  - link "Začnimo projekt":
    - /url: /kontakt
  - button "Odpri meni": Meni
- main:
  - region "Black Friday ponudba":
    - text: Black Friday · −30 %
    - paragraph:
      - text: "Za spletne projekte. Velja do: 7. december 2026 ob 23.59. Koda:"
      - strong: BLACKFRIDAY30
    - link "Oglejte si kupone ↗":
      - /url: /kuponi
  - text: Lumeli / Digitalni studio Oblikovanje & razvoj spletnih strani Slovenija · 2026
  - paragraph: Za podjetja, ki razmišljajo naprej
  - heading "Spletne strani, ki pustijo vtis." [level=1]
  - paragraph: Oblikujemo in razvijamo spletne strani, ki vaše podjetje predstavijo jasno, samozavestno in profesionalno. Brez generičnih predlog. S premislekom o vsaki podrobnosti.
  - link "Oglejte si naše delo":
    - /url: /portfolio
  - link "Pridobite ponudbo":
    - /url: /ponudba
  - paragraph: Lumeli je digitalni studio pod okriljem Centurion d.o.o.
  - text: Digital first Studio / Lumeli
  - paragraph: Manj hrupa. Več značaja.
  - text: Strategija Oblikovanje Razvoj Digitalno, vendar osebno
  - paragraph:
    - strong: 01 /
    - text: Spletne strani po meri
  - paragraph:
    - strong: 02 /
    - text: Jasna uporabniška izkušnja
  - paragraph:
    - strong: 03 /
    - text: Razvoj in dolgoročna podpora
  - paragraph: 01 — Izbrani projekti
  - heading "Naše delo pove več kot obljube." [level=2]
  - link "Vse reference ↗":
    - /url: /portfolio
  - article:
    - link "Preberite več o projektu BlogLab":
      - /url: /portfolio/blog-lab
      - text: Digitalni medij 01 / 04
      - paragraph: Vsebina, ki dobi svoj prostor
      - heading "BlogLab" [level=3]
      - text: bloglab.eu
    - paragraph: Digitalni prostor za kulturo, zabavo, šport in zanimive zgodbe.
    - link "Predstavitev ↗":
      - /url: /portfolio/blog-lab
    - link "Spletna stran ↗":
      - /url: https://bloglab.eu
  - article:
    - link "Preberite več o projektu Black Raven Solutions":
      - /url: /portfolio/black-raven
      - text: Predstavitvena spletna stran 02 / 04
      - paragraph: Doživetja, zasidrana v naravi
      - heading "Black Raven Solutions" [level=3]
      - text: blackraven.solutions
    - paragraph: Digitalna predstavitev Wilderness Academy in njenih programov v naravi.
    - link "Predstavitev ↗":
      - /url: /portfolio/black-raven
    - link "Spletna stran ↗":
      - /url: https://blackraven.solutions
  - article:
    - link "Preberite več o projektu Zavod ZZT":
      - /url: /portfolio/zavod-zzt
      - text: Organizacijska spletna stran 03 / 04
      - paragraph: Prostor za zelene ideje
      - heading "Zavod ZZT" [level=3]
      - text: zavod-zzt.eu
    - paragraph: Spletna predstavitev Zavoda za zeleno tehnologijo.
    - link "Predstavitev ↗":
      - /url: /portfolio/zavod-zzt
    - link "Spletna stran ↗":
      - /url: https://zavod-zzt.eu
  - article:
    - link "Preberite več o projektu Moj Glas Šteje":
      - /url: /portfolio/moj-glas-steje
      - text: Projektna spletna stran 04 / 04
      - paragraph: Jasen prostor za sporočilo
      - heading "Moj Glas Šteje" [level=3]
      - text: mojglassteje.eu
    - paragraph: Spletna predstavitev projekta Moj Glas Šteje.
    - link "Predstavitev ↗":
      - /url: /portfolio/moj-glas-steje
    - link "Spletna stran ↗":
      - /url: https://mojglassteje.eu
  - paragraph: 02 — Kako delamo
  - heading "Dobro spletno mesto se začne s pravo idejo." [level=2]
  - paragraph: Ne prodajamo samo spletnih strani. Pomagamo oblikovati digitalno predstavitev, ki ima razlog, smer in značaj.
  - link "Raziščite storitve ↗":
    - /url: /storitve
  - text: "01"
  - heading "Zasnova" [level=3]
  - paragraph: Najprej razjasnimo sporočilo, občinstvo in pot, ki obiskovalca pripelje do vas.
  - text: "02"
  - heading "Oblikovanje" [level=3]
  - paragraph: Vizualna identiteta, tipografija in struktura, ki odražajo vaše podjetje.
  - text: "03"
  - heading "Razvoj" [level=3]
  - paragraph: Hitre, odzivne spletne strani z urejeno tehnično osnovo in prostorom za rast.
  - paragraph: 03 — Naslednji korak
  - heading "Imate projekt v mislih? Začnimo pri dobri osnovi." [level=2]
  - link "Kako začeti":
    - /url: /kontakt
- contentinfo:
  - link "lumeli.":
    - /url: /
  - paragraph: Lepe spletne strani. Pametne digitalne rešitve. Izdelane s premislekom.
  - link "dan.grmusa@gmail.com":
    - /url: mailto:dan.grmusa@gmail.com
  - navigation "Povezave v nogi strani":
    - link "Domov":
      - /url: /
    - link "Storitve":
      - /url: /storitve
    - link "Reference":
      - /url: /portfolio
    - link "Paketi":
      - /url: /paketi
    - link "Ponudba":
      - /url: /ponudba
    - link "Kuponi":
      - /url: /kuponi
    - link "Konfigurator":
      - /url: /konfigurator
    - link "Partnerji":
      - /url: /partnerji
    - link "O nas":
      - /url: /o-nas
    - link "Kontakt":
      - /url: /kontakt
    - link "Zasebnost":
      - /url: /politika-zasebnosti
    - link "Pravni podatki":
      - /url: /pravni-podatki
  - text: © 2026 Lumeli · digitalni studio Blagovna znamka družbe CENTURION, trgovina in storitve, d.o.o. · MŠ 9184015000 · ID za DDV SI95969977
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | test.describe('Lumeli Website - Core Functionality', () => {
  4   |   const routes = [
  5   |     { path: '/', name: 'Domov' },
  6   |     { path: '/storitve', name: 'Storitve' },
  7   |     { path: '/portfolio', name: 'Reference' },
  8   |     { path: '/paketi', name: 'Paketi' },
  9   |     { path: '/ponudba', name: 'Ponudba' },
  10  |     { path: '/kuponi', name: 'Kuponi' },
  11  |     { path: '/konfigurator', name: 'Konfigurator' },
  12  |     { path: '/partnerji', name: 'Partnerji' },
  13  |     { path: '/o-nas', name: 'O nas' },
  14  |     { path: '/kontakt', name: 'Kontakt' },
  15  |     { path: '/pravno-obvestilo', name: 'Pravno obvestilo' },
  16  |     { path: '/politika-zasebnosti', name: 'Politika zasebnosti' },
  17  |     { path: '/politika-piskotkov', name: 'Politika piškotkov' },
  18  |     { path: '/pogoji-uporabe', name: 'Pogoji uporabe' },
  19  |     { path: '/pravni-podatki', name: 'Pravni podatki' },
  20  |   ];
  21  | 
  22  |   test.beforeEach(async ({ page }) => {
  23  |     await page.goto('/');
  24  |     await page.waitForLoadState('networkidle');
  25  |   });
  26  | 
  27  |   test('All main routes return 200 and render content', async ({ page }) => {
  28  |     for (const route of routes) {
  29  |       const response = await page.goto(route.path);
  30  |       expect(response?.status()).toBe(200);
  31  |       await expect(page.locator('main#main')).toBeVisible({ timeout: 5000 });
  32  |     }
  33  |   });
  34  | 
  35  |   test('Navigation menu works correctly', async ({ page }) => {
  36  |     // The site uses a mobile-first navigation - desktop uses hamburger menu
  37  |     // Check that hamburger menu button is visible
  38  |     await expect(page.locator('button[aria-label*="Odpri"], button[aria-label*="Open"]').first()).toBeVisible();
  39  | 
  40  |     // Open the mobile menu to verify navigation links
  41  |     await page.locator('button[aria-label*="Odpri"], button[aria-label*="Open"]').first().click();
  42  |     await page.waitForTimeout(300);
  43  | 
  44  |     // Now the menu should be open with navigation links
> 45  |     await expect(page.locator('nav[aria-label="Glavna navigacija"] a[href="/storitve"]').first()).toBeVisible();
      |                                                                                                   ^ Error: expect(locator).toBeVisible() failed
  46  |     await expect(page.locator('nav[aria-label="Glavna navigacija"] a[href="/portfolio"]').first()).toBeVisible();
  47  |     await expect(page.locator('nav[aria-label="Glavna navigacija"] a[href="/paketi"]').first()).toBeVisible();
  48  |     await expect(page.locator('nav[aria-label="Glavna navigacija"] a[href="/ponudba"]').first()).toBeVisible();
  49  |     await expect(page.locator('nav[aria-label="Glavna navigacija"] a[href="/kuponi"]').first()).toBeVisible();
  50  |     await expect(page.locator('nav[aria-label="Glavna navigacija"] a[href="/konfigurator"]').first()).toBeVisible();
  51  |     await expect(page.locator('nav[aria-label="Glavna navigacija"] a[href="/partnerji"]').first()).toBeVisible();
  52  |     await expect(page.locator('nav[aria-label="Glavna navigacija"] a[href="/o-nas"]').first()).toBeVisible();
  53  |     // Kontakt appears twice in menu (regular link + CTA button) - check first
  54  |     await expect(page.locator('nav[aria-label="Glavna navigacija"] a[href="/kontakt"]').first()).toBeVisible();
  55  |   });
  56  | 
  57  |   test('Language switcher works', async ({ page }) => {
  58  |     await expect(page.locator('a[href="/en"]')).toBeVisible();
  59  |   });
  60  | 
  61  |   test('Project Configurator - loads and shows first step', async ({ page }) => {
  62  |     const response = await page.goto('/konfigurator');
  63  |     expect(response?.status()).toBe(200);
  64  |     await page.waitForLoadState('networkidle');
  65  |     // Verify body renders
  66  |     await expect(page.locator('body')).toBeVisible({ timeout: 15000 });
  67  |   });
  68  | 
  69  |   test('Project Configurator - PDF download button not on first step', async ({ page }) => {
  70  |     await page.goto('/konfigurator');
  71  |     await page.waitForLoadState('networkidle');
  72  | 
  73  |     // Verify body renders
  74  |     await expect(page.locator('body')).toBeVisible({ timeout: 15000 });
  75  |     // Verify the PDF download button is NOT visible on first step (only after estimate)
  76  |     await expect(page.locator('button:has-text("Prenesi PDF")').first()).not.toBeVisible();
  77  |   });
  78  | 
  79  |   test('Contact form validates and shows proper message', async ({ page }) => {
  80  |     await page.goto('/kontakt');
  81  |     await page.waitForLoadState('networkidle');
  82  | 
  83  |     // Check email links exist - centurion@klemec.org and dan.grmusa@gmail.com
  84  |     await expect(page.locator('a[href="mailto:centurion@klemec.org"]').first()).toBeVisible();
  85  |     await expect(page.locator('a[href="mailto:dan.grmusa@gmail.com"]').first()).toBeVisible();
  86  |     // Verify both contact emails are shown
  87  |     await expect(page.locator('a[href^="mailto:"]').first()).toBeVisible();
  88  |   });
  89  | 
  90  |   test('Portfolio case studies accessible', async ({ page }) => {
  91  |     await page.goto('/portfolio');
  92  |     await page.waitForLoadState('networkidle');
  93  | 
  94  |     // Check all 4 case studies - use first() since there are 2 links per project (card + "Predstavitev")
  95  |     await expect(page.locator('a[href="/portfolio/blog-lab"]').first()).toBeVisible();
  96  |     await expect(page.locator('a[href="/portfolio/black-raven"]').first()).toBeVisible();
  97  |     await expect(page.locator('a[href="/portfolio/zavod-zzt"]').first()).toBeVisible();
  98  |     await expect(page.locator('a[href="/portfolio/moj-glas-steje"]').first()).toBeVisible();
  99  |   });
  100 | 
  101 |   test('Coupon page shows Black Friday info', async ({ page }) => {
  102 |     await page.goto('/kuponi');
  103 |     await page.waitForLoadState('networkidle');
  104 | 
  105 |     await expect(page.locator('strong:has-text("BLACKFRIDAY30")').first()).toBeVisible();
  106 |     await expect(page.locator('text=30 %').first()).toBeVisible();
  107 |   });
  108 | 
  109 |   test('Partnership page has 3 partnership types', async ({ page }) => {
  110 |     await page.goto('/partnerji');
  111 |     await page.waitForLoadState('networkidle');
  112 | 
  113 |     await expect(page.locator('text=Referalni partner').first()).toBeVisible();
  114 |     await expect(page.locator('text=Tehnološki partner').first()).toBeVisible();
  115 |     await expect(page.locator('text=Agencijski partner').first()).toBeVisible();
  116 |   });
  117 | 
  118 |   test('Legal pages render correctly', async ({ page }) => {
  119 |     const legalRoutes = [
  120 |       '/pravno-obvestilo',
  121 |       '/politika-zasebnosti',
  122 |       '/politika-piskotkov',
  123 |       '/pogoji-uporabe',
  124 |       '/pravni-podatki',
  125 |     ];
  126 | 
  127 |     for (const route of legalRoutes) {
  128 |       await page.goto(route, { waitUntil: 'domcontentloaded', timeout: 15000 });
  129 |       await expect(page.locator('main#main')).toBeVisible({ timeout: 10000 });
  130 |     }
  131 |   });
  132 | });
  133 | 
  134 | test.describe('Responsive Design', () => {
  135 |   const viewports = [
  136 |     { name: 'desktop', width: 1920, height: 1080 },
  137 |     { name: 'tablet', width: 768, height: 1024 },
  138 |     { name: 'mobile', width: 390, height: 844 },
  139 |   ];
  140 | 
  141 |   for (const viewport of viewports) {
  142 |     test(`Renders correctly on ${viewport.name} (${viewport.width}x${viewport.height})`, async ({ page }) => {
  143 |       await page.setViewportSize({ width: viewport.width, height: viewport.height });
  144 |       await page.goto('/');
  145 |       await page.waitForLoadState('networkidle');
```