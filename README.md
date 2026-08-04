# Grzegorz Cieślik — personal portfolio

Dwujęzyczne portfolio PL/EN zbudowane w React 19, Vite, Motion i plain CSS. Strona jest przygotowana pod wdrożenie na Vercel i wykorzystuje lokalny materiał wideo w sekcji hero.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

## Build produkcyjny

```bash
npm run build
npm run preview
```

## Wdrożenie na Vercel

1. Umieść projekt w repozytorium GitHub/GitLab/Bitbucket.
2. Zaimportuj repozytorium w Vercel.
3. Vercel wykryje Vite; ustawienia są również jawnie zapisane w `vercel.json`.
4. Deploy.

Można też rozpakować paczkę i uruchomić w katalogu projektu:

```bash
npx vercel
```

## Personalizacja

- Treści PL i EN znajdują się w obiekcie `copy` w `src/App.jsx`.
- Link LinkedIn jest użyty w menu, hero i sekcji kontaktowej.
- Film znajduje się lokalnie w `src/assets/hero-video.mp4`.
- Kolory, layout i breakpointy znajdują się w `src/styles.css`.

## Poprawka 2.0.1

Ikona LinkedIn jest osadzona jako lokalny komponent SVG. Eliminuje to błąd produkcyjnego buildu `MISSING_EXPORT`, występujący w wersjach `lucide-react`, które nie eksportują ikon marek.

## Aktualizacja 2.1.0

- Nazwa w nawigacji prowadzi bezpośrednio do profilu LinkedIn.
- Menu przeniesiono obok przełącznika języka.
- Usunięto dodatkowy pill z opisem specjalizacji, eyebrow w hero i drugi przycisk hero.
- Hero ma pogrubioną typografię.
- Nagłówki sekcji i karty nie używają numeracji.
- Karty kompetencji mają nowe ikony oraz subtelne animacje hover.


## Aktualizacja 2.2.0

- Sekcja „O mnie” została rozbudowana o edukację, ukończone programy i historię certyfikacji.
- Dodano Executive MBA, studia menadżerskie, program Team Leader, wykształcenie teleinformatyczne i techniczne.
- Dodano osiem certyfikatów i kwalifikacji wraz z instytucjami wydającymi oraz rokiem uzyskania.
- Poświadczenia, których ważność zakończyła się w 2025 roku, są wyraźnie oznaczone jako historyczne.
- Karty edukacji i certyfikatów mają subtelne animacje hover oraz responsywny układ.
- Zamiast nieautoryzowanych logotypów zastosowano neutralne monogramy instytucji i organizacji.
