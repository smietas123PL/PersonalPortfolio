# Grzegorz Cieślik — personal portfolio

Dwujęzyczne portfolio PL/EN zbudowane w React 19, Vite, Motion i plain CSS. Projekt jest przygotowany do wdrożenia na Vercel, wykorzystuje lokalny film w hero oraz formularz kontaktowy obsługiwany przez funkcję serverless.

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

1. Umieść projekt w repozytorium GitHub, GitLab lub Bitbucket.
2. Zaimportuj repozytorium w Vercel.
3. Vercel wykryje Vite; ustawienia są też zapisane w `vercel.json`.
4. Skonfiguruj zmienne środowiskowe formularza kontaktowego.
5. Uruchom deploy.

Możesz też wdrożyć projekt z katalogu lokalnego:

```bash
npx vercel
```

## Formularz kontaktowy

Formularz wysyła dane do `api/contact.js`, a funkcja przekazuje wiadomość przez Resend. W Vercel ustaw:

```text
RESEND_API_KEY=re_...
CONTACT_EMAIL=adres-docelowy@example.com
CONTACT_FROM=Portfolio <kontakt@twoja-domena.pl>
```

`CONTACT_FROM` jest opcjonalne. Domena nadawcy musi być zweryfikowana w Resend. Bez `RESEND_API_KEY` i `CONTACT_EMAIL` formularz pokaże komunikat błędu i pozostawi dostępny kontakt przez LinkedIn.

## Personalizacja

- Treści PL i EN znajdują się w obiekcie `copy` w `src/App.jsx`.
- Link LinkedIn jest użyty w nawigacji i sekcji kontaktowej.
- Film znajduje się w `src/assets/hero-video.mp4`.
- Logotypy znajdują się w `src/assets/logos`.
- Kolory, układ i breakpointy znajdują się w `src/styles.css`.

## Aktualizacja 2.3.0

- skrócono sekcję edukacji i certyfikatów do kompaktowych list,
- dodano lokalne logotypy uczelni, szkoły oraz organizacji certyfikujących,
- usunięto ikony oraz numerację z sekcji kompetencji i podejścia,
- zmniejszono karty kompetencji i uporządkowano ich animacje hover,
- rozszerzono opisy etapów wdrożenia,
- dodano justowanie i dzielenie wyrazów tam, gdzie poprawia to czytelność,
- tytuły sekcji „O mnie” i „Kontakt” pozostają w jednej linii na szerokich ekranach,
- dodano dwujęzyczny formularz kontaktowy z walidacją i obsługą przez Vercel Function + Resend.

## Logotypy i znaki towarowe

Logotypy są używane wyłącznie identyfikacyjnie przy wpisach dotyczących ukończonej edukacji i certyfikacji. Przed publikacją komercyjną warto zweryfikować aktualne wytyczne właścicieli znaków, w szczególności zasady używania znaku Politechniki Wrocławskiej.

## Dowody wdrożeniowe

Wersja 2.5.0 dodaje dwujęzyczną sekcję z trzema lokalnymi materiałami projektowymi:

- PreSense — plan wdrożeniowy 2027,
- AI Agents Team — website building,
- Finance dashboard.

Miniatury są zoptymalizowane do formatu WebP, a kliknięcie otwiera materiał w pełnej rozdzielczości.
