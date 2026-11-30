# Blog jsonsetka.com/blog/

Blog jest budowany przez Eleventy (11ty). Strona główna `index.html` nie jest przetwarzana, tylko kopiowana bez zmian do katalogu wynikowego `_site/`.

## Ustawienia Cloudflare Pages (jednorazowo)

Workers & Pages → projekt strony → Settings → Build:

| Pole | Wartość |
|---|---|
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `_site` |
| Root directory | puste |

Wersja Node.js jest odczytywana z pliku `.nvmrc` (22).

## Nowy wpis

1. Skopiuj `src/blog/posts/_szablon-wpisu.md` do `src/blog/posts/<adres-wpisu>.md`. Nazwa pliku staje się adresem: `consent-mode-v2-ga4.md` → `https://jsonsetka.com/blog/consent-mode-v2-ga4/`.
2. Uzupełnij pola w nagłówku pliku (title, description, date, tags) i usuń `draft: true`.
3. Obrazy wrzucaj do `src/blog/img/` i wstawiaj jako `![opis](/blog/img/plik.png)`.
4. Commit i push na `main`. Cloudflare zbuduje stronę, a wpis automatycznie trafi do listy `/blog/`, `sitemap.xml`, kanału `/blog/feed.xml` i sekcji „Czytaj dalej” w innych wpisach.

## Podgląd lokalny

```
npm install
npm start
```

Strona działa pod `http://localhost:8080/`. W podglądzie widać też wpisy z `draft: true`; build produkcyjny (`npm run build`) je pomija.

## Co jest generowane automatycznie (SEO)

- `<title>`, meta description, canonical, Open Graph, Twitter Card, `article:published_time` / `article:modified_time`
- dane strukturalne: `BlogPosting` + `BreadcrumbList` we wpisie, `Blog` + `CollectionPage` + `BreadcrumbList` na liście
- `sitemap.xml` z datą `lastmod` (pole `updated` we wpisie albo data publikacji)
- kanał Atom `/blog/feed.xml`
- kotwice nagłówków H2/H3, lazy loading obrazów, `rel="noopener"` dla linków zewnętrznych
- paginacja listy po 12 wpisów (`/blog/strona/2/`)
- `noindex` na `/blog/`, dopóki nie ma żadnego opublikowanego wpisu
- domyślny obraz udostępnień `src/assets/og-default.png` (1200×630)

## Analityka (GTM-NBXWD8LM)

Przed kontenerem GTM każda strona bloga wysyła do `dataLayer`:

```
{ page_type: "blog_post" | "blog_list", content_group: "blog",
  article_title, article_tags, article_published }   // pola article_* tylko we wpisach
```

Przyciski CTA mają atrybut `data-cta`: `blog_post_konsultacja` (blok pod artykułem) i `blog_nav_konsultacja` (menu).

## Linki do bloga na stronie głównej

Linki „Blog” są w menu, menu mobilnym i stopce `index.html`. Zdjęcie z sekcji „O mnie” leży w `img/` i jest używane także w bloku autora pod wpisami.

## Dane autora

`src/_data/site.js` → `author.name`, `author.jobTitle`, `author.linkedin`. Pola trafiają do danych strukturalnych i bloku autora pod każdym wpisem.
