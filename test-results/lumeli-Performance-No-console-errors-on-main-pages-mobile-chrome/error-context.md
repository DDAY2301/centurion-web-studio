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
        - button "Odpri meni" [ref=e10] [cursor=pointer]:
          - generic [ref=e11]: Meni
  - main [ref=e15]:
    - region "Black Friday ponudba" [ref=e16]:
      - generic [ref=e17]:
        - generic [ref=e18]:
          - generic [ref=e19]: Black Friday · −30 %
          - paragraph [ref=e20]:
            - text: "Za spletne projekte. Velja do: 7. december 2026 ob 23.59. Koda:"
            - strong [ref=e21]: BLACKFRIDAY30
        - link "Oglejte si kupone ↗" [ref=e22] [cursor=pointer]:
          - /url: /kuponi
    - generic [ref=e24]:
      - generic [ref=e25]:
        - generic [ref=e26]: Lumeli / Digitalni studio
        - generic [ref=e27]: Slovenija · 2026
      - generic [ref=e28]:
        - generic [ref=e29]:
          - paragraph [ref=e30]: Za podjetja, ki razmišljajo naprej
          - heading "Spletne strani, ki pustijo vtis." [level=1] [ref=e32]
          - paragraph [ref=e33]: Oblikujemo in razvijamo spletne strani, ki vaše podjetje predstavijo jasno, samozavestno in profesionalno. Brez generičnih predlog. S premislekom o vsaki podrobnosti.
          - generic [ref=e34]:
            - link "Oglejte si naše delo" [ref=e35] [cursor=pointer]:
              - /url: /portfolio
              - text: Oglejte si naše delo
              - generic [aria-hidden] [ref=e36]: ↗
            - link "Pridobite ponudbo" [ref=e37] [cursor=pointer]:
              - /url: /ponudba
              - text: Pridobite ponudbo
              - generic [aria-hidden] [ref=e38]: ↗
          - paragraph [ref=e39]: Lumeli je digitalni studio pod okriljem Centurion d.o.o.
        - generic [ref=e40]:
          - generic [ref=e41]:
            - generic [ref=e42]:
              - generic [ref=e43]: Digital first
              - generic [ref=e44]: Studio / Lumeli
            - generic [ref=e45]:
              - paragraph [aria-hidden] [ref=e46]: L.
              - paragraph [ref=e47]: Manj hrupa.Več značaja.
            - generic [ref=e48]:
              - generic [ref=e49]: Strategija
              - generic [ref=e50]: Oblikovanje
              - generic [ref=e51]: Razvoj
          - generic [ref=e52]:
            - generic [ref=e53]: Digitalno, vendar osebno
            - generic [aria-hidden] [ref=e54]: ↗
      - generic [ref=e55]:
        - paragraph [ref=e56]:
          - strong [ref=e57]: 01 /
          - text: Spletne strani po meri
        - paragraph [ref=e58]:
          - strong [ref=e59]: 02 /
          - text: Jasna uporabniška izkušnja
        - paragraph [ref=e60]:
          - strong [ref=e61]: 03 /
          - text: Razvoj in dolgoročna podpora
    - generic [ref=e63]:
      - generic [ref=e64]:
        - paragraph [ref=e65]: 01 — Izbrani projekti
        - generic [ref=e66]:
          - heading "Naše delo pove več kot obljube." [level=2] [ref=e67]
          - link "Vse reference ↗" [ref=e68] [cursor=pointer]:
            - /url: /portfolio
      - generic [ref=e69]:
        - article [ref=e70]:
          - link "Preberite več o projektu BlogLab" [ref=e71] [cursor=pointer]:
            - /url: /portfolio/blog-lab
            - generic [ref=e72]:
              - generic [ref=e73]:
                - generic [ref=e74]: Digitalni medij
                - generic [ref=e75]: 01 / 04
              - generic [ref=e76]:
                - paragraph [ref=e77]: Vsebina, ki dobi svoj prostor
                - heading "BlogLab" [level=3] [ref=e78]
              - generic [ref=e79]:
                - generic [ref=e80]: bloglab.eu
                - generic [aria-hidden] [ref=e81]: ↗
          - generic [ref=e82]:
            - paragraph [ref=e83]: Digitalni prostor za kulturo, zabavo, šport in zanimive zgodbe.
            - generic [ref=e84]:
              - link "Predstavitev ↗" [ref=e85] [cursor=pointer]:
                - /url: /portfolio/blog-lab
              - link "Spletna stran ↗" [ref=e86] [cursor=pointer]:
                - /url: https://bloglab.eu
        - article [ref=e87]:
          - link "Preberite več o projektu Black Raven Solutions" [ref=e88] [cursor=pointer]:
            - /url: /portfolio/black-raven
            - generic [ref=e89]:
              - generic [ref=e90]:
                - generic [ref=e91]: Predstavitvena spletna stran
                - generic [ref=e92]: 02 / 04
              - generic [ref=e93]:
                - paragraph [ref=e94]: Doživetja, zasidrana v naravi
                - heading "Black Raven Solutions" [level=3] [ref=e95]
              - generic [ref=e96]:
                - generic [ref=e97]: blackraven.solutions
                - generic [aria-hidden] [ref=e98]: ↗
          - generic [ref=e99]:
            - paragraph [ref=e100]: Digitalna predstavitev Wilderness Academy in njenih programov v naravi.
            - generic [ref=e101]:
              - link "Predstavitev ↗" [ref=e102] [cursor=pointer]:
                - /url: /portfolio/black-raven
              - link "Spletna stran ↗" [ref=e103] [cursor=pointer]:
                - /url: https://blackraven.solutions
        - article [ref=e104]:
          - link "Preberite več o projektu Zavod ZZT" [ref=e105] [cursor=pointer]:
            - /url: /portfolio/zavod-zzt
            - generic [ref=e106]:
              - generic [ref=e107]:
                - generic [ref=e108]: Organizacijska spletna stran
                - generic [ref=e109]: 03 / 04
              - generic [ref=e110]:
                - paragraph [ref=e111]: Prostor za zelene ideje
                - heading "Zavod ZZT" [level=3] [ref=e112]
              - generic [ref=e113]:
                - generic [ref=e114]: zavod-zzt.eu
                - generic [aria-hidden] [ref=e115]: ↗
          - generic [ref=e116]:
            - paragraph [ref=e117]: Spletna predstavitev Zavoda za zeleno tehnologijo.
            - generic [ref=e118]:
              - link "Predstavitev ↗" [ref=e119] [cursor=pointer]:
                - /url: /portfolio/zavod-zzt
              - link "Spletna stran ↗" [ref=e120] [cursor=pointer]:
                - /url: https://zavod-zzt.eu
        - article [ref=e121]:
          - link "Preberite več o projektu Moj Glas Šteje" [ref=e122] [cursor=pointer]:
            - /url: /portfolio/moj-glas-steje
            - generic [ref=e123]:
              - generic [ref=e124]:
                - generic [ref=e125]: Projektna spletna stran
                - generic [ref=e126]: 04 / 04
              - generic [ref=e127]:
                - paragraph [ref=e128]: Jasen prostor za sporočilo
                - heading "Moj Glas Šteje" [level=3] [ref=e129]
              - generic [ref=e130]:
                - generic [ref=e131]: mojglassteje.eu
                - generic [aria-hidden] [ref=e132]: ↗
          - generic [ref=e133]:
            - paragraph [ref=e134]: Spletna predstavitev projekta Moj Glas Šteje.
            - generic [ref=e135]:
              - link "Predstavitev ↗" [ref=e136] [cursor=pointer]:
                - /url: /portfolio/moj-glas-steje
              - link "Spletna stran ↗" [ref=e137] [cursor=pointer]:
                - /url: https://mojglassteje.eu
    - generic [ref=e139]:
      - generic [ref=e140]:
        - paragraph [ref=e141]: 02 — Kako delamo
        - heading "Dobro spletno mesto se začne s pravo idejo." [level=2] [ref=e142]
        - paragraph [ref=e143]: Ne prodajamo samo spletnih strani. Pomagamo oblikovati digitalno predstavitev, ki ima razlog, smer in značaj.
        - link "Raziščite storitve ↗" [ref=e144] [cursor=pointer]:
          - /url: /storitve
      - generic [ref=e145]:
        - generic [ref=e146]:
          - generic [ref=e147]: "01"
          - generic [ref=e148]:
            - heading "Zasnova" [level=3] [ref=e149]
            - paragraph [ref=e150]: Najprej razjasnimo sporočilo, občinstvo in pot, ki obiskovalca pripelje do vas.
        - generic [ref=e151]:
          - generic [ref=e152]: "02"
          - generic [ref=e153]:
            - heading "Oblikovanje" [level=3] [ref=e154]
            - paragraph [ref=e155]: Vizualna identiteta, tipografija in struktura, ki odražajo vaše podjetje.
        - generic [ref=e156]:
          - generic [ref=e157]: "03"
          - generic [ref=e158]:
            - heading "Razvoj" [level=3] [ref=e159]
            - paragraph [ref=e160]: Hitre, odzivne spletne strani z urejeno tehnično osnovo in prostorom za rast.
    - generic [ref=e162]:
      - generic [ref=e163]:
        - paragraph [ref=e164]: 03 — Naslednji korak
        - heading "Imate projekt v mislih? Začnimo pri dobri osnovi." [level=2] [ref=e165]
      - link "Kako začeti" [ref=e166] [cursor=pointer]:
        - /url: /kontakt
        - text: Kako začeti
        - generic [aria-hidden] [ref=e167]: ↗
  - contentinfo [ref=e168]:
    - generic [ref=e169]:
      - generic [ref=e170]:
        - link "lumeli." [ref=e171] [cursor=pointer]:
          - /url: /
        - paragraph [ref=e172]: Lepe spletne strani. Pametne digitalne rešitve. Izdelane s premislekom.
        - link "dan.grmusa@gmail.com" [ref=e173] [cursor=pointer]:
          - /url: mailto:dan.grmusa@gmail.com
      - navigation "Povezave v nogi strani" [ref=e174]:
        - generic [ref=e175]:
          - link "Domov" [ref=e176] [cursor=pointer]:
            - /url: /
          - link "Storitve" [ref=e177] [cursor=pointer]:
            - /url: /storitve
          - link "Reference" [ref=e178] [cursor=pointer]:
            - /url: /portfolio
          - link "Paketi" [ref=e179] [cursor=pointer]:
            - /url: /paketi
          - link "Ponudba" [ref=e180] [cursor=pointer]:
            - /url: /ponudba
          - link "Kuponi" [ref=e181] [cursor=pointer]:
            - /url: /kuponi
          - link "Konfigurator" [ref=e182] [cursor=pointer]:
            - /url: /konfigurator
          - link "Partnerji" [ref=e183] [cursor=pointer]:
            - /url: /partnerji
          - link "O nas" [ref=e184] [cursor=pointer]:
            - /url: /o-nas
          - link "Kontakt" [ref=e185] [cursor=pointer]:
            - /url: /kontakt
          - link "Zasebnost" [ref=e186] [cursor=pointer]:
            - /url: /politika-zasebnosti
          - link "Pravni podatki" [ref=e187] [cursor=pointer]:
            - /url: /pravni-podatki
    - generic [ref=e188]:
      - generic [ref=e189]: © 2026 Lumeli · digitalni studio
      - generic [ref=e190]: Blagovna znamka družbe CENTURION, trgovina in storitve, d.o.o. · MŠ 9184015000 · ID za DDV SI95969977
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