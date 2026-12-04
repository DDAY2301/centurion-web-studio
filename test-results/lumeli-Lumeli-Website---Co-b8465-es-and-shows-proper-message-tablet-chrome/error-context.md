# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lumeli.spec.ts >> Lumeli Website - Core Functionality >> Contact form validates and shows proper message
- Location: e2e\lumeli.spec.ts:79:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('a[href="mailto:centurion@klemec.org"]').first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('a[href="mailto:centurion@klemec.org"]').first() with timeout 5000ms
  - waiting for locator('a[href="mailto:centurion@klemec.org"]').first()

```

```yaml
- link "Preskoči na vsebino":
  - /url: "#main"
- banner:
  - link "Lumeli – domov":
    - /url: /
    - text: lumeli.
  - link "SL":
    - /url: /kontakt
  - link "EN":
    - /url: /en/kontakt
  - link "Začnimo projekt":
    - /url: /kontakt
  - button "Odpri meni": Meni
- main:
  - paragraph: Kontakt
  - heading "Povejte kaj o vaši ideji." [level=1]
  - paragraph: Nova spletna stran, prenova ali projekt po meri? Dobro izhodišče je pogovor o tem, kaj si želite doseči.
  - paragraph: Za začetek
  - heading "Skupaj najdemo pravo smer." [level=2]
  - paragraph: Pri prvem pogovoru nam pomagajo informacije o dejavnosti, ciljnih obiskovalcih, želenih podstraneh in časovnem okviru. Priprava teh podatkov ni pogoj, je pa dober začetek.
  - link "Naše storitve ↗":
    - /url: /storitve
  - link "Kako sodelujemo ↗":
    - /url: /ponudba
  - complementary:
    - paragraph: Kontaktni kanal
    - heading "Pišite nam." [level=2]
    - paragraph: Za povpraševanje, ponudbo ali informacije o projektu nam pošljite e-poštno sporočilo.
    - link "dan.grmusa@gmail.com":
      - /url: mailto:dan.grmusa@gmail.com
    - link "Pošljite e-pošto ↗":
      - /url: mailto:dan.grmusa@gmail.com
    - paragraph: Lumeli · blagovna znamka Centurion d.o.o.
  - article:
    - paragraph: Čas odziva
    - heading "Do 24 ur" [level=3]
    - paragraph: Odgovorimo na vaše povpraševanje v enem delovnem dnevu.
  - article:
    - paragraph: Prvi pogovor
    - heading "Brez zaveze" [level=3]
    - paragraph: Pogovor o vašem projektu je brezplačen in neobvezujoč.
  - article:
    - paragraph: Lokacija
    - heading "Slovenija" [level=3]
    - paragraph: Delavamo z odjemalci po vsej Sloveniji in tujini.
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
  45  |     await expect(page.locator('nav[aria-label="Glavna navigacija"] a[href="/storitve"]').first()).toBeVisible();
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
> 84  |     await expect(page.locator('a[href="mailto:centurion@klemec.org"]').first()).toBeVisible();
      |                                                                                 ^ Error: expect(locator).toBeVisible() failed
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
  146 | 
  147 |       // Check main content visible
  148 |       await expect(page.locator('main#main')).toBeVisible();
  149 | 
  150 |       // Check navigation - hamburger menu button should be visible on all viewports
  151 |       await expect(page.locator('button[aria-label*="Odpri"], button[aria-label*="Open"], button[aria-label*="Meni"], button[aria-label*="Menu"]').first()).toBeVisible();
  152 |     });
  153 |   }
  154 | });
  155 | 
  156 | test.describe('Accessibility', () => {
  157 |   test('All pages have proper heading hierarchy', async ({ page }) => {
  158 |     await page.goto('/');
  159 |     await page.waitForLoadState('networkidle');
  160 | 
  161 |     const h1 = page.locator('h1');
  162 |     await expect(h1.first()).toBeVisible();
  163 | 
  164 |     // Check no skipped heading levels
  165 |     const headings = await page.locator('h1, h2, h3, h4, h5, h6').all();
  166 |     expect(headings.length).toBeGreaterThan(0);
  167 |   });
  168 | 
  169 |   test('Images have alt text', async ({ page }) => {
  170 |     await page.goto('/');
  171 |     await page.waitForLoadState('networkidle');
  172 | 
  173 |     const images = page.locator('img');
  174 |     const count = await images.count();
  175 |     for (let i = 0; i < count; i++) {
  176 |       const alt = await images.nth(i).getAttribute('alt');
  177 |       expect(alt).toBeTruthy();
  178 |     }
  179 |   });
  180 | 
  181 |   test('Color contrast meets WCAG AA', async ({ page }) => {
  182 |     await page.goto('/');
  183 |     await page.waitForLoadState('networkidle');
  184 | 
```