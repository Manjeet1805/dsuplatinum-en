# DSU Platinum – English version

Static rebuild of dsuplatinum.com in English (HTML/CSS/JS, no build step).

## Bilder einfügen
Lege die Dateien mit genau diesen Namen in `assets/images/` – sie erscheinen automatisch, solange zeigt die Seite einen Platzhalter:

| Datei | Wo | Größe (Original) |
|---|---|---|
| `logo-white.png` | Logo im Hero | 328×96 |
| `logo-grey.png` | Logo im Footer | 328×96 |
| `hero.jpg` | Hero Desktop | 1920×1080 |
| `hero-mobile.jpg` | Hero Mobile | ca. 800×1400 |
| `gallery-1.jpg` | Manjeet-Section, großes Bild | 1454×818 |
| `gallery-2.jpg`, `gallery-3.jpg` | Manjeet-Section, quadratisch | 720×720 |
| `mockup-products.png`, `mockup-2.png`, `mockup-3.png`, `mockup-4.png` | 90-Tage-Section (transparente PNG-Ebenen, gleiche Größe) | 1422×1076 |
| `dashboard-1.png` … `dashboard-6.png` | Slider in der letzten Section | 1264×882 |
| `favicon.png` | Browser-Tab | 32×32 |

Andere Dateiendung (z. B. `.webp`)? Dann nur den Pfad in `index.html` anpassen.

## Schrift
Das Original nutzt **Neue Montreal** (Pangram Pangram, für kommerzielle Nutzung lizenzpflichtig).
Mit Lizenz: `NeueMontreal-Regular.woff2` und `NeueMontreal-Medium.woff2` nach `assets/fonts/` legen. Ohne Dateien wird automatisch **Inter Tight** genutzt.

## Links
- Erstgespräch: Typeform-Link (2× in `index.html`)
- Einführungsvideo: zeigt aktuell noch auf `dsuplatinum.com/video` (deutsche Seite) – bei Bedarf ersetzen.

## Lokal ansehen
```bash
npx serve .
```

## Deploy
1. Neues GitHub-Repo anlegen und pushen:
   ```bash
   git init && git add . && git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<user>/dsu-platinum-en.git
   git push -u origin main
   ```
2. vercel.com → *Add New → Project* → Repo importieren → Framework Preset **Other** → Deploy. Kein Build-Command nötig.
3. Jeder Push auf `main` deployt automatisch neu.

## SEO
Die Domain steht aktuell als `https://dsu-platinum-en.vercel.app` drin. Bei eigener Domain überall ersetzen:
```bash
grep -rl "dsu-platinum-en.vercel.app" . --include="*.html" --include="*.txt" --include="*.xml" | xargs sed -i '' 's#https://dsu-platinum-en.vercel.app#https://DEINE-DOMAIN.com#g'
```
Danach: Google Search Console → Domain verifizieren → `sitemap.xml` einreichen.
