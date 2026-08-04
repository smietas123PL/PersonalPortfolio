# Grzegorz Cieślik Portfolio 2.8.0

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

Sekcja kontaktowa udostępnia główną akcję „Napisz e-mail”, przycisk kopiowania adresu oraz bezpośredni link do LinkedIn.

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


## Zmiany 2.8.0

- Zwiększone najmniejsze teksty i kontrast opisów, szczególnie na urządzeniach mobilnych.
- Dodany osobny pionowy film i poster hero dla ekranów do 767 px.
- Historia wykształcenia i historia certyfikatów mają osobne rozwijane sekcje.
- Główna akcja kontaktowa prowadzi bezpośrednio do wiadomości e-mail.
- Przycisk kopiowania adresu pozostaje akcją pomocniczą.
- Archiwum wydania jest weryfikowane po ponownym rozpakowaniu.
