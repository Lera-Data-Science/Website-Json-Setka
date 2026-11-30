---
title: "GTM w końcu jest tagiem Google. Co zmienia zoptymalizowany kontener"
seoTitle: "Zoptymalizowany kontener GTM jako tag Google: co się zmienia"
description: "Kontener GTM staje się tagiem Google. Kreator optymalizacji, miejsca docelowe, zakładka Settings, wstrzymywanie hitów do zgody i co sprawdzić przed migracją."
date: 2026-10-15
tags:
  - GTM
  - Tag Google
  - GA4
  - Consent Mode
ogImage: /blog/img/gtm-zoptymalizowany-kontener-tag-google-og.png
ogImageAlt: "GTM w końcu jest tagiem Google. Co zmienia zoptymalizowany kontener"
---

No dobra, stało się. Po latach, w których [Google Tag Manager](https://tagmanager.google.com) i [tag Google](https://support.google.com/tagmanager/answer/12131703) żyły obok siebie jak dwóch współlokatorów, którzy się nie lubią, Google je połączył. Kontener GTM po aktualizacji sam jest tagiem Google. Brzmi jak zmiana nazewnictwa, a w praktyce zmienia to, ile skryptów Google ładuje Twoja strona i gdzie trzymasz ustawienia, które decydują o tym, jakie dane trafiają do GA4 i Google Ads.

Zapowiedź pojawiła się w maju przy Google Marketing Live. [Ogłoszenie w Centrum pomocy Tag Managera](https://support.google.com/tagmanager/answer/17079602) mówi wprost, że przejście jest dobrowolne, ale zalecane. Baner z zaproszeniem do optymalizacji widać już w interfejsie GTM. Poniżej opisuję, co się zmienia, gdzie łatwo się potknąć i co sprawdzić przed kliknięciem w ten baner.

## Co było nie tak do tej pory

Każdy tag Google to w środku mały kontener GTM. Mimo to GTM nie miał funkcji tagu Google, a tag Google nie miał funkcji GTM. Skutek widział każdy, kto zajrzał w zakładkę Network: tag Google z identyfikatorem G-... ładował osobny plik gtag.js. Drugi strumień danych [GA4](https://analytics.google.com), drugi gtag.js. Do tego konwersje [Google Ads](https://ads.google.com) z AW-..., Floodlight z DC-... i przeglądarka pobiera kilka bibliotek, które robią mniej więcej to samo.

Ustawienia też były rozrzucone. Zbieranie danych przekazywanych przez użytkowników, domyślne zgody, automatyczne wykrywanie zdarzeń: każdy tag Google miał je osobno, edytowane w GA4 albo w Google Ads, bez historii zmian w GTM. Przy audytach regularnie trafiam na kontenery, w których nikt nie potrafi powiedzieć, który tag ma jakie ustawienia i kto je ostatnio zmieniał.

## Co się zmienia

Zoptymalizowany kontener GTM staje się tagiem Google. Usługi Google, czyli strumienie danych GA4, konwersje Google Ads i tagi Floodlight z [Campaign Manager 360](https://support.google.com/campaignmanager), podpinasz do niego jako miejsca docelowe (destinations). Wszystkie korzystają z jednego zestawu ustawień zapisanego w kontenerze i nie ładują już osobnego gtag.js. Instrukcje dla każdego miejsca docelowego są w samym pliku kontenera.

Miejsce docelowe może ustawienia kontenera zaostrzyć, ale nie może ich poluzować. Jeśli kontener ma wyłączone [dane przekazywane przez użytkowników](https://support.google.com/analytics/answer/14171268), tag Google Ads nie włączy ich u siebie. W drugą stronę to działa: kontener je dopuszcza, a Ty wyłączasz je w jednym konkretnym tagu. Przy [konwersjach rozszerzonych](https://support.google.com/google-ads/answer/9888656) to wygodne, bo decyzja o wysyłaniu e-maili i telefonów do Google zapada w jednym miejscu, a nie w trzech panelach.

## Kreator optymalizacji krok po kroku

Starsze kontenery mają u góry baner, który uruchamia kreator. Google opisuje go w [instrukcji przejścia na nowe tagowanie](https://support.google.com/tagmanager/answer/16659369).

1. Kreator pokazuje tagi Google z kontenera, do których masz dostęp. Odznaczasz te, których nie chcesz podpinać jako miejsc docelowych. Zostaną starymi tagami Google i nie dostaną nic z nowego modelu. Tag, do którego nie masz dostępu, na przykład Floodlight zarządzany przez agencję klienta, zostaje bez zmian.
2. Przy każdym tagu decydujesz, czy osoby z dostępem do tego tagu Google dostaną uprawnienie do odczytu (Read) w kontenerze. Ja bym je dała. Ktoś, kto widzi ustawienia tagu w GA4, a nie widzi GTM, nie zrozumie, dlaczego jego ustawienia nie działają. Zanim to klikniesz, sprawdź, kto ma dostęp do tych tagów. Ten audyt zajmuje kilka minut, a wpuszczenie byłej agencji do kontenera klienta to wstyd na długo.
3. Wybierasz ustawienia dla kontenera. Jeśli tagi mają identyczne ustawienia, nic nie wybierasz. Jeśli się różnią, wskazujesz jeden tag jako wzór albo konfigurujesz wszystko od zera. Przed tym krokiem kliknij View settings przy każdym tagu i porównaj, co tam siedzi.
4. Show details pokazuje wszystkie zmiany: nowe zasoby typu Setting, tagi Google oznaczone jako Modified (zamienią się w tagi miejsc docelowych), zmiany uprawnień i schemat przed optymalizacją i po niej. Na schemacie od razu widać, który tag zostanie osobnym tagiem Google, a który wejdzie do kontenera.
5. Add to workspace dodaje zmiany do obszaru roboczego. Nic nie publikuje się samo. Testujesz w [trybie podglądu](https://support.google.com/tagmanager/answer/6107056) i dopiero potem publikujesz. Jeśli coś się wysypie, przywracasz poprzednią wersję kontenera.

## Nowe typy tagów

Zamiast tagu Google są trzy tagi miejsc docelowych: Google Analytics, Google Ads i Google Floodlight. Tag Google trafił do sekcji Legacy. Tak samo [tag łączący konwersje](https://support.google.com/tagmanager/answer/7549390), bo jego zadanie przejmują tagi miejsc docelowych. Google zresztą od dawna pisze w pomocy, że jeśli kontener ładuje tag Google na każdej stronie, tag łączący konwersje nie jest potrzebny.

Pola konfiguracji dalej możesz nadpisać w konkretnym tagu: wyłączyć automatyczny page_view albo skierować dane do [kontenera serwerowego](https://developers.google.com/tag-platform/tag-manager/server-side). Nowe tagi uwzględniają [tryb uzyskiwania zgody](https://support.google.com/analytics/answer/9976101), jak wszystkie tagi Google.

Dla porządku: w GTM mieliśmy najpierw same tagi zdarzeń, potem tag konfiguracji GA4, potem tag Google, a teraz tag miejsca docelowego. Ciekawe, ile wytrzyma ta nazwa.

Dlaczego Google nie podmienia starych tagów automatycznie? Bo nowy tag od razu przejmuje ustawienia kontenera, a to może zmienić, jakie dane wysyłasz i czy masz na to zgodę. Przy ręcznej migracji sprawdź, czy ustawienia konkretnego tagu nie różnią się od ustawień kontenera.

## Ustawienia w kontenerze

W nawigacji GTM pojawiła się zakładka Settings. Tu są ustawienia wspólne dla wszystkich miejsc docelowych. Przycisk Add destination pokazuje miejsca docelowe, w których masz uprawnienia administratora, i pozwala je podpiąć do kontenera.

Każde ustawienie jest zasobem GTM, więc ma historię wersji. Zmiana trafia do obszaru roboczego, sprawdzasz ją w podglądzie i działa dopiero po publikacji kontenera. Do tej pory zmiana w ustawieniach tagu Google w panelu GA4 działała od razu i nie zostawiała śladu w GTM. Tę różnicę docenisz przy pierwszym "kto to przestawił?".

Stare tagi Google też są na liście, ale jako niezoptymalizowane i bez powiązania z kontem. Jeśli miejsce docelowe nie jest dodane jako External account link, jego użytkownicy nie widzą kontenera.

Czego brakuje: GTM nie sygnalizuje konfliktu ustawień. Jeśli miejsce docelowe ma u siebie wyłączone dane przekazywane przez użytkowników, a kontener je dopuszcza, nikt się o tym nie dowie. Administrator GTM nie widzi ustawień samego tagu Google, więc przy rozjechanych konfiguracjach działasz po omacku. Simo Ahava proponuje prostą flagę "ustawienia się różnią" bez szczegółów, i to by w zupełności wystarczyło.

## Manage data transmission settings

To ustawienie interesuje mnie najbardziej. Działa jak podstawowy tryb zgody nałożony na zaawansowany. GTM wstrzymuje żądania tagów Google, dopóki użytkownik nie wyrazi zgody, a gdy zgoda przyjdzie, sam wysyła wstrzymane hity.

Kto konfigurował [podstawowy tryb zgody](https://www.simoahava.com/analytics/basic-consent-mode-the-guide) ręcznie, wie, że kolejkowanie zdarzeń i ich ponowne wysyłanie po zgodzie to najbardziej upierdliwa część całej zabawy. Tu robi to za Ciebie GTM. Dla tagów reklamowych masz dodatkowy wybór: wysyłać okrojone dane bez plików cookie, czyli klasyczny zaawansowany tryb zgody, albo blokować żądania całkowicie do czasu zgody na ad_storage.

Ograniczenie jest poważne: działa to tylko z tagami Google. Meta Pixel, Clarity i reszta dalej potrzebują własnych warunków, na przykład reguły Consent Update opartej na sygnale z CMP, takiego jak [Cookiebot](https://www.cookiebot.com).

## Uprawnienia

Domyślnie osoby z dostępem do tagu Google dostają uprawnienie do odczytu kontenera, gdy ten tag zostaje jego miejscem docelowym. Zmienisz to w Admin, Container Settings, External account links. W drugą stronę to nie działa: administrator GTM nie dostaje dostępu do podpiętych tagów Google. Resztę zasad opisuje pomoc o [uprawnieniach użytkowników w GTM](https://support.google.com/tagmanager/answer/6107011).

Odczyt całego kontenera to dużo jak na osobę, która potrzebuje zobaczyć tylko ustawienia tagu. Na razie innej opcji nie ma, więc tym bardziej zrób porządek z dostępami przed optymalizacją.

## Przegląd i tryb podglądu

Panel Overview pokazuje teraz schemat: kontener, podpięte miejsca docelowe i stare tagi Google jako dodatkowy przystanek po drodze. Liczba przy miejscu docelowym mówi, ile tagów się do niego odwołuje. Po kliknięciu otwiera się Destination details z listą tych tagów. Przy audycie odziedziczonego kontenera to oszczędza sporo klikania.

W podglądzie w [Tag Assistant](https://tagassistant.google.com) są trzy rzeczy warte uwagi. Ikona wstrzymanego hitu pokazuje, że Manage data transmission settings działa i hit czeka na zgodę. Zakładka Hits sent jest teraz w podglądzie GTM, bo kontener sam jest tagiem Google. Przy zdarzeniu, na którym odpalił tag miejsca docelowego, widzisz też aktywne ustawienia z zakładki Settings. Komunikat o opóźnionych hitach oznacza tylko tyle, że GTM przetworzył zdarzenie, zanim załadowało się miejsce docelowe.

## Optymalizować czy nie

Optymalizować, ale jak migrację, a nie jak kliknięcie w baner przy porannej kawie. Przed startem:

- sprawdź, kto ma dostęp do każdego tagu Google w kontenerze
- porównaj ustawienia tagów: dane przekazywane przez użytkowników, domyślne zgody, [pomiar zaawansowany](https://support.google.com/analytics/answer/9216061)
- wyeksportuj kontener jako kopię zapasową
- przy kilku miejscach docelowych podpinaj je po jednym
- po każdej zmianie sprawdź podgląd GTM i [DebugView w GA4](https://support.google.com/analytics/answer/7201382), dopiero potem publikuj

Największy zysk widać w wydajności strony. Zamiast kilku plików gtag.js ładuje się jeden kontener, a miejsca docelowe są w nim zwykłymi danymi. Druga zmiana jest mniej widoczna: GTM i tag Google rozwijają się teraz jako jeden produkt. Przez ostatnie lata nowe funkcje dostawał głównie tag Google, a GTM czekał w kolejce. Jeśli to się odwróci, ta aktualizacja będzie warta więcej niż kilkadziesiąt kilobajtów mniej na stronie.
