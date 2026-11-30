---
title: "Panel (dashboard) w Google Analytics 4: jak go zrobić krok po kroku"
seoTitle: "Dashboard w Google Analytics 4: panel krok po kroku"
description: "Jak zrobić własny panel (dashboard) w GA4: gdzie go znaleźć, jakie wykresy dodać, jak zmienić wymiar, zapisać i opublikować. Ze zrzutami ekranu."
date: 2026-11-30
tags:
  - GA4
  - Raporty
  - Dashboard
ogImage: /blog/img/panel-dashboard-google-analytics-krok-po-kroku-og.png
ogImageAlt: "Panel (dashboard) w Google Analytics 4: jak go zrobić krok po kroku"
---

W Google Analytics 4 można teraz zbudować własny panel: jedną stronę z najważniejszymi liczbami, bez skakania po pięciu raportach. Po angielsku Google nazywa to Dashboard, w polskim interfejsie ta opcja nazywa się **Panel**. Poniżej pokazuję, jak go zrobić od zera. Zrzuty są z GA4 tej strony, jsonsetka.com, dlatego liczby są małe.

## Czego potrzebujesz

- Rola **Edytujący** albo **Administrator** w usłudze GA4. Bez tego panel można tylko oglądać, a nie tworzyć. Role sprawdzisz w [opisie uprawnień w GA4](https://support.google.com/analytics/answer/9305587).
- 10 minut i pomysł, jakie 3–5 liczb chcesz widzieć codziennie. Na przykład: użytkownicy, sesje, źródła ruchu, ruch w czasie.

## Krok 1. Wejdź w Raporty i kliknij Utwórz

Otwórz [Google Analytics](https://analytics.google.com/analytics/web), w lewym menu kliknij **Raporty**. Nad listą raportów jest przycisk **Utwórz**.

<figure>
<a href="/blog/img/dashboard-ga4/01-raporty-utworz.webp" target="_blank" rel="noopener"><img src="/blog/img/dashboard-ga4/01-raporty-utworz.webp" alt="GA4, sekcja Raporty z zaznaczonym przyciskiem Utwórz nad listą raportów" width="1172" height="704" loading="lazy" decoding="async"></a>
<figcaption>Przycisk Utwórz jest na samej górze lewej kolumny w Raportach.</figcaption>
</figure>

## Krok 2. Wybierz Panel

Po kliknięciu **Utwórz** pojawiają się trzy opcje. Wybierz **Panel**. Pozostałe dwie (Raport szczegółowy, Raport Ogółem) to stare, znane raporty z Biblioteki.

<figure>
<a href="/blog/img/dashboard-ga4/02-utworz-panel.webp" target="_blank" rel="noopener"><img src="/blog/img/dashboard-ga4/02-utworz-panel.webp" alt="Menu Utwórz w GA4 z opcjami Panel, Raport szczegółowy i Raport Ogółem; zaznaczona opcja Panel" width="1172" height="704" loading="lazy" decoding="async"></a>
<figcaption>Panel to nowy typ raportu. Pozostałe dwie opcje działały już wcześniej.</figcaption>
</figure>

## Krok 3. Poznaj pusty panel

Otwiera się pusta siatka. Po lewej jest miejsce na wykresy, u góry przycisk **Dodaj wykres**, a po prawej lista **Dane** ze wszystkimi wymiarami i danymi z Twojej usługi. U góry po prawej zmieniasz zakres dat, tak jak w zwykłym raporcie.

<figure>
<a href="/blog/img/dashboard-ga4/03-pusty-panel.webp" target="_blank" rel="noopener"><img src="/blog/img/dashboard-ga4/03-pusty-panel.webp" alt="Pusty panel w GA4: siatka na wykresy, przycisk Dodaj wykres i lista Dane po prawej stronie" width="1172" height="704" loading="lazy" decoding="async"></a>
<figcaption>Pusty panel: przycisk Dodaj wykres i lista dostępnych danych.</figcaption>
</figure>

## Krok 4. Dodaj pierwszy wykres

Kliknij **Dodaj wykres**. Do wyboru jest sześć typów:

- **Podsumowanie statystyk**: jedna duża liczba, np. liczba użytkowników. Po włączeniu porównania dat pokazuje też zmianę w procentach.
- **Tabela**: lista, np. źródła ruchu z liczbą sesji.
- **Liniowy**: dane w czasie, dzień po dniu, tydzień po tygodniu albo miesiąc po miesiącu.
- **Słupkowy**: porównanie kilku wartości obok siebie, poziomo albo pionowo.
- **Pierścieniowy**: udział części w całości, np. jaki procent ruchu to telefony.
- **Lejkowy**: kolejne kroki, np. wejście na stronę, formularz, wysłanie formularza, oraz miejsce, w którym ludzie odpadają.

<figure>
<a href="/blog/img/dashboard-ga4/04-typy-wykresow.webp" target="_blank" rel="noopener"><img src="/blog/img/dashboard-ga4/04-typy-wykresow.webp" alt="Lista typów wykresów w panelu GA4: Podsumowanie statystyk, Tabela, Liniowy, Słupkowy, Pierścieniowy, Lejkowy" width="1172" height="704" loading="lazy" decoding="async"></a>
<figcaption>Sześć typów wykresów do wyboru.</figcaption>
</figure>

Na start wybierz **Podsumowanie statystyk**. Na siatce pojawia się karta z liczbą, a po prawej otwiera się **Edytor wykresów**. Tu zmieniasz typ wizualizacji i dane, które karta pokazuje. Domyślnie są to Aktywni użytkownicy.

<figure>
<a href="/blog/img/dashboard-ga4/05-karta-podsumowania.webp" target="_blank" rel="noopener"><img src="/blog/img/dashboard-ga4/05-karta-podsumowania.webp" alt="Karta Podsumowanie statystyk z liczbą aktywnych użytkowników oraz Edytor wykresów po prawej stronie" width="1172" height="704" loading="lazy" decoding="async"></a>
<figcaption>Karta z jedną liczbą i jej ustawienia w Edytorze wykresów.</figcaption>
</figure>

## Krok 5. Dodaj tabelę i zmień wymiar

Kliknij jeszcze raz **Dodaj wykres** i wybierz **Tabela**. GA4 wstawia tabelę z domyślnym wymiarem, zwykle ścieżką strony. Żeby zamiast tego zobaczyć, skąd przychodzą ludzie:

1. Zaznacz tabelę.
2. W Edytorze wykresów kliknij wymiar w sekcji **Wymiary**.
3. W wyszukiwarce wpisz „źródło/medium”.
4. Wybierz **Sesja – źródło/medium**.

<figure>
<a href="/blog/img/dashboard-ga4/06-wybor-wymiaru.webp" target="_blank" rel="noopener"><img src="/blog/img/dashboard-ga4/06-wybor-wymiaru.webp" alt="Wyszukiwarka wymiarów w panelu GA4 z wpisaną frazą źródło/medium; zaznaczony wymiar Sesja – źródło/medium" width="1172" height="704" loading="lazy" decoding="async"></a>
<figcaption>Wymiar zmieniasz w Edytorze wykresów, wyszukując go po nazwie.</figcaption>
</figure>

Tabela od razu się przelicza. Tak samo dodajesz drugi wymiar (**Dodaj wymiar**) albo kolejne dane, np. sesje czy kluczowe zdarzenia (**Dodaj dane**). Wymiary i dane można też przeciągać myszką z listy **Dane** prosto na wykres.

<figure>
<a href="/blog/img/dashboard-ga4/07-tabela.webp" target="_blank" rel="noopener"><img src="/blog/img/dashboard-ga4/07-tabela.webp" alt="Tabela w panelu GA4 pokazująca aktywnych użytkowników według wymiaru Sesja – źródło/medium" width="1172" height="704" loading="lazy" decoding="async"></a>
<figcaption>Tabela ze źródłami ruchu po zmianie wymiaru.</figcaption>
</figure>

## Krok 6. Dodaj wykres liniowy

Trzeci wykres: **Dodaj wykres** → **Liniowy**. GA4 dorzuca do niego wymiar, który przy wykresie w czasie zwykle tylko przeszkadza. Kliknij krzyżyk przy wymiarze w Edytorze wykresów, a zostanie jedna linia: aktywni użytkownicy dzień po dniu. W polu **Szczegółowość daty** zmienisz dni na tygodnie albo miesiące.

<figure>
<a href="/blog/img/dashboard-ga4/08-wykres-liniowy.webp" target="_blank" rel="noopener"><img src="/blog/img/dashboard-ga4/08-wykres-liniowy.webp" alt="Wykres liniowy Aktywni użytkownicy w czasie dodany do panelu GA4" width="1172" height="704" loading="lazy" decoding="async"></a>
<figcaption>Wykres liniowy bez dodatkowego wymiaru: jedna linia w czasie.</figcaption>
</figure>

Karty możesz przesuwać po siatce i zmieniać ich rozmiar, ciągnąc za rogi. Ułóż je tak, żeby najważniejsza liczba była u góry po lewej, bo tam patrzy się najpierw.

## Krok 7. Zapisz i opublikuj

Kliknij **Zapisz** w prawym górnym rogu. W okienku:

1. Wpisz nazwę panelu, np. „Najważniejsze KPI”.
2. Opcjonalnie dodaj opis, żeby inni wiedzieli, do czego służy.
3. Zaznacz **Opublikuj w kolekcji** i wybierz kolekcję. Wtedy panel pojawi się w lewym menu Raportów i nie trzeba go szukać w Bibliotece.
4. Kliknij **Zapisz**.

<figure>
<a href="/blog/img/dashboard-ga4/09-zapisz-opublikuj.webp" target="_blank" rel="noopener"><img src="/blog/img/dashboard-ga4/09-zapisz-opublikuj.webp" alt="Okno Zapisz jako nowy panel w GA4: nazwa panelu, opis i zaznaczona opcja Opublikuj w kolekcji" width="1172" height="704" loading="lazy" decoding="async"></a>
<figcaption>Nazwa panelu i publikacja w lewym menu Raportów.</figcaption>
</figure>

Gotowy panel otwierasz z lewego menu Raportów. Żeby go zmienić, wejdź w panel i kliknij ikonę ołówka.

## O czym warto wiedzieć

- **Limit kart**: w zwykłej usłudze GA4 panel mieści do 15 wykresów, w GA4 360 do 30. To wystarczy na codzienny podgląd, ale nie na „wszystko w jednym miejscu”.
- **Opublikowany panel widzi każdy**, kto ma dostęp do usługi GA4. Nie da się go udostępnić tylko wybranym osobom.
- **Czego na razie nie ma**: segmentów, porównań na poziomie pojedynczej karty i dostępu przez API. Jeśli potrzebujesz segmentów, dalej zostają Eksploracje albo Looker Studio.
- **Kto może oglądać**: osoby bez uprawnień do edycji też widzą opublikowane panele. Wchodzą w Raporty i wybierają panel z lewego menu.

## Od czego zacząć

Jeśli nie wiesz, co dać do pierwszego panelu, zacznij od czterech kart:

1. Podsumowanie statystyk: aktywni użytkownicy.
2. Podsumowanie statystyk: kluczowe zdarzenia, np. wysłane formularze.
3. Tabela: sesje według źródła/medium.
4. Wykres liniowy: aktywni użytkownicy w czasie.

To zajmuje 10 minut, a odpowiada na trzy pytania, które padają najczęściej: ilu ludzi przyszło, skąd przyszli i czy coś zrobili.

Pełny opis funkcji jest w [Centrum pomocy Google Analytics](https://support.google.com/analytics/answer/17217303).
