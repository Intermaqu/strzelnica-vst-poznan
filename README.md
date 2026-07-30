# Strzelnica Interaktywna VST Pro — Anakonda Poznań

Statyczna strona WWW (HTML/CSS/JS, bez frameworków i bez procesu budowania).
Szybka, responsywna, przygotowana pod SEO, z ciemnym „taktycznym" motywem.

## Podgląd lokalny
Wystarczy otworzyć `index.html` w przeglądarce (dwuklik).
> Uwaga: mapa Google i czcionki Google wymagają internetu; bez sieci strona nadal
> działa, tylko użyje czcionek systemowych, a mapa się nie załaduje.

## Struktura
```
index.html                 – strona główna (landing, sekcje 01–11)
polityka-prywatnosci.html  – polityka prywatności (RODO)
regulamin.html             – regulamin serwisu (terms of use)
polityka-cookies.html      – polityka cookies
assets/
  css/style.css            – style (ciemny motyw, RWD, animacje)
  js/main.js               – menu, animacje, liczniki, galeria (lightbox),
                             banner cookies, zgoda na mapę, obsługa wideo
  img/galeria-*.jpg        – zdjęcia (pobrane ze starej strony)
  favicon.svg              – ikona (celownik)
robots.txt · sitemap.xml · site.webmanifest
```

## Filmy / wideo
Sekcja „System w akcji" osadza 2 filmy z YouTube (oficjalne materiały producenta
systemu — Laser Ammo). Zastosowano „lekki" facade: na starcie ładuje się tylko
miniatura, a odtwarzacz `youtube-nocookie` dopiero po kliknięciu „play"
(bez cookies do tego momentu). Aby podmienić film — zmień `data-id` (ID z linku
YouTube) w sekcji `#filmy` w `index.html`.

## Publikacja (hosting)
Wgraj całą zawartość folderu na serwer WWW (public_html) przez FTP —
strona nie wymaga PHP, bazy danych ani Node.js.
Darmowe opcje: **Netlify** / **Cloudflare Pages** / **GitHub Pages**.

## Cookies / prywatność
- Baner cookies zapisuje wybór w `localStorage` (bez własnych trackerów).
- Mapa Google ładuje się **dopiero po zgodzie** (lub po kliknięciu „Pokaż mapę").
- Dokumenty prawne to **wzory** dostosowane do działalności — warto zweryfikować
  je z prawnikiem i uzupełnić formę prawną / NIP, jeśli działalność jest zarejestrowana
  (miejsce oznaczone komentarzem w `polityka-prywatnosci.html`).

## Co warto jeszcze uzupełnić
- **Adres / mapa**: `ul. Piwoniowa 18, Poznań` (bez kodu pocztowego — dodaj, jeśli trzeba).
- **Godziny otwarcia**: nie były podane, więc ich nie ma. Dasz je? Dodam + do JSON-LD.
- Liczby marketingowe („50+ scenariuszy") i opisy trybów — potwierdź lub popraw.

## SEO — co jest zrobione
- Tytuł, opis, słowa kluczowe, `canonical`, `lang="pl"`
- Open Graph + Twitter Card (podgląd linku w social media)
- Dane strukturalne JSON-LD: `SportsActivityLocation` (adres, telefon, ceny) + `FAQPage`
- Semantyczny HTML5, `alt` na zdjęciach, `loading="lazy"`
- `robots.txt`, `sitemap.xml`, favicon, manifest; podstrony prawne jako `noindex`
- Responsywność (zweryfikowana — brak poziomego przewijania), `prefers-reduced-motion`,
  dostępność (skip link, focus, ARIA, obsługa klawiatury w galerii)
