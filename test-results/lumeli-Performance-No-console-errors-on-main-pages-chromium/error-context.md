# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lumeli.spec.ts >> Performance >> No console errors on main pages
- Location: e2e\lumeli.spec.ts:211:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 1
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Preskoči na vsebino" [ref=e2] [cursor=pointer]:
    - /url: "#main"
  - banner [ref=e3]:
    - generic [ref=e4]:
      - link "Lumeli – domov" [ref=e5] [cursor=pointer]:
        - /url: /
        - text: lumeli.
      - generic [ref=e6]:
        - generic "Language / Jezik" [ref=e7]:
          - link "SL" [ref=e8] [cursor=pointer]:
            - /url: /
          - link "EN" [ref=e9] [cursor=pointer]:
            - /url: /en
        - link "Začnimo projekt" [ref=e10] [cursor=pointer]:
          - /url: /kontakt
          - text: Začnimo projekt
          - generic [aria-hidden] [ref=e11]: ↗
        - button "Odpri meni" [ref=e12] [cursor=pointer]:
          - generic [ref=e13]: Meni
  - main [ref=e17]:
    - region "Black Friday ponudba" [ref=e18]:
      - generic [ref=e19]:
        - generic [ref=e20]:
          - generic [ref=e21]: Black Friday · −30 %
          - paragraph [ref=e22]:
            - text: "Za spletne projekte. Velja do: 7. december 2026 ob 23.59. Koda:"
            - strong [ref=e23]: BLACKFRIDAY30
        - link "Oglejte si kupone ↗" [ref=e24] [cursor=pointer]:
          - /url: /kuponi
    - generic [ref=e26]:
      - generic [ref=e27]:
        - generic [ref=e28]: Lumeli / Digitalni studio
        - generic [ref=e29]: Oblikovanje & razvoj spletnih strani
        - generic [ref=e30]: Slovenija · 2026
      - generic [ref=e31]:
        - generic [ref=e32]:
          - paragraph [ref=e33]: Za podjetja, ki razmišljajo naprej
          - heading "Spletne strani, ki pustijo vtis." [level=1] [ref=e35]
          - paragraph [ref=e36]: Oblikujemo in razvijamo spletne strani, ki vaše podjetje predstavijo jasno, samozavestno in profesionalno. Brez generičnih predlog. S premislekom o vsaki podrobnosti.
          - generic [ref=e37]:
            - link "Oglejte si naše delo" [ref=e38] [cursor=pointer]:
              - /url: /portfolio
              - text: Oglejte si naše delo
              - generic [aria-hidden] [ref=e39]: ↗
            - link "Pridobite ponudbo" [ref=e40] [cursor=pointer]:
              - /url: /ponudba
              - text: Pridobite ponudbo
              - generic [aria-hidden] [ref=e41]: ↗
          - paragraph [ref=e42]: Lumeli je digitalni studio pod okriljem Centurion d.o.o.
        - generic [ref=e43]:
          - generic [ref=e44]:
            - generic [ref=e45]:
              - generic [ref=e46]: Digital first
              - generic [ref=e47]: Studio / Lumeli
            - generic [ref=e48]:
              - paragraph [aria-hidden] [ref=e49]: L.
              - paragraph [ref=e50]: Manj hrupa.Več značaja.
            - generic [ref=e51]:
              - generic [ref=e52]: Strategija
              - generic [ref=e53]: Oblikovanje
              - generic [ref=e54]: Razvoj
          - generic [ref=e55]:
            - generic [ref=e56]: Digitalno, vendar osebno
            - generic [aria-hidden] [ref=e57]: ↗
      - generic [ref=e58]:
        - paragraph [ref=e59]:
          - strong [ref=e60]: 01 /
          - text: Spletne strani po meri
        - paragraph [ref=e61]:
          - strong [ref=e62]: 02 /
          - text: Jasna uporabniška izkušnja
        - paragraph [ref=e63]:
          - strong [ref=e64]: 03 /
          - text: Razvoj in dolgoročna podpora
    - generic [ref=e66]:
      - generic [ref=e67]:
        - paragraph [ref=e68]: 01 — Izbrani projekti
        - generic [ref=e69]:
          - heading "Naše delo pove več kot obljube." [level=2] [ref=e70]
          - link "Vse reference ↗" [ref=e71] [cursor=pointer]:
            - /url: /portfolio
      - generic [ref=e72]:
        - article [ref=e73]:
          - link "Preberite več o projektu BlogLab" [ref=e74] [cursor=pointer]:
            - /url: /portfolio/blog-lab
            - generic [ref=e75]:
              - generic [ref=e76]:
                - generic [ref=e77]: Digitalni medij
                - generic [ref=e78]: 01 / 04
              - generic [ref=e79]:
                - paragraph [ref=e80]: Vsebina, ki dobi svoj prostor
                - heading "BlogLab" [level=3] [ref=e81]
              - generic [ref=e82]:
                - generic [ref=e83]: bloglab.eu
                - generic [aria-hidden] [ref=e84]: ↗
          - generic [ref=e85]:
            - paragraph [ref=e86]: Digitalni prostor za kulturo, zabavo, šport in zanimive zgodbe.
            - generic [ref=e87]:
              - link "Predstavitev ↗" [ref=e88] [cursor=pointer]:
                - /url: /portfolio/blog-lab
              - link "Spletna stran ↗" [ref=e89] [cursor=pointer]:
                - /url: https://bloglab.eu
        - article [ref=e90]:
          - link "Preberite več o projektu Black Raven Solutions" [ref=e91] [cursor=pointer]:
            - /url: /portfolio/black-raven
            - generic [ref=e92]:
              - generic [ref=e93]:
                - generic [ref=e94]: Predstavitvena spletna stran
                - generic [ref=e95]: 02 / 04
              - generic [ref=e96]:
                - paragraph [ref=e97]: Doživetja, zasidrana v naravi
                - heading "Black Raven Solutions" [level=3] [ref=e98]
              - generic [ref=e99]:
                - generic [ref=e100]: blackraven.solutions
                - generic [aria-hidden] [ref=e101]: ↗
          - generic [ref=e102]:
            - paragraph [ref=e103]: Digitalna predstavitev Wilderness Academy in njenih programov v naravi.
            - generic [ref=e104]:
              - link "Predstavitev ↗" [ref=e105] [cursor=pointer]:
                - /url: /portfolio/black-raven
              - link "Spletna stran ↗" [ref=e106] [cursor=pointer]:
                - /url: https://blackraven.solutions
        - article [ref=e107]:
          - link "Preberite več o projektu Zavod ZZT" [ref=e108] [cursor=pointer]:
            - /url: /portfolio/zavod-zzt
            - generic [ref=e109]:
              - generic [ref=e110]:
                - generic [ref=e111]: Organizacijska spletna stran
                - generic [ref=e112]: 03 / 04
              - generic [ref=e113]:
                - paragraph [ref=e114]: Prostor za zelene ideje
                - heading "Zavod ZZT" [level=3] [ref=e115]
              - generic [ref=e116]:
                - generic [ref=e117]: zavod-zzt.eu
                - generic [aria-hidden] [ref=e118]: ↗
          - generic [ref=e119]:
            - paragraph [ref=e120]: Spletna predstavitev Zavoda za zeleno tehnologijo.
            - generic [ref=e121]:
              - link "Predstavitev ↗" [ref=e122] [cursor=pointer]:
                - /url: /portfolio/zavod-zzt
              - link "Spletna stran ↗" [ref=e123] [cursor=pointer]:
                - /url: https://zavod-zzt.eu
        - article [ref=e124]:
          - link "Preberite več o projektu Moj Glas Šteje" [ref=e125] [cursor=pointer]:
            - /url: /portfolio/moj-glas-steje
            - generic [ref=e126]:
              - generic [ref=e127]:
                - generic [ref=e128]: Projektna spletna stran
                - generic [ref=e129]: 04 / 04
              - generic [ref=e130]:
                - paragraph [ref=e131]: Jasen prostor za sporočilo
                - heading "Moj Glas Šteje" [level=3] [ref=e132]
              - generic [ref=e133]:
                - generic [ref=e134]: mojglassteje.eu
                - generic [aria-hidden] [ref=e135]: ↗
          - generic [ref=e136]:
            - paragraph [ref=e137]: Spletna predstavitev projekta Moj Glas Šteje.
            - generic [ref=e138]:
              - link "Predstavitev ↗" [ref=e139] [cursor=pointer]:
                - /url: /portfolio/moj-glas-steje
              - link "Spletna stran ↗" [ref=e140] [cursor=pointer]:
                - /url: https://mojglassteje.eu
    - generic [ref=e142]:
      - generic [ref=e143]:
        - paragraph [ref=e144]: 02 — Kako delamo
        - heading "Dobro spletno mesto se začne s pravo idejo." [level=2] [ref=e145]
        - paragraph [ref=e146]: Ne prodajamo samo spletnih strani. Pomagamo oblikovati digitalno predstavitev, ki ima razlog, smer in značaj.
        - link "Raziščite storitve ↗" [ref=e147] [cursor=pointer]:
          - /url: /storitve
      - generic [ref=e148]:
        - generic [ref=e149]:
          - generic [ref=e150]: "01"
          - generic [ref=e151]:
            - heading "Zasnova" [level=3] [ref=e152]
            - paragraph [ref=e153]: Najprej razjasnimo sporočilo, občinstvo in pot, ki obiskovalca pripelje do vas.
        - generic [ref=e154]:
          - generic [ref=e155]: "02"
          - generic [ref=e156]:
            - heading "Oblikovanje" [level=3] [ref=e157]
            - paragraph [ref=e158]: Vizualna identiteta, tipografija in struktura, ki odražajo vaše podjetje.
        - generic [ref=e159]:
          - generic [ref=e160]: "03"
          - generic [ref=e161]:
            - heading "Razvoj" [level=3] [ref=e162]
            - paragraph [ref=e163]: Hitre, odzivne spletne strani z urejeno tehnično osnovo in prostorom za rast.
    - generic [ref=e165]:
      - generic [ref=e166]:
        - paragraph [ref=e167]: 03 — Naslednji korak
        - heading "Imate projekt v mislih? Začnimo pri dobri osnovi." [level=2] [ref=e168]
      - link "Kako začeti" [ref=e169] [cursor=pointer]:
        - /url: /kontakt
        - text: Kako začeti
        - generic [aria-hidden] [ref=e170]: ↗
  - contentinfo [ref=e171]:
    - generic [ref=e172]:
      - generic [ref=e173]:
        - link "lumeli." [ref=e174] [cursor=pointer]:
          - /url: /
        - paragraph [ref=e175]: Lepe spletne strani. Pametne digitalne rešitve. Izdelane s premislekom.
        - link "dan.grmusa@gmail.com" [ref=e176] [cursor=pointer]:
          - /url: mailto:dan.grmusa@gmail.com
      - navigation "Povezave v nogi strani" [ref=e177]:
        - generic [ref=e178]:
          - link "Domov" [ref=e179] [cursor=pointer]:
            - /url: /
          - link "Storitve" [ref=e180] [cursor=pointer]:
            - /url: /storitve
          - link "Reference" [ref=e181] [cursor=pointer]:
            - /url: /portfolio
          - link "Paketi" [ref=e182] [cursor=pointer]:
            - /url: /paketi
          - link "Ponudba" [ref=e183] [cursor=pointer]:
            - /url: /ponudba
          - link "Kuponi" [ref=e184] [cursor=pointer]:
            - /url: /kuponi
          - link "Konfigurator" [ref=e185] [cursor=pointer]:
            - /url: /konfigurator
          - link "Partnerji" [ref=e186] [cursor=pointer]:
            - /url: /partnerji
          - link "O nas" [ref=e187] [cursor=pointer]:
            - /url: /o-nas
          - link "Kontakt" [ref=e188] [cursor=pointer]:
            - /url: /kontakt
          - link "Zasebnost" [ref=e189] [cursor=pointer]:
            - /url: /politika-zasebnosti
          - link "Pravni podatki" [ref=e190] [cursor=pointer]:
            - /url: /pravni-podatki
    - generic [ref=e191]:
      - generic [ref=e192]: © 2026 Lumeli · digitalni studio
      - generic [ref=e193]: Blagovna znamka družbe CENTURION, trgovina in storitve, d.o.o. · MŠ 9184015000 · ID za DDV SI95969977
```

# Test source

```ts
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
  185 |     // Check primary text colors are used
  186 |     const body = page.locator('body');
  187 |     const color = await body.evaluate(el => getComputedStyle(el).color);
  188 |     expect(color).toBeTruthy();
  189 |   });
  190 | 
  191 |   test('Focus indicators visible', async ({ page }) => {
  192 |     await page.goto('/');
  193 |     await page.waitForLoadState('networkidle');
  194 | 
  195 |     // Tab to first focusable element
  196 |     await page.keyboard.press('Tab');
  197 |     const focused = page.locator(':focus');
  198 |     await expect(focused).toBeVisible();
  199 |   });
  200 | });
  201 | 
  202 | test.describe('Performance', () => {
  203 |   test('Page loads within acceptable time', async ({ page }) => {
  204 |     const start = Date.now();
  205 |     await page.goto('/');
  206 |     await page.waitForLoadState('networkidle');
  207 |     const loadTime = Date.now() - start;
  208 |     expect(loadTime).toBeLessThan(5000); // 5 seconds max
  209 |   });
  210 | 
  211 |   test('No console errors on main pages', async ({ page }) => {
  212 |     const errors: string[] = [];
  213 |     page.on('console', msg => {
  214 |       if (msg.type() === 'error') {
  215 |         errors.push(msg.text());
  216 |       }
  217 |     });
  218 | 
  219 |     await page.goto('/');
  220 |     await page.waitForLoadState('networkidle');
  221 | 
  222 |     // Filter out known benign errors
  223 |     const criticalErrors = errors.filter(e =>
  224 |       !e.includes('favicon') &&
  225 |       !e.includes('preload') &&
  226 |       !e.includes('chunk')
  227 |     );
> 228 |     expect(criticalErrors.length).toBe(0);
      |                                   ^ Error: expect(received).toBe(expected) // Object.is equality
  229 |   });
  230 | });
```