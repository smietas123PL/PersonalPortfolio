# Grzegorz Cieślik Portfolio 2.7.0

Dwujęzyczne portfolio osobiste zbudowane w React, Vite i Motion. Projekt jest przygotowany do wdrożenia na Vercel i podłączenia domeny `www.gregcieslik.pl`.

## Najważniejsze adresy

- `/pl/` - wersja polska
- `/en/` - wersja angielska
- `/` - przekierowanie do `/pl/`

Każda wersja językowa ma osobny canonical, `hreflang`, metadane Open Graph, Twitter Card oraz dane strukturalne `ProfilePage` i `Person`.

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

1. Zaimportuj repozytorium lub prześlij zawartość paczki do nowego projektu Vercel.
2. Framework powinien zostać wykryty jako Vite.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.
5. Dodaj domeny `gregcieslik.pl` i `www.gregcieslik.pl` w ustawieniach projektu.
6. Ustaw `www.gregcieslik.pl` jako domenę główną.
7. Skopiuj rekordy DNS pokazane przez Vercel do panelu DNS w nazwa.pl.

Nie wpisuj rekordów DNS na podstawie przykładu. Użyj dokładnie wartości wygenerowanych dla projektu przez Vercel.

## Kontakt

Sekcja kontaktowa nie udaje formularza serwerowego. Udostępnia adres `kontakt@gregcieslik.pl`, przycisk kopiowania i bezpośredni link do LinkedIn.

## Struktura

```text
src/
  components/
  sections/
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


## Zmiany 2.7.0

- Wzmocniony kontrast, gradient i kadrowanie filmu w hero.
- Hero komunikuje skalę: globalny oddział IT zatrudniający 150 osób.
- Sekcja O mnie pokazuje 17+ lat doświadczenia, skalę zespołu i globalny zakres działania.
- Usunięte dodatkowe tagi i link pomocniczy z pierwszego ekranu.
- Zwiększona czytelność drobnych tekstów i kontrastów.
