# Grzegorz Cieślik Portfolio 3.0.2

Dwujęzyczne portfolio osobiste zbudowane w React, Vite i Motion. Wersja 3.0.2 stabilizuje warstwę layoutu do modelu **intrinsic responsive design**, dzięki czemu komponenty reagują na faktycznie dostępną przestrzeń zamiast na listę konkretnych urządzeń.

## Adresy językowe

- `/pl/` - wersja polska
- `/en/` - wersja angielska
- `/` - przekierowanie do odpowiedniej wersji językowej

Obie wersje mają osobne canonicale, `hreflang`, metadane Open Graph, Twitter Card oraz dane strukturalne `ProfilePage` i `Person`.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Build produkcyjny:

```bash
npm run build
npm run preview
```

## Wdrożenie na Vercel

1. Zaimportuj repozytorium albo prześlij wszystkie pliki z paczki do projektu Vercel.
2. Framework: Vite.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.
5. Dodaj domeny `gregcieslik.pl` i `www.gregcieslik.pl`.
6. Ustaw preferowaną domenę główną.
7. Skopiuj dokładne rekordy DNS pokazane przez Vercel do panelu nazwa.pl.

## Architektura responsywna 3.0.2

- płynne odstępy i typografia oparte na `clamp()`,
- stabilne siatki przełączane przez container queries dopiero przy bezpiecznej szerokości kolumn,
- container queries dla sekcji O mnie, credentials, kart kompetencji, slidera, procesu i kontaktu,
- tylko trzy globalne breakpointy: 600 px, 900 px i 1200 px,
- brak sztywnych wysokości zależnych od długości tekstu,
- dedykowane filmy i postery hero dla desktopu oraz mobile,
- stabilny układ PL i EN oraz zabezpieczenia dla ekranów pośrednich i nietypowego zoomu,
- obsługa zoomu, długich nagłówków i wąskich kontenerów,
- hover tylko na urządzeniach z precyzyjnym wskaźnikiem,
- respektowanie `prefers-reduced-motion`.

## Poprawki stabilizujące 3.0.2

- układ O mnie pozostaje jednokolumnowy, dopóki obie kolumny nie mają wystarczającej szerokości,
- credentials przechodzą do dwóch kolumn dopiero w szerokim kontenerze,
- karty kompetencji używają 1, 2 lub 3 kolumn według realnej szerokości komponentu,
- slider rozdziela obraz i opis dopiero przy bezpiecznej szerokości,
- kontakt wykorzystuje układ dwukolumnowy na szerokich ekranach, a na mniejszych pozostaje zwarty,
- dodano zabezpieczenie hero dla szerokich, ale niskich ekranów.

## Najważniejsze komponenty

```text
src/
  components/
    MenuOverlay.jsx
    Navbar.jsx
    SectionHeader.jsx
    VideoBackground.jsx
  sections/
    About.jsx
    Approach.jsx
    Contact.jsx
    Expertise.jsx
    Hero.jsx
    Proof.jsx
  assets/
  App.jsx
  content.js
  icons.jsx
  main.jsx
  styles.css
pl/index.html
en/index.html
public/
```

## Zakres testów rekomendowanych po deploymencie

- szerokości: 320, 360, 390, 430, 600, 768, 820, 1024, 1280, 1366, 1440, 1920 i 2560 px,
- zoom: 100%, 125%, 150% i 200%,
- języki: PL i EN,
- orientacja pionowa i pozioma telefonu,
- klawiatura: menu, focus trap, Escape i skip link,
- gest przesunięcia w sliderze projektów,
- `prefers-reduced-motion`.

## Kontakt

Strona korzysta z adresu `kontakt@gregcieslik.pl` oraz bezpośredniego linku do LinkedIn.


## Mobile hero hotfix 3.0.2

- capped mobile hero height between 40rem and 52rem
- removed the empty mobile hero footer spacer
- added a short-screen fallback
- added print and full-page capture safeguards
