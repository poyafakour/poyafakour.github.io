/*
 * Language switcher (EN / PL / NL / DE / FA).
 * English lives in index.html; this file holds the Polish, Dutch, German, and Persian translations.
 * Any element with data-i18n="key" is translated; missing keys fall back to English.
 * Academic citations and journal names in the publication lists remain in English.
 * Language choice is stored in localStorage and can also be set via ?lang=pl, ?lang=nl, ?lang=de, or ?lang=fa.
 */
(function () {
    'use strict';

    var T = {
        pl: {
            'meta.title': 'Poya Fakour | Doktorant w dziedzinie meteorologii i klimatologii',
            'ui.close': 'Zamknij',
            'ui.copyPrefix': 'Skopiowano adres e-mail: ',
            'art.readMore': 'Rozwiń notatkę badawczą +',
            'art.showLess': 'Zwiń −',
            'art.readPaper': 'Czytaj artykuł →',

            'nav.brand': 'POYA FAKOUR',
            'nav.about': 'O mnie',
            'nav.award': 'Nagroda',
            'nav.articles': 'Najnowsze artykuły',
            'nav.experience': 'Wykształcenie i doświadczenie',
            'nav.publications': 'Publikacje',
            'nav.conferences': 'Konferencje',
            'nav.skills': 'Umiejętności',

            'nav.m.about': 'O mnie i zainteresowania',
            'nav.m.award': 'Nagroda EMS (YSCA 2026)',
            'nav.m.articles': 'Najnowsze artykuły pierwszego autora',
            'nav.m.experience': 'Wykształcenie i doświadczenie',
            'nav.m.publications': 'Pełna lista publikacji i recenzje',
            'nav.m.conferences': 'Wystąpienia konferencyjne',
            'nav.m.skills': 'Umiejętności i szkolenia',

            'cover.badge': 'Dynamika atmosfery • Ekstremalne opady • Ryzyko klimatyczne',
            'hero.name': 'Poya Fakour',
            'hero.subtitle': 'Doktorant w dziedzinie nauk o Ziemi i środowisku | Meteorologia i klimatologia',
            'hero.affiliation': 'Uniwersytet Jagielloński, Kraków, Polska',
            'hero.memberships': 'Członek Królewskiego Towarzystwa Meteorologicznego (RMS) oraz Europejskiej Unii Nauk o Ziemi (EGU)',
            'hero.copyEmail': 'Kopiuj e-mail',

            'about.title': 'Podsumowanie profilu i zainteresowania badawcze',
            'about.summary': 'Doktorant w dziedzinie meteorologii i klimatologii na Uniwersytecie Jagiellońskim, oczekujący na obronę rozprawy doktorskiej i <strong class="font-semibold text-ink">poszukujący stanowiska podoktorskiego (postdoc) w zakresie nauk o atmosferze</strong>. Moje badania koncentrują się na analizie <strong class="font-semibold text-ink">zbiorów reanaliz (ERA5, E-Obs) oraz wielomodelowych projekcji klimatycznych (CMIP5/6, CORDEX, NEX-GDDP)</strong> w celu badania zagrożeń związanych z ekstremalnymi opadami, obszarów szczególnie podatnych oraz wielkoskalowej dynamiki atmosfery. Jestem członkiem Królewskiego Towarzystwa Meteorologicznego (<strong class="font-semibold text-ink">RMS</strong>) oraz Europejskiej Unii Nauk o Ziemi (<strong class="font-semibold text-ink">EGU</strong>), a także laureatem nagrody <strong class="font-semibold text-ink">Young Scientist Conference Award (YSCA 2026)</strong> przyznawanej przez Europejskie Towarzystwo Meteorologiczne (<strong class="font-semibold text-ink">EMS</strong>). Angażuję się w rozwój otwartej nauki o ryzyku klimatycznym i chętnie wniosę wkład we wspólne akademickie projekty badawcze z zakresu meteorologii i dynamiki klimatu.',
            'about.interestsTitle': 'Główne zainteresowania badawcze',
            'interest.1': 'Nauki o atmosferze',
            'interest.2': 'Ekstremalne zjawiska pogodowe i opady ekstremalne',
            'interest.3': 'Metody korekcji obciążenia (bias correction) i ekstrema',
            'interest.4': 'Analiza synoptyczna',
            'interest.5': 'Wpływ zmian klimatu',
            'interest.6': 'Analiza skutków społeczno-ekonomicznych',
            'interest.7': 'Uczenie maszynowe i prognozowanie oparte na AI',
            'interest.8': 'Teledetekcja',

            'award.title': 'Wyróżnienia i nagrody',
            'award.location': 'Wrzesień 2026 • Utrecht, Holandia',
            'award.placeholderTitle': 'Ceremonia Dorocznego Zjazdu EMS 2026',
            'award.org': 'Europejskie Towarzystwo Meteorologiczne (EMS)',
            'award.heading': 'Nagroda EMS Young Scientist Conference Award (YSCA)',
            'award.quote': '„Z ogromną radością uczestniczyłem w Dorocznym Zjeździe Europejskiego Towarzystwa Meteorologicznego (<strong class="text-navyaccent font-semibold">#EMS2026</strong>) w Utrechcie w Holandii. Tegoroczna konferencja EMS była dla mnie szczególnie wyjątkowa, ponieważ zostałem uhonorowany nagrodą EMS Young Scientist Conference Award (<strong class="text-navyaccent font-semibold">#YSCA</strong>), wręczoną mi przez <strong class="font-semibold text-ink">dr. Jörga Steinwagnera</strong>, wiceprezesa EMS. Wyróżnienie moich badań tą nagrodą było dla mnie wielkim zaszczytem i niezwykle motywującym doświadczeniem. Dziękuję za to <span class="text-tealaccent font-semibold">#wyróżnienie</span>.”',

            'articles.title': 'Najnowsze publikacje pierwszego autora',
            'articles.subtitle': 'Wybrane recenzowane badania nad ryzykiem opadów ekstremalnych i zmianami klimatu',
            'articles.viewAll': 'Zobacz pełną bibliografię →',

            'art1.posted': 'Opublikowano 1 rok i 8 miesięcy temu',
            'art1.date': '01 kwi 2025',
            'art1.title': 'Ocena ryzyka ekstremalnych opadów w północno-zachodnim Iranie w świetle zmieniającego się klimatu',
            'art1.p1': 'Z przyjemnością dzielę się wiadomością, że mój artykuł <em>„Risk Assessment of Extreme Precipitation in Northwest Iran in the Light of Changing Climate”</em> ukazał się w czasopiśmie <strong>International Journal of Climatology (Royal Meteorological Society (RMetS))</strong>.',
            'art1.p2': 'W badaniu tym oceniamy podatność północno-zachodniego Iranu na ekstremalne zdarzenia opadowe w zmieniających się warunkach klimatycznych, wykorzystując wieloletnie dane oraz analizę przestrzenną. Wyniki mogą wspierać planowanie adaptacji do zmian klimatu i zarządzanie ryzykiem w regionach półsuchych.',
            'art1.more': 'Serdecznie dziękuję wszystkim, którzy wspierali mnie na tej drodze! Jestem głęboko wdzięczny <strong>prof. Zbigniewowi Ustrnulowi</strong> oraz <strong>prof. Agnieszce Wypych</strong> za nieustanne wsparcie merytoryczne i opiekę naukową podczas realizacji tych badań.',

            'art2.posted': 'Opublikowano 11 miesięcy temu',
            'art2.date': '04 sty 2026',
            'art2.title': 'Od przeszłości ku przyszłości: ocena ryzyka i identyfikacja obszarów podatnych na ekstremalne opady w warunkach zmieniającego się klimatu na Bliskim Wschodzie',
            'art2.lead': 'Czy Bliski Wschód jest przygotowany na ekstremalne zjawiska opadowe?',
            'art2.p1': 'Nasze badanie przedstawia regionalną ocenę podatności na ekstremalne opady w okresie <strong>160 lat (1941–2100)</strong>. W scenariuszu SSP5-8.5 niemal <strong>80%</strong> obszaru Bliskiego Wschodu znajdzie się do 2100 roku w kategoriach zagrożonych (<strong>35%</strong> w kategorii „wysokiego ryzyka”), z nowymi strefami pojawiającymi się w południowej Arabii Saudyjskiej, ZEA i Omanie.',
            'art2.more1': 'W ostatnich latach byliśmy świadkami niszczycielskich powodzi w Iranie, ZEA, Arabii Saudyjskiej, Turcji i krajach sąsiednich — wydarzeń podważających tradycyjny obraz Bliskiego Wschodu jako regionu wyłącznie suchego. Północno-zachodni i zachodni Iran oraz znaczna część Turcji konsekwentnie jawią się jako strefy wysokiego ryzyka zarówno w danych historycznych, jak i projekcjach, podczas gdy południowa Arabia Saudyjska, ZEA i Oman przechodzą z kategorii „brak ryzyka” do „wysokiego ryzyka”, co pomaga wyjaśnić niedawne ekstrema, takie jak powodzie z kwietnia 2024 roku.',
            'art2.more2': 'Dziękuję za współpracę <strong>prof. Zbigniewowi Ustrnulowi</strong> oraz <strong>prof. Aliemu Rezie Massahowi Bavaniemu</strong> przy tym projekcie, a także Uniwersytetowi Jagiellońskiemu za wsparcie badań.',

            'art3.posted': 'Opublikowano 2 tygodnie temu',
            'art3.date': '17 lis 2026',
            'art3.title': 'Ocena ryzyka napędzanego zmianami klimatu: identyfikacja obszarów podatnych i przyszłych przesunięć ekstremalnych opadów w Europie Północno-Środkowej',
            'art3.lead': 'Gdzie w Europie ekstremalne opady staną się większym zagrożeniem w nadchodzących dekadach?',
            'art3.p1': 'Nasze wyniki wskazują, że geografia ryzyka ekstremalnych opadów w Europie Północno-Środkowej może wyglądać zupełnie inaczej pod koniec stulecia. Podczas gdy historyczne obszary wysokiego ryzyka koncentrowały się głównie wzdłuż atlantyckiego wybrzeża Norwegii, projekcje w scenariuszu wysokich emisji wskazują na wyraźną ekspansję na niemal całą Skandynawię oraz dużą część Europy Środkowej.',
            'art3.more': 'Wyzwaniem jest nie tylko zrozumienie, jak mogą nasilać się ekstremalne opady, ale także gdzie te zmiany najprawdopodobniej wystąpią. Dziękuję za współpracę <strong>prof. Zbigniewowi Ustrnulowi</strong> oraz <strong>prof. Gabriele Messoriemu</strong> przy tych badaniach.',

            'pillar1.title': 'Metody i dane',
            'pillar1.desc': 'ERA5, E-Obs, CMIP5/6, CORDEX, NEX-GDDP, wskaźniki ETCCDI, korekcja obciążenia (bias correction), analiza synoptyczna, Python, R, GIS.',
            'pillar2.title': 'Dydaktyka (+215 godz.)',
            'pillar2.desc': 'Meteorologia i klimatologia, Klimaty Ziemi, Zmiany klimatu, Zmiany klimatu w ujęciu historycznym i przyszłym, Strategie adaptacji do zmian klimatu.',
            'pillar3.title': 'Konferencje i szkoły',
            'pillar3.desc': 'EMS (2024–2026), EGU (2025–2026), ICEM (2025), GEOTRENDS (2025); szkoły letnie i zimowe CLIMES, CNR-ISAC, Una Europa oraz AI.',

            'edu.title': 'Wykształcenie',
            'edu.phd.inst': 'Uniwersytet Jagielloński',
            'edu.phd.date': 'Paź 2022 – Wrz 2026',
            'edu.phd.deg': 'Doktorant w dziedzinie nauk o Ziemi i środowisku • Kraków, Polska',
            'edu.phd.b1': '<strong>Główny obszar badań:</strong> Ocena obszarów podatnych na występowanie ekstremalnych opadów oraz identyfikacja sytuacji synoptycznych związanych ze zdarzeniami opadów ekstremalnych.',
            'edu.phd.b2': '<strong>Działalność dydaktyczna:</strong> Prowadzenie ponad 215 godzin wykładów i ćwiczeń laboratoryjnych w ramach pięciu przedmiotów (<em>Meteorologia i klimatologia</em>, <em>Klimaty Ziemi</em>, <em>Zmiany klimatu</em>, <em>Zmiany klimatu w ujęciu historycznym i przyszłym</em> oraz <em>Strategie adaptacji do zmian klimatu</em>).',

            'edu.msc.inst': 'Uniwersytet Teherański',
            'edu.msc.date': 'Wrz 2016 – Lut 2019',
            'edu.msc.deg': 'Magister inżynier gospodarki wodnej (1. lokata w Iranie) • Teheran, Iran',
            'edu.msc.b1': '<strong>Tematyka badawcza:</strong> Detekcja wpływu zmian klimatu na powodzie w okresie historycznym i w przyszłości.',
            'edu.msc.b2': '<strong>Wybrane przedmioty:</strong> Meteorologia i klimatologia, mechanika płynów, zaawansowana matematyka inżynierska, termodynamika, hydrometeorologia oraz równania różniczkowe.',

            'edu.bsc.inst': 'Uniwersytet Mohaghegh Ardabili',
            'edu.bsc.date': 'Wrz 2012 – Mar 2016',
            'edu.bsc.deg': 'Inżynier inżynierii wodnej (Katedra Meteorologii i Klimatologii) • Iran',
            'edu.bsc.p1': '<strong>Wybrane przedmioty:</strong> Meteorologia i klimatologia, meteorologia, mechanika płynów, zaawansowana matematyka inżynierska oraz termodynamika.',

            'exp.title': 'Doświadczenie zawodowe',
            'exp.uu.inst': 'Uniwersytet w Uppsali',
            'exp.uu.date': 'Lis 2025 – Gru 2025',
            'exp.uu.role': 'Stażysta naukowy (Nauki o atmosferze / Analiza danych) • Uppsala, Szwecja',
            'exp.uu.sup': 'Pod opieką naukową <strong>prof. Gabriele Messoriego</strong>',
            'exp.uu.b1': 'Zaawansowana analiza danych klimatycznych dotyczących ekstremalnych opadów i dynamiki atmosfery.',
            'exp.uu.b2': 'Badanie i wyjaśnianie rozbieżności pomiędzy zbiorami danych o opadach ekstremalnych.',
            'exp.uu.b3': 'Współpraca z zespołem ekspertów nad dynamiką atmosfery i fizycznymi mechanizmami ekstremalnych zjawisk pogodowych.',

            'exp.moe.inst': 'Irańskie Przedsiębiorstwo Gospodarki Zasobami Wodnymi',
            'exp.moe.date': 'Mar 2019 – Mar 2021',
            'exp.moe.role': 'Specjalista ds. zasobów wodnych (pełny etat) • Ministerstwo Energii, Regionalny Urząd Administracji, Iran',
            'exp.moe.p1': 'Stosowane oceny hydrometeorologiczne, regionalne planowanie zasobów wodnych oraz ocena ryzyka klimatycznego w strukturach regionalnych Ministerstwa Energii.',

            'schools.title': 'Szkoły letnie i zimowe',
            'schools.1': '<strong>Szkoła Letnia CLIMES</strong>, Swedish Centre for Impacts of Climate Extremes, Uppsala, Szwecja',
            'schools.2': '<strong>10. Szkoła Letnia CNR-ISAC</strong> poświęcona gwałtownym zjawiskom pogodowym w zmieniającym się klimacie, CNR-ISAC, Włochy',
            'schools.3': '<strong>Szkoła Letnia Una Europa:</strong> AI and Creativity, Uniwersytet Paris 1 Panthéon-Sorbonne, Francja',
            'schools.4': '<strong>Szkoła Zimowa AI i Innowacji</strong>, Uniwersytet Warszawski, Polska',

            'conf.title': 'Wystąpienia konferencyjne i materiały pokonferencyjne',
            'conf.oral': 'Referat',
            'conf.poster': 'Poster',
            'conf.lodzLink': 'Strona konferencji (Uniwersytet Łódzki)',
            'conf.geotrendsLink': 'Portal konferencji GEOTRENDS',
            'conf.icemLink': 'Strona konferencji ICEM 2025',
            'conf.ujLink': 'Portal organizatora (Uniwersytet Jagielloński)',

            'pubs.title': 'Pełna lista publikacji',
            'pubs.leadHeading': 'Recenzowane artykuły naukowe (pierwszy autor i współautor)',
            'pubs.coHeading': 'Współautorskie manuskrypty złożone do druku',
            'pubs.reviewHeading': 'Działalność recenzencka (+20 recenzji)',
            'pubs.reviewDesc': 'Aktywny recenzent oryginalnych prac badawczych dla międzynarodowych czasopism naukowych:',

            'skills.title': 'Kompetencje techniczne i badawcze',
            'skill.1.title': 'Analiza klimatu i ekstremalnych zjawisk pogodowych',
            'skill.1.desc': 'Analiza opadów ekstremalnych i ekstremów klimatycznych, identyfikacja zdarzeń ekstremalnych, ocena zmienności czasowej i przestrzennej oraz analiza zmian historycznych i prognozowanych.',
            'skill.2.title': 'Ocena zagrożeń i skutków zmian klimatu',
            'skill.2.desc': 'Ocena zagrożeń klimatycznych, przestrzenna identyfikacja obszarów podatnych na ekstremalne zjawiska pogodowe oraz analiza skutków i potencjalnych konsekwencji zmian klimatu.',
            'skill.3.title': 'Zarządzanie danymi klimatycznymi',
            'skill.3.desc': 'Przetwarzanie, kontrola jakości i analiza obserwacji stacyjnych, zbiorów siatkowych (E-Obs, ERA5) oraz projekcji z globalnych i regionalnych modeli klimatu (CMIP5/6, CORDEX, NEX-GDDP).',
            'skill.4.title': 'Analiza statystyczna',
            'skill.4.desc': 'Modelowanie statystyczne, detekcja trendów, ekstremalne wskaźniki klimatyczne (ETCCDI), analiza szeregów czasowych oraz ocena zmienności i zmian klimatu.',
            'skill.5.title': 'Programowanie i data science',
            'skill.5.desc': 'Programowanie naukowe, zautomatyzowane przetwarzanie danych, analiza statystyczna oraz tworzenie powtarzalnych przepływów pracy w środowiskach <strong>Python</strong> i <strong>R</strong>.',
            'skill.6.title': 'Analiza przestrzenna i wizualizacja',
            'skill.6.desc': 'Geoprzestrzenna analiza klimatyczna (GIS), przestrzenna ocena zagrożeń klimatycznych oraz opracowywanie i interpretacja map klimatycznych, zbiorów przestrzennych i wizualizacji naukowych.',
            'skill.7.title': 'Ewaluacja modeli klimatu i projekcje',
            'skill.7.desc': 'Analiza i porównywanie wiązek wielomodelowych, ocena wyników modeli klimatycznych, korekcja obciążenia (bias correction) oraz ocena przyszłych scenariuszy klimatycznych.',
            'skill.8.title': 'Komunikacja naukowa i współpraca',
            'skill.8.desc': 'Pisanie publikacji naukowych, artykuły recenzowane, wystąpienia na konferencjach międzynarodowych, współpraca interdyscyplinarna oraz dydaktyka akademicka.',

            'footer.name': 'Poya Fakour',
            'footer.affiliation': 'Doktorant w dziedzinie nauk o Ziemi i środowisku • Uniwersytet Jagielloński, Kraków, Polska'
        },

        nl: {
            'meta.title': 'Poya Fakour | Promovendus in de Meteorologie & Klimatologie',
            'ui.close': 'Sluiten',
            'ui.copyPrefix': 'E-mailadres gekopieerd: ',
            'art.readMore': 'Lees volledige onderzoeksnotitie +',
            'art.showLess': 'Minder weergeven −',
            'art.readPaper': 'Lees volledig artikel →',

            'nav.brand': 'POYA FAKOUR',
            'nav.about': 'Over mij',
            'nav.award': 'Onderscheiding',
            'nav.articles': 'Recente artikelen',
            'nav.experience': 'Opleiding & Ervaring',
            'nav.publications': 'Publicaties',
            'nav.conferences': 'Conferenties',
            'nav.skills': 'Vaardigheden',

            'nav.m.about': 'Over mij & Interesses',
            'nav.m.award': 'EMS-onderscheiding (YSCA 2026)',
            'nav.m.articles': 'Recente artikelen als eerste auteur',
            'nav.m.experience': 'Opleiding & Werkervaring',
            'nav.m.publications': 'Volledige publicatielijst & Peer Review',
            'nav.m.conferences': 'Conferentiepresentaties',
            'nav.m.skills': 'Vaardigheden & Opleidingen',

            'cover.badge': 'Atmosferische dynamica • Extreme neerslag • Klimaatrisico',
            'hero.name': 'Poya Fakour',
            'hero.subtitle': 'Promovendus in de Aard- en Milieuwetenschappen | Meteorologie & Klimatologie',
            'hero.affiliation': 'Jagiellonische Universiteit, Krakau, Polen',
            'hero.memberships': 'Lid van de Royal Meteorological Society (RMS) & European Geosciences Union (EGU)',
            'hero.copyEmail': 'Kopieer e-mail',

            'about.title': 'Profielsamenvatting & Onderzoeksinteresses',
            'about.summary': 'Promovendus in de meteorologie en klimatologie aan de Jagiellonische Universiteit, in afwachting van mijn promotie, en <strong class="font-semibold text-ink">op zoek naar een postdocpositie in de atmosferische wetenschappen</strong>. Mijn onderzoek richt zich op de analyse van <strong class="font-semibold text-ink">heranalysedatasets (ERA5, E-Obs) en multimodel-klimaatprojecties (CMIP5/6, CORDEX, NEX-GDDP)</strong> om risico’s van extreme neerslag, kwetsbare geografische regio’s en grootschalige atmosferische dynamica te onderzoeken. Ik ben lid van de Royal Meteorological Society (<strong class="font-semibold text-ink">RMS</strong>) en de European Geosciences Union (<strong class="font-semibold text-ink">EGU</strong>), en ontvanger van de <strong class="font-semibold text-ink">Young Scientist Conference Award (YSCA 2026)</strong> van de European Meteorological Society (<strong class="font-semibold text-ink">EMS</strong>). Ik zet mij in voor open klimaatrisicowetenschap en draag graag bij aan gezamenlijk academisch onderzoek binnen de meteorologie en klimaatdynamica.',
            'about.interestsTitle': 'Kernonderzoeksinteresses',
            'interest.1': 'Atmosferische wetenschappen',
            'interest.2': 'Extreem weer & Extreme neerslag',
            'interest.3': 'Biascorrectiemethoden & Extremen',
            'interest.4': 'Synoptische analyse',
            'interest.5': 'Effecten van klimaatverandering',
            'interest.6': 'Sociaal-economische effectanalyse',
            'interest.7': 'Machine Learning & AI-gebaseerde voorspellingen',
            'interest.8': 'Teledetectie (Remote Sensing)',

            'award.title': 'Onderscheidingen & Erkenning',
            'award.location': 'September 2026 • Utrecht, Nederland',
            'award.placeholderTitle': 'EMS Jaarvergadering 2026 Ceremonie',
            'award.org': 'European Meteorological Society (EMS)',
            'award.heading': 'EMS Young Scientist Conference Award (YSCA)',
            'award.quote': '“Ik ben verheugd dat ik heb deelgenomen aan de jaarvergadering van de European Meteorological Society (<strong class="text-navyaccent font-semibold">#EMS2026</strong>) in Utrecht, Nederland. De EMS van dit jaar was bijzonder speciaal voor mij, omdat ik de eer had de EMS Young Scientist Conference Award (<strong class="text-navyaccent font-semibold">#YSCA</strong>) te ontvangen, uitgereikt door <strong class="font-semibold text-ink">dr. Jörg Steinwagner</strong>, vicevoorzitter van de EMS. Het was een groot voorrecht om mijn onderzoek met deze prijs erkend te zien worden en een zeer bemoedigende ervaring. Dankbaar voor deze <span class="text-tealaccent font-semibold">#erkenning</span>.”',

            'articles.title': 'Recente publicaties als eerste auteur',
            'articles.subtitle': 'Geselecteerde peer-reviewed studies over extreme neerslagrisico’s & klimaatverandering',
            'articles.viewAll': 'Bekijk volledige bibliografie →',

            'art1.posted': 'Geplaatst 1 jaar en 8 maanden geleden',
            'art1.date': '01 apr 2025',
            'art1.title': 'Risicobeoordeling van extreme neerslag in Noordwest-Iran in het licht van klimaatverandering',
            'art1.p1': 'Met genoegen deel ik mee dat mijn artikel <em>“Risk Assessment of Extreme Precipitation in Northwest Iran in the Light of Changing Climate”</em> is gepubliceerd in het <strong>International Journal of Climatology (Royal Meteorological Society (RMetS))</strong>.',
            'art1.p2': 'In deze studie beoordelen we de gevoeligheid van Noordwest-Iran voor extreme neerslaggebeurtenissen onder veranderende klimaatomstandigheden met behulp van langetermijngegevens en ruimtelijke analyse. De bevindingen ondersteunen klimaatadaptatieplanning en risicobeheer in semi-aride regio’s.',
            'art1.more': 'Hartelijk dank aan iedereen die mij tijdens dit traject heeft gesteund! Ik ben <strong>prof. Zbigniew Ustrnul</strong> en <strong>prof. Agnieszka Wypych</strong> zeer erkentelijk voor hun voortdurende begeleiding en steun tijdens dit onderzoek.',

            'art2.posted': 'Geplaatst 11 maanden geleden',
            'art2.date': '04 jan 2026',
            'art2.title': 'Van verleden naar toekomst: risicobeoordeling en identificatie van kwetsbare gebieden voor extreme neerslag onder klimaatverandering in het Midden-Oosten',
            'art2.lead': 'Is het Midden-Oosten voorbereid op extreme neerslaggebeurtenissen?',
            'art2.p1': 'Onze studie biedt een regiobrede beoordeling van de kwetsbaarheid voor extreme neerslag over <strong>160 jaar (1941–2100)</strong>. Onder SSP5-8.5 valt tegen 2100 bijna <strong>80%</strong> van het Midden-Oosten in risicocategorieën (<strong>35%</strong> “hoog risico”), met nieuwe risicozones in zuidelijk Saoedi-Arabië, de VAE en Oman.',
            'art2.more1': 'De afgelopen jaren hebben we verwoestende overstromingen gezien in Iran, de VAE, Saoedi-Arabië, Turkije en buurlanden — gebeurtenissen die het traditionele beeld van het Midden-Oosten als een uitsluitend droge regio ter discussie stellen. Noordwest- en West-Iran en grote delen van Turkije komen in alle analyses consequent naar voren als hoogrisicozones, terwijl zuidelijk Saoedi-Arabië, de VAE en Oman verschuiven van “geen risico” naar “hoog risico”, wat recente extremen zoals de overstromingen van april 2024 helpt verklaren.',
            'art2.more2': 'Dankbaar voor de samenwerking met <strong>prof. Zbigniew Ustrnul</strong> en <strong>prof. Ali Reza Massah Bavani</strong> aan dit werk, en dank aan de Jagiellonische Universiteit voor de ondersteuning van dit onderzoek.',

            'art3.posted': 'Geplaatst 2 weken geleden',
            'art3.date': '17 nov 2026',
            'art3.title': 'Klimaatgedreven risicobeoordeling: identificatie van kwetsbare gebieden en toekomstige verschuivingen in extreme neerslag in Noord-Centraal Europa',
            'art3.lead': 'Waar in Europa zal extreme neerslag de komende decennia een grotere zorg worden?',
            'art3.p1': 'Onze bevindingen suggereren dat de geografie van het risico op extreme neerslag in Noord-Centraal Europa er tegen het einde van de eeuw heel anders uit kan zien. Terwijl historische hoogrisicogebieden voornamelijk geconcentreerd waren langs de Atlantische kust van Noorwegen, wijzen projecties onder een hoog-emissiescenario op een aanzienlijke uitbreiding over vrijwel heel Scandinavië en grote delen van Centraal-Europa.',
            'art3.more': 'De uitdaging is niet alleen te begrijpen hoe extreme neerslag kan toenemen, maar ook waar deze veranderingen zich waarschijnlijk zullen voordoen. Dankbaar voor de samenwerking met <strong>prof. Zbigniew Ustrnul</strong> en <strong>prof. Gabriele Messori</strong> aan dit onderzoek.',

            'pillar1.title': 'Methoden & Data',
            'pillar1.desc': 'ERA5, E-Obs, CMIP5/6, CORDEX, NEX-GDDP, ETCCDI-indices, biascorrectie, synoptische analyse, Python, R, GIS.',
            'pillar2.title': 'Onderwijs (+215 uur)',
            'pillar2.desc': 'Meteorologie & Klimatologie, Klimaten van de Aarde, Klimaatverandering, Klimaatveranderingen in Verleden & Toekomst, Adaptatiestrategieën.',
            'pillar3.title': 'Conferenties & Zomerscholen',
            'pillar3.desc': 'EMS (2024–2026), EGU (2025–2026), ICEM (2025), GEOTRENDS (2025); CLIMES, CNR-ISAC, Una Europa & AI-scholen.',

            'edu.title': 'Opleiding',
            'edu.phd.inst': 'Jagiellonische Universiteit',
            'edu.phd.date': 'Okt 2022 – Sep 2026',
            'edu.phd.deg': 'Promovendus in de Aard- en Milieuwetenschappen • Krakau, Polen',
            'edu.phd.b1': '<strong>Belangrijkste onderzoeksfocus:</strong> Beoordeling van kwetsbare gebieden voor extreme neerslag en identificatie van synoptische situaties die samenhangen met extreme neerslaggebeurtenissen.',
            'edu.phd.b2': '<strong>Academisch onderwijs:</strong> Meer dan 215 uur aan hoorcolleges en practica verzorgd binnen vijf vakken (<em>Meteorologie en Klimatologie</em>, <em>Klimaten van de Aarde</em>, <em>Klimaatverandering</em>, <em>Klimaatveranderingen in historisch en toekomstig perspectief</em> en <em>Strategieën voor adaptatie aan klimaatverandering</em>).',

            'edu.msc.inst': 'Universiteit van Teheran',
            'edu.msc.date': 'Sep 2016 – Feb 2019',
            'edu.msc.deg': 'M.Sc. (Ir.) in Waterbeheer (1e plaats in Iran) • Teheran, Iran',
            'edu.msc.b1': '<strong>Onderzoeksfocus:</strong> Detectie van de effecten van klimaatverandering op overstromingen in historische en toekomstige perioden.',
            'edu.msc.b2': '<strong>Relevante vakken:</strong> Meteorologie & Klimatologie, Vloeistofmechanica, Geavanceerde Technische Wiskunde, Thermodynamica, Hydrometeorologie en Differentiaalvergelijkingen.',

            'edu.bsc.inst': 'Universiteit van Mohaghegh Ardabili',
            'edu.bsc.date': 'Sep 2012 – Mrt 2016',
            'edu.bsc.deg': 'B.Sc. in Waterbouwkunde (Afdeling Meteorologie & Klimatologie) • Iran',
            'edu.bsc.p1': '<strong>Relevante vakken:</strong> Meteorologie & Klimatologie, Meteorologie, Vloeistofmechanica, Geavanceerde Technische Wiskunde en Thermodynamica.',

            'exp.title': 'Werkervaring',
            'exp.uu.inst': 'Universiteit van Uppsala',
            'exp.uu.date': 'Nov 2025 – Dec 2025',
            'exp.uu.role': 'Onderzoeksstagiair (Atmosferische Wetenschappen / Data-analyse) • Uppsala, Zweden',
            'exp.uu.sup': 'Onder begeleiding van <strong>prof. Gabriele Messori</strong>',
            'exp.uu.b1': 'Geavanceerde klimaatdata-analyse uitgevoerd met betrekking tot extreme neerslag en atmosferische dynamica.',
            'exp.uu.b2': 'Discrepanties tussen datasets voor extreme neerslag onderzocht en opgelost.',
            'exp.uu.b3': 'Samengewerkt met experts op het gebied van atmosferische dynamica en de fysische mechanismen van extreem weer.',

            'exp.moe.inst': 'Iraans Staatsbedrijf voor Waterbeheer',
            'exp.moe.date': 'Mrt 2019 – Mrt 2021',
            'exp.moe.role': 'Specialist Waterbeheer (Voltijd) • Ministerie van Energie, Regionaal Bestuurskantoor, Iran',
            'exp.moe.p1': 'Toegepaste hydrometeorologische beoordelingen, regionale waterplanning en klimaatrisico-evaluatie binnen de regionale administratie van het Ministerie van Energie.',

            'schools.title': 'Zomer- & Winterscholen',
            'schools.1': '<strong>CLIMES Zomerschool</strong>, Swedish Centre for Impacts of Climate Extremes, Uppsala, Zweden',
            'schools.2': '<strong>10e CNR-ISAC Zomerschool</strong> over extreem weer in een veranderend klimaat, CNR-ISAC, Italië',
            'schools.3': '<strong>Una Europa Zomerschool:</strong> AI and Creativity, Universiteit Paris 1 Panthéon-Sorbonne, Frankrijk',
            'schools.4': '<strong>Winterschool voor AI en Innovatie</strong>, Universiteit van Warschau, Polen',

            'conf.title': 'Conferentiepresentaties & Proceedings',
            'conf.oral': 'Voordracht',
            'conf.poster': 'Poster',
            'conf.lodzLink': 'Conferentielocatie (Universiteit van Łódź)',
            'conf.geotrendsLink': 'GEOTRENDS Conferentieportaal',
            'conf.icemLink': 'ICEM 2025 Conferentielink',
            'conf.ujLink': 'Gastportaal Jagiellonische Universiteit',

            'pubs.title': 'Volledige publicatielijst',
            'pubs.leadHeading': 'Gepubliceerde peer-reviewed artikelen (eerste auteur & co-auteur)',
            'pubs.coHeading': 'Ingediende manuscripten als co-auteur',
            'pubs.reviewHeading': 'Wetenschappelijke peer-reviewactiviteit (+20 reviews)',
            'pubs.reviewDesc': 'Actieve peer-reviewer van originele onderzoeksmanuscripten voor internationale wetenschappelijke tijdschriften:',

            'skills.title': 'Technische & Onderzoekscompetenties',
            'skill.1.title': 'Klimaat- & Extreem-weeranalyse',
            'skill.1.desc': 'Analyse van extreme neerslag en klimaatextremen, identificatie van extreme gebeurtenissen, beoordeling van temporele en ruimtelijke variabiliteit en evaluatie van historische en toekomstige veranderingen.',
            'skill.2.title': 'Klimaateffect- & Risicobeoordeling',
            'skill.2.desc': 'Beoordeling van klimaatgevaren, ruimtelijke identificatie van gebieden die gevoelig zijn voor extreem weer en analyse van klimaatgerelateerde effecten en mogelijke gevolgen.',
            'skill.3.title': 'Klimaatdatabeheer',
            'skill.3.desc': 'Verwerking, kwaliteitscontrole en analyse van stationswaarnemingen, grid-datasets (E-Obs, ERA5) en klimaatprojecties van mondiale en regionale klimaatmodellen (CMIP5/6, CORDEX, NEX-GDDP).',
            'skill.4.title': 'Statistische analyse',
            'skill.4.desc': 'Statistische modellering, trenddetectie, extreme klimaatindices (ETCCDI), tijdreeksanalyse en evaluatie van klimaatvariabiliteit en -veranderingen.',
            'skill.5.title': 'Programmeren & Data Science',
            'skill.5.desc': 'Wetenschappelijk programmeren, geautomatiseerde dataverwerking, statistische analyse en reproduceerbare workflows met behulp van <strong>Python</strong> en <strong>R</strong>.',
            'skill.6.title': 'Ruimtelijke analyse & Visualisatie',
            'skill.6.desc': 'Geospatiale klimaatanalyse (GIS), ruimtelijke beoordeling van klimaatrisico’s en het opstellen en interpreteren van klimaatkaarten, ruimtelijke datasets en wetenschappelijke visualisaties.',
            'skill.7.title': 'Evaluatie van klimaatmodellen & Projecties',
            'skill.7.desc': 'Analyse en vergelijking van multimodel-ensembles, evaluatie van klimaatmodeluitvoer, biascorrectie en beoordeling van toekomstige klimaatscenario’s.',
            'skill.8.title': 'Wetenschapscommunicatie & Samenwerking',
            'skill.8.desc': 'Wetenschappelijk schrijven, peer-reviewed publicaties, internationale conferentiepresentaties, interdisciplinaire samenwerking en academisch onderwijs.',

            'footer.name': 'Poya Fakour',
            'footer.affiliation': 'Promovendus in de Aard- en Milieuwetenschappen • Jagiellonische Universiteit, Krakau, Polen'
        },

        de: {
            'meta.title': 'Poya Fakour | Doktorand der Meteorologie & Klimatologie',
            'ui.close': 'Schließen',
            'ui.copyPrefix': 'E-Mail-Adresse kopiert: ',
            'art.readMore': 'Vollständige Forschungsnotiz lesen +',
            'art.showLess': 'Weniger anzeigen −',
            'art.readPaper': 'Volltext lesen →',

            'nav.brand': 'POYA FAKOUR',
            'nav.about': 'Über mich',
            'nav.award': 'Auszeichnung',
            'nav.articles': 'Aktuelle Artikel',
            'nav.experience': 'Ausbildung & Erfahrung',
            'nav.publications': 'Publikationen',
            'nav.conferences': 'Konferenzen',
            'nav.skills': 'Kompetenzen',

            'nav.m.about': 'Über mich & Forschungsinteressen',
            'nav.m.award': 'EMS-Auszeichnung (YSCA 2026)',
            'nav.m.articles': 'Aktuelle Erstautoren-Artikel',
            'nav.m.experience': 'Ausbildung & Berufserfahrung',
            'nav.m.publications': 'Vollständige Publikationsliste & Begutachtung',
            'nav.m.conferences': 'Konferenzbeiträge',
            'nav.m.skills': 'Kompetenzen & Weiterbildung',

            'cover.badge': 'Atmosphärendynamik • Extremniederschläge • Klimarisiko',
            'hero.name': 'Poya Fakour',
            'hero.subtitle': 'Doktorand der Erd- und Umweltwissenschaften | Meteorologie & Klimatologie',
            'hero.affiliation': 'Jagiellonen-Universität, Krakau, Polen',
            'hero.memberships': 'Mitglied der Royal Meteorological Society (RMS) & der European Geosciences Union (EGU)',
            'hero.copyEmail': 'E-Mail kopieren',

            'about.title': 'Profilzusammenfassung & Forschungsinteressen',
            'about.summary': 'Doktorand der Meteorologie und Klimatologie an der Jagiellonen-Universität kurz vor der Verteidigung und <strong class="font-semibold text-ink">auf der Suche nach einer Postdoc-Stelle in den Atmosphärenwissenschaften</strong>. Mein Forschungsschwerpunkt liegt auf der Analyse von <strong class="font-semibold text-ink">Reanalyse-Datensätzen (ERA5, E-Obs) und Multi-Modell-Klimaprojektionen (CMIP5/6, CORDEX, NEX-GDDP)</strong> zur Untersuchung von Extremniederschlagsrisiken, gefährdeten geografischen Regionen und großräumiger Atmosphärendynamik. Ich bin Mitglied der Royal Meteorological Society (<strong class="font-semibold text-ink">RMS</strong>) sowie der European Geosciences Union (<strong class="font-semibold text-ink">EGU</strong>) und Träger des <strong class="font-semibold text-ink">Young Scientist Conference Award (YSCA 2026)</strong> der European Meteorological Society (<strong class="font-semibold text-ink">EMS</strong>). Ich engagiere mich für offene Klimarisikoforschung und freue mich darauf, zu kooperativer akademischer Forschung in der Meteorologie und Klimadynamik beizutragen.',
            'about.interestsTitle': 'Zentrale Forschungsinteressen',
            'interest.1': 'Atmosphärenwissenschaften',
            'interest.2': 'Extremwetterereignisse & Extremniederschläge',
            'interest.3': 'Bias-Korrekturverfahren & Extremwerte',
            'interest.4': 'Synoptische Analyse',
            'interest.5': 'Folgen des Klimawandels',
            'interest.6': 'Sozioökonomische Folgenabschätzung',
            'interest.7': 'Maschinelles Lernen & KI-gestützte Vorhersage',
            'interest.8': 'Fernerkundung (Remote Sensing)',

            'award.title': 'Ehrungen & Auszeichnungen',
            'award.location': 'September 2026 • Utrecht, Niederlande',
            'award.placeholderTitle': 'Preisverleihung auf der EMS-Jahrestagung 2026',
            'award.org': 'European Meteorological Society (EMS)',
            'award.heading': 'EMS Young Scientist Conference Award (YSCA)',
            'award.quote': '„Ich freue mich sehr, an der Jahrestagung der European Meteorological Society (<strong class="text-navyaccent font-semibold">#EMS2026</strong>) in Utrecht, Niederlande, teilgenommen zu haben. Die diesjährige EMS war für mich ganz besonders, da ich die Ehre hatte, den EMS Young Scientist Conference Award (<strong class="text-navyaccent font-semibold">#YSCA</strong>) entgegenzunehmen, überreicht von <strong class="font-semibold text-ink">Dr. Jörg Steinwagner</strong>, Vizepräsident der EMS. Es war ein großes Privileg, dass meine Forschung durch diese Auszeichnung gewürdigt wurde, und eine äußerst ermutigende Erfahrung. Dankbar für diese <span class="text-tealaccent font-semibold">#Anerkennung</span>.“',

            'articles.title': 'Aktuelle Erstautoren-Publikationen',
            'articles.subtitle': 'Ausgewählte begutachtete Studien zu Extremniederschlagsrisiken & Klimawandel',
            'articles.viewAll': 'Vollständige Bibliografie ansehen →',

            'art1.posted': 'Veröffentlicht vor 1 Jahr und 8 Monaten',
            'art1.date': '01. Apr. 2025',
            'art1.title': 'Risikobewertung von Extremniederschlägen im Nordwesten Irans vor dem Hintergrund des Klimawandels',
            'art1.p1': 'Ich freue mich mitzuteilen, dass mein aktueller Artikel <em>„Risk Assessment of Extreme Precipitation in Northwest Iran in the Light of Changing Climate“</em> im <strong>International Journal of Climatology (Royal Meteorological Society (RMetS))</strong> veröffentlicht wurde.',
            'art1.p2': 'In dieser Studie bewerten wir die Anfälligkeit Nordwestirans gegenüber Extremniederschlagsereignissen unter sich wandelnden klimatischen Bedingungen mithilfe langjähriger Daten und räumlicher Analysen. Die Ergebnisse unterstützen die Klimaanpassungsplanung und das Risikomanagement in semiariden Regionen.',
            'art1.more': 'Herzlichen Dank an alle, die mich auf diesem Weg unterstützt haben! Mein besonderer Dank gilt <strong>Prof. Zbigniew Ustrnul</strong> und <strong>Prof. Agnieszka Wypych</strong> für ihre kontinuierliche Betreuung und Unterstützung während dieser Forschung.',

            'art2.posted': 'Veröffentlicht vor 11 Monaten',
            'art2.date': '04. Jan. 2026',
            'art2.title': 'Von der Vergangenheit in die Zukunft: Risikobewertung und Identifizierung gefährdeter Gebiete für Extremniederschläge unter dem Klimawandel im Nahen Osten',
            'art2.lead': 'Ist der Nahe Osten auf Extremniederschlagsereignisse vorbereitet?',
            'art2.p1': 'Unsere Studie liefert eine regionsweite Bewertung der Anfälligkeit gegenüber Extremniederschlägen über <strong>160 Jahre (1941–2100)</strong>. Unter SSP5-8.5 werden bis 2100 fast <strong>80 %</strong> des Nahen Ostens in Risikokategorien fallen (<strong>35 %</strong> „hohes Risiko“), wobei neue Risikozonen im Süden Saudi-Arabiens, in den VAE und in Oman entstehen.',
            'art2.more1': 'In den letzten Jahren haben wir verheerende Überschwemmungen im Iran, in den VAE, Saudi-Arabien, der Türkei und den Nachbarländern erlebt — Ereignisse, die das traditionelle Bild des Nahen Ostens als durchgehend trockene Region infrage stellen. Nordwest- und Westiran sowie weite Teile der Türkei treten in allen Analysen durchgehend als Hochrisikozonen hervor, während der Süden Saudi-Arabiens, die VAE und Oman von „kein Risiko“ zu „hohes Risiko“ wechseln — was jüngste Extremereignisse wie die Überschwemmungen vom April 2024 erklärt.',
            'art2.more2': 'Dankbar für die Zusammenarbeit mit <strong>Prof. Zbigniew Ustrnul</strong> und <strong>Prof. Ali Reza Massah Bavani</strong> bei dieser Arbeit sowie der Jagiellonen-Universität für die Unterstützung dieser Forschung.',

            'art3.posted': 'Veröffentlicht vor 2 Wochen',
            'art3.date': '17. Nov. 2026',
            'art3.title': 'Klimabedingte Risikobewertung: Identifizierung gefährdeter Gebiete und zukünftiger Verschiebungen bei Extremniederschlägen in Nord-Mitteleuropa',
            'art3.lead': 'Wo in Europa werden Extremniederschläge in den kommenden Jahrzehnten zu einem größeren Problem werden?',
            'art3.p1': 'Unsere Ergebnisse deuten darauf hin, dass die Geografie des Extremniederschlagsrisikos in Nord-Mitteleuropa bis zum Ende des Jahrhunderts ganz anders aussehen könnte. Während sich historische Hochrisikogebiete überwiegend entlang der norwegischen Atlantikküste konzentrierten, zeigen Projektionen unter einem Hochemissionsszenario eine erhebliche Ausweitung über fast ganz Skandinavien und weite Teile Mitteleuropas.',
            'art3.more': 'Die Herausforderung besteht nicht nur darin zu verstehen, wie sich Extremniederschläge intensivieren können, sondern auch, wo diese Veränderungen voraussichtlich auftreten werden. Dankbar für die Zusammenarbeit mit <strong>Prof. Zbigniew Ustrnul</strong> und <strong>Prof. Gabriele Messori</strong> bei dieser Forschung.',

            'pillar1.title': 'Methoden & Daten',
            'pillar1.desc': 'ERA5, E-Obs, CMIP5/6, CORDEX, NEX-GDDP, ETCCDI-Indizes, Bias-Korrektur, synoptische Analyse, Python, R, GIS.',
            'pillar2.title': 'Lehre (+215 Std.)',
            'pillar2.desc': 'Meteorologie & Klimatologie, Klimate der Erde, Klimawandel, Klimaveränderungen in Vergangenheit & Zukunft, Anpassungsstrategien.',
            'pillar3.title': 'Konferenzen & Sommerschulen',
            'pillar3.desc': 'EMS (2024–2026), EGU (2025–2026), ICEM (2025), GEOTRENDS (2025); CLIMES-, CNR-ISAC-, Una-Europa- & KI-Schulen.',

            'edu.title': 'Ausbildung',
            'edu.phd.inst': 'Jagiellonen-Universität',
            'edu.phd.date': 'Okt. 2022 – Sept. 2026',
            'edu.phd.deg': 'Doktorand der Erd- und Umweltwissenschaften • Krakau, Polen',
            'edu.phd.b1': '<strong>Forschungsschwerpunkt:</strong> Bewertung gefährdeter Gebiete für Extremniederschläge und Identifizierung synoptischer Wetterlagen im Zusammenhang mit Extremniederschlagsereignissen.',
            'edu.phd.b2': '<strong>Akademische Lehre:</strong> Durchführung von über 215 Stunden Vorlesungen und Laborübungen in fünf Lehrveranstaltungen (<em>Meteorologie und Klimatologie</em>, <em>Klimate der Erde</em>, <em>Klimawandel</em>, <em>Klimaveränderungen in historischer und zukünftiger Perspektive</em> sowie <em>Strategien zur Anpassung an den Klimawandel</em>).',

            'edu.msc.inst': 'Universität Teheran',
            'edu.msc.date': 'Sept. 2016 – Feb. 2019',
            'edu.msc.deg': 'Dipl.-Ing. (M.Sc.) Wasserressourcenmanagement (1. Platz im Iran) • Teheran, Iran',
            'edu.msc.b1': '<strong>Forschungsschwerpunkt:</strong> Nachweis von Auswirkungen des Klimawandels auf Hochwasser in historischen und zukünftigen Zeiträumen.',
            'edu.msc.b2': '<strong>Relevante Studieninhalte:</strong> Meteorologie & Klimatologie, Strömungsmechanik, Höhere Ingenieurmathematik, Thermodynamik, Hydrometeorologie und Differentialgleichungen.',

            'edu.bsc.inst': 'Universität Mohaghegh Ardabili',
            'edu.bsc.date': 'Sept. 2012 – März 2016',
            'edu.bsc.deg': 'B.Sc. Wasserbauingenieurwesen (Abteilung für Meteorologie & Klimatologie) • Iran',
            'edu.bsc.p1': '<strong>Relevante Studieninhalte:</strong> Meteorologie & Klimatologie, Meteorologie, Strömungsmechanik, Höhere Ingenieurmathematik und Thermodynamik.',

            'exp.title': 'Berufserfahrung',
            'exp.uu.inst': 'Universität Uppsala',
            'exp.uu.date': 'Nov. 2025 – Dez. 2025',
            'exp.uu.role': 'Forschungspraktikant (Atmosphärenwissenschaften / Datenanalyse) • Uppsala, Schweden',
            'exp.uu.sup': 'Unter der Betreuung von <strong>Prof. Gabriele Messori</strong>',
            'exp.uu.b1': 'Durchführung fortgeschrittener Klimadatenanalysen im Zusammenhang mit Extremniederschlägen und Atmosphärendynamik.',
            'exp.uu.b2': 'Untersuchung und Behebung von Diskrepanzen zwischen Extremniederschlagsdatensätzen.',
            'exp.uu.b3': 'Zusammenarbeit mit Experten zu Atmosphärendynamik und den physikalischen Mechanismen extremer Wetterereignisse.',

            'exp.moe.inst': 'Iranische Gesellschaft für Wasserressourcenmanagement',
            'exp.moe.date': 'März 2019 – März 2021',
            'exp.moe.role': 'Spezialist für Wasserressourcen (Vollzeit) • Energieministerium, Regionale Regierungsbehörde, Iran',
            'exp.moe.p1': 'Angewandte hydrometeorologische Bewertungen, regionale Wasserressourcenplanung und Klimarisikobewertung innerhalb der Regionalverwaltung des Energieministeriums.',

            'schools.title': 'Sommer- & Winterschulen',
            'schools.1': '<strong>CLIMES Sommerschule</strong>, Swedish Centre for Impacts of Climate Extremes, Uppsala, Schweden',
            'schools.2': '<strong>10. CNR-ISAC Sommerschule</strong> über Unwetter im sich wandelnden Klima, CNR-ISAC, Italien',
            'schools.3': '<strong>Una Europa Sommerschule:</strong> AI and Creativity, Universität Paris 1 Panthéon-Sorbonne, Frankreich',
            'schools.4': '<strong>Winterschule für KI und Innovation</strong>, Universität Warschau, Polen',

            'conf.title': 'Konferenzbeiträge & Tagungsbände',
            'conf.oral': 'Vortrag',
            'conf.poster': 'Poster',
            'conf.lodzLink': 'Tagungsort (Universität Łódź)',
            'conf.geotrendsLink': 'GEOTRENDS Konferenzportal',
            'conf.icemLink': 'ICEM 2025 Konferenzlink',
            'conf.ujLink': 'Gastgeberportal der Jagiellonen-Universität',

            'pubs.title': 'Vollständige Publikationsliste',
            'pubs.leadHeading': 'Veröffentlichte begutachtete Fachartikel (Erstautor & Co-Autor)',
            'pubs.coHeading': 'Eingereichte Manuskripte als Co-Autor',
            'pubs.reviewHeading': 'Wissenschaftliche Gutachtertätigkeit (+20 Gutachten)',
            'pubs.reviewDesc': 'Aktiver Gutachter (Peer Reviewer) für Originalforschungsmanuskripte internationaler Fachzeitschriften:',

            'skills.title': 'Technische & Wissenschaftliche Kompetenzen',
            'skill.1.title': 'Klima- & Extremwetteranalyse',
            'skill.1.desc': 'Analyse von Extremniederschlägen und Klimaextremen, Identifizierung von Extremereignissen, Bewertung zeitlicher und räumlicher Variabilität sowie Auswertung historischer und projizierter Veränderungen.',
            'skill.2.title': 'Klimafolgen- & Gefahrenbewertung',
            'skill.2.desc': 'Bewertung von Klimagefahren, räumliche Identifizierung von Gebieten, die anfällig für Extremwetterereignisse sind, sowie Analyse klimabedingter Auswirkungen und potenzieller Folgen.',
            'skill.3.title': 'Klimadatenmanagement',
            'skill.3.desc': 'Verarbeitung, Qualitätskontrolle und Analyse von Stationsbeobachtungen, Gitterdatensätzen (E-Obs, ERA5) sowie Klimaprojektionen globaler und regionaler Klimamodelle (CMIP5/6, CORDEX, NEX-GDDP).',
            'skill.4.title': 'Statistische Analyse',
            'skill.4.desc': 'Statistische Modellierung, Trenderkennung, extreme Klimaindizes (ETCCDI), Zeitreihenanalyse sowie Bewertung von Klimavariabilität und -veränderungen.',
            'skill.5.title': 'Programmierung & Data Science',
            'skill.5.desc': 'Wissenschaftliche Programmierung, automatisierte Datenverarbeitung, statistische Analyse und reproduzierbare Workflows mit <strong>Python</strong> und <strong>R</strong>.',
            'skill.6.title': 'Räumliche Analyse & Visualisierung',
            'skill.6.desc': 'Georäumliche Klimaanalyse (GIS), räumliche Bewertung von Klimarisiken sowie Erstellung und Interpretation von Klimakarten, Geodatensätzen und wissenschaftlichen Visualisierungen.',
            'skill.7.title': 'Klimamodellbewertung & Projektionen',
            'skill.7.desc': 'Analyse und Vergleich von Multi-Modell-Ensembles, Bewertung von Klimamodellergebnissen, Bias-Korrektur und Beurteilung zukünftiger Klimaszenarien.',
            'skill.8.title': 'Wissenschaftskommunikation & Kooperation',
            'skill.8.desc': 'Wissenschaftliches Schreiben, begutachtete Publikationen, internationale Konferenzvorträge, interdisziplinäre Zusammenarbeit und akademische Lehre.',

            'footer.name': 'Poya Fakour',
            'footer.affiliation': 'Doktorand der Erd- und Umweltwissenschaften • Jagiellonen-Universität, Krakau, Polen'
        },

        fa: {
            'meta.title': 'پویا فکور | دانشجوی دکتری هواشناسی و اقلیم‌شناسی',
            'ui.close': 'بستن',
            'ui.copyPrefix': 'نشانی ایمیل کپی شد: ',
            'art.readMore': 'مشاهده یادداشت کامل پژوهشی +',
            'art.showLess': 'نمایش کمتر −',
            'art.readPaper': 'مطالعه اصل مقاله ←',

            'nav.brand': 'پویا فکور',
            'nav.about': 'درباره من',
            'nav.award': 'جایزه علمی',
            'nav.articles': 'مقالات اخیر',
            'nav.experience': 'تحصیلات و سوابق',
            'nav.publications': 'انتشارات علمی',
            'nav.conferences': 'کنفرانس‌ها',
            'nav.skills': 'مهارت‌ها',

            'nav.m.about': 'درباره من و زمینه‌های پژوهشی',
            'nav.m.award': 'جایزه انجمن هواشناسی اروپا (YSCA 2026)',
            'nav.m.articles': 'مقالات اخیر با نویسندگی اول',
            'nav.m.experience': 'تحصیلات و سوابق حرفه‌ای',
            'nav.m.publications': 'فهرست کامل مقالات و داوری علمی',
            'nav.m.conferences': 'ارائه‌های کنفرانسی',
            'nav.m.skills': 'مهارت‌ها و دوره‌های آموزشی',

            'cover.badge': 'دینامیک جو • بارش‌های حدی • مخاطرات اقلیمی',
            'hero.name': 'پویا فکور',
            'hero.subtitle': 'دانشجوی دکتری علوم زمین و محیط‌زیست | هواشناسی و اقلیم‌شناسی',
            'hero.affiliation': 'دانشگاه یاگیلونیا، کراکوف، لهستان',
            'hero.memberships': 'عضو انجمن سلطنتی هواشناسی بریتانیا (RMS) و اتحادیه علوم زمین اروپا (EGU)',
            'hero.copyEmail': 'کپی ایمیل',

            'about.title': 'خلاصه پروفایل و زمینه‌های پژوهشی',
            'about.summary': 'دانشجوی دکتری هواشناسی و اقلیم‌شناسی در دانشگاه یاگیلونیا در انتظار دفاع از رساله و <strong class="font-semibold text-ink">متقاضی موقعیت پسادکتری (Postdoc) در علوم جو</strong>. تمرکز پژوهشی من بر تحلیل <strong class="font-semibold text-ink">داده‌های بازتحلیل (ERA5, E-Obs) و برون‌یابی‌های چندمدلی اقلیمی (CMIP5/6, CORDEX, NEX-GDDP)</strong> به‌منظور بررسی مخاطرات بارش‌های حدی، شناسایی مناطق آسیب‌پذیر و تحلیل دینامیک بزرگ‌مقیاس جو است. عضو انجمن سلطنتی هواشناسی (<strong class="font-semibold text-ink">RMS</strong>) و اتحادیه علوم زمین اروپا (<strong class="font-semibold text-ink">EGU</strong>) و برگزیده <strong class="font-semibold text-ink">جایزه کنفرانسی پژوهشگران جوان (YSCA 2026)</strong> از سوی انجمن هواشناسی اروپا (<strong class="font-semibold text-ink">EMS</strong>) هستم. متعهد به پیشبرد علم باز در حوزه مخاطرات اقلیمی و مشتاق مشارکت در پژوهش‌های مشترک دانشگاهی در هواشناسی و دینامیک اقلیم.',
            'about.interestsTitle': 'حوزه‌های اصلی پژوهش',
            'interest.1': 'علوم جو',
            'interest.2': 'پدیده‌های حدی آب‌وهوایی و بارش‌های حدی',
            'interest.3': 'روش‌های تصحیح اریبی (Bias Correction) و داده‌های حدی',
            'interest.4': 'تحلیل سینوپتیک',
            'interest.5': 'اثرات تغییر اقلیم',
            'interest.6': 'تحلیل پیامدهای اجتماعی-اقتصادی',
            'interest.7': 'یادگیری ماشین و پیش‌بینی مبتنی بر هوش مصنوعی',
            'interest.8': 'سنجش از دور',

            'award.title': 'افتخارات و جوایز علمی',
            'award.location': 'سپتامبر ۲۰۲۶ • اوترخت، هلند',
            'award.placeholderTitle': 'مراسم اجلاس سالانه EMS 2026',
            'award.org': 'انجمن هواشناسی اروپا (EMS)',
            'award.heading': 'جایزه کنفرانسی پژوهشگران جوان انجمن هواشناسی اروپا (YSCA)',
            'award.quote': '«بسیار خرسندم که در اجلاس سالانه انجمن هواشناسی اروپا (<strong class="text-navyaccent font-semibold">#EMS2026</strong>) در اوترخت هلند شرکت کردم. اجلاس امسال برای من بسیار ویژه بود، چرا که مفتخر به دریافت جایزه کنفرانسی پژوهشگران جوان انجمن هواشناسی اروپا (<strong class="text-navyaccent font-semibold">#YSCA</strong>) شدم که توسط <strong class="font-semibold text-ink">دکتر یورگ اشتاین‌واگنر</strong>، نایب‌رئیس EMS، اهدا گردید. قدردانی از پژوهش‌هایم از طریق این جایزه افتخاری بزرگ و تجربه‌ای بسیار دلگرم‌کننده بود. سپاسگزار این <span class="text-tealaccent font-semibold">#قدردانی</span> ارزشمند هستم.»',

            'articles.title': 'مقالات اخیر با نویسندگی اول',
            'articles.subtitle': 'گزیده پژوهش‌های داوری‌شده درباره مخاطرات بارش‌های حدی و تغییر اقلیم',
            'articles.viewAll': 'مشاهده فهرست کامل مقالات ←',

            'art1.posted': 'منتشرشده در ۱ سال و ۸ ماه پیش',
            'art1.date': '۰۱ آوریل ۲۰۲۵',
            'art1.title': 'ارزیابی ریسک بارش‌های حدی در شمال‌غرب ایران در پرتو تغییر اقلیم',
            'art1.p1': 'خوشحالم که به اطلاع برسانم مقاله پژوهشی من با عنوان <em>«Risk Assessment of Extreme Precipitation in Northwest Iran in the Light of Changing Climate»</em> در نشریه <strong>International Journal of Climatology (انجمن سلطنتی هواشناسی بریتانیا - RMetS)</strong> منتشر شده است.',
            'art1.p2': 'در این پژوهش، آسیب‌پذیری شمال‌غرب ایران در برابر رخدادهای بارش حدی تحت شرایط تغییر اقلیم با بهره‌گیری از داده‌های بلندمدت و تحلیل مکانی ارزیابی شده است. یافته‌های این مطالعه می‌تواند پشتیبان برنامه‌ریزی سازگاری با تغییر اقلیم و مدیریت ریسک در مناطق نیمه‌خشک باشد.',
            'art1.more': 'سپاس فراوان از همه عزیزانی که در این مسیر همراه من بودند! از <strong>پروفسور زبیگنیف اوسترنول</strong> و <strong>پروفسور آگنیشکا ویپیخ</strong> بابت راهنمایی‌ها و حمایت‌های مستمرشان در طول این پژوهش صمیمانه قدردانی می‌کنم.',

            'art2.posted': 'منتشرشده در ۱۱ ماه پیش',
            'art2.date': '۰۴ ژانویه ۲۰۲۶',
            'art2.title': 'از گذشته تا آینده: ارزیابی ریسک و شناسایی مناطق مستعد بارش‌های حدی تحت تغییر اقلیم در سراسر خاورمیانه',
            'art2.lead': 'آیا خاورمیانه برای رخدادهای بارش حدی آماده است؟',
            'art2.p1': 'مطالعه ما ارزیابی جامعی در مقیاس منطقه‌ای از آسیب‌پذیری در برابر بارش‌های حدی در بازه <strong>۱۶۰ ساله (۱۹۴۱ تا ۲۱۰۰)</strong> ارائه می‌دهد. تحت سناریوی SSP5-8.5، نزدیک به <strong>۸۰٪</strong> از مساحت خاورمیانه تا سال ۲۱۰۰ در دسته‌های «در معرض ریسک» قرار می‌گیرد (و <strong>۳۵٪</strong> در وضعیت «ریسک بالا»)، به‌طوری که پهنه جدیدی از مخاطرات در جنوب عربستان سعودی، امارات متحده عربی و عمان شکل می‌گیرد.',
            'art2.more1': 'طی سال‌های اخیر شاهد سیلاب‌های ویرانگری در ایران، امارات، عربستان سعودی، ترکیه و کشورهای همسایه بوده‌ایم؛ رخدادهایی که دیدگاه سنتی نسبت به خاورمیانه به‌عنوان منطقه‌ای همواره خشک را به چالش می‌کشد. شمال‌غرب و غرب ایران و بخش‌های وسیعی از ترکیه در تمام تحلیل‌ها از روندهای تاریخی تا برون‌یابی‌های آینده به‌طور پیوسته به‌عنوان مناطق پرخطر ظاهر می‌شوند، در حالی که جنوب عربستان، امارات و عمان از وضعیت «بدون ریسک» به «ریسک بالا» تغییر وضعیت می‌دهند که به تبیین رخدادهای حدی اخیر همچون سیلاب‌های آوریل ۲۰۲۴ کمک می‌کند.',
            'art2.more2': 'از همکاری ارزشمند <strong>پروفسور زبیگنیف اوسترنول</strong> و <strong>پروفسور علیرضا مساح بوانی</strong> در این پژوهش و حمایت دانشگاه یاگیلونیا صمیمانه سپاسگزارم.',

            'art3.posted': 'منتشرشده در ۲ هفته پیش',
            'art3.date': '۱۷ نوامبر ۲۰۲۶',
            'art3.title': 'ارزیابی ریسک ناشی از تغییر اقلیم: شناسایی مناطق مستعد و جابه‌جایی‌های آینده بارش‌های حدی در اروپای شمالی-مرکزی',
            'art3.lead': 'در دهه‌های آینده کدام بخش‌های اروپا با نگرانی بیشتری درباره بارش‌های حدی روبه‌رو خواهند شد؟',
            'art3.p1': 'یافته‌های ما نشان می‌دهد جغرافیای ریسک بارش‌های حدی در اروپای شمالی-مرکزی تا پایان قرن حاضر می‌تواند دگرگونی چشمگیری پیدا کند. در حالی که مناطق پرخطر تاریخی عمدتاً در امتداد سواحل اقیانوس اطلس نروژ متمرکز بودند، برون‌یابی‌های تحت سناریوی انتشار بالا حاکی از گسترش قابل‌توجه ریسک در تقریباً سراسر اسکاندیناوی و بخش‌های وسیعی از اروپای مرکزی است.',
            'art3.more': 'چالش اصلی تنها درک چگونگی تشدید بارش‌های حدی نیست، بلکه شناسایی مناطقی است که این تغییرات در آن‌ها پدیدار خواهند شد. از همکاری با <strong>پروفسور زبیگنیف اوسترنول</strong> و <strong>پروفسور گابریله مسوری</strong> در این پژوهش بسیار سپاسگزارم.',

            'pillar1.title': 'روش‌ها و داده‌ها',
            'pillar1.desc': 'ERA5، E-Obs، CMIP5/6، CORDEX، NEX-GDDP، شاخص‌های حدی ETCCDI، تصحیح اریبی، تحلیل سینوپتیک، پایتون، R و GIS.',
            'pillar2.title': 'تدریس دانشگاهی (+۲۱۵ ساعت)',
            'pillar2.desc': 'هواشناسی و اقلیم‌شناسی، اقلیم‌های کره زمین، تغییر اقلیم، تغییرات اقلیمی در گذشته و آینده، راهبردهای سازگاری با تغییر اقلیم.',
            'pillar3.title': 'کنفرانس‌ها و مدارس علمی',
            'pillar3.desc': 'اجلاس‌های EMS (۲۰۲۴–۲۰۲۶)، EGU (۲۰۲۵–۲۰۲۶)، ICEM (۲۰۲۵)، GEOTRENDS (۲۰۲۵)؛ مدارس تابستانی و زمستانی CLIMES، CNR-ISAC، Una Europa و هوش مصنوعی.',

            'edu.title': 'سوابق تحصیلی',
            'edu.phd.inst': 'دانشگاه یاگیلونیا',
            'edu.phd.date': 'اکتبر ۲۰۲۲ – سپتامبر ۲۰۲۶',
            'edu.phd.deg': 'دانشجوی دکتری علوم زمین و محیط‌زیست • کراکوف، لهستان',
            'edu.phd.b1': '<strong>تمرکز اصلی پژوهش:</strong> ارزیابی مناطق مستعد بارش‌های حدی و شناسایی الگوهای سینوپتیک همراه با رخدادهای بارش حدی.',
            'edu.phd.b2': '<strong>تدریس دانشگاهی:</strong> ارائه بیش از ۲۱۵ ساعت درس نظری و آزمایشگاهی در پنج عنوان درسی (<em>هواشناسی و اقلیم‌شناسی</em>، <em>اقلیم‌های کره زمین</em>، <em>تغییر اقلیم</em>، <em>تغییرات اقلیمی از منظر گذشته و آینده</em> و <em>راهبردهای سازگاری با تغییر اقلیم</em>).',

            'edu.msc.inst': 'دانشگاه تهران',
            'edu.msc.date': 'سپتامبر ۲۰۱۶ – فوریه ۲۰۱۹',
            'edu.msc.deg': 'کارشناسی ارشد مهندسی مدیریت منابع آب (رتبه اول کشوری) • تهران، ایران',
            'edu.msc.b1': '<strong>تمرکز پژوهش:</strong> آشکارسازی اثرات تغییر اقلیم بر سیلاب‌ها در دوره‌های تاریخی و آینده.',
            'edu.msc.b2': '<strong>دروس مرتبط:</strong> هواشناسی و اقلیم‌شناسی، مکانیک سیالات، ریاضیات مهندسی پیشرفته، ترمودینامیک، آب‌هواشناسی و معادلات دیفرانسیل.',

            'edu.bsc.inst': 'دانشگاه محقق اردبیلی',
            'edu.bsc.date': 'سپتامبر ۲۰۱۲ – مارس ۲۰۱۶',
            'edu.bsc.deg': 'کارشناسی مهندسی آب (گروه هواشناسی و اقلیم‌شناسی) • ایران',
            'edu.bsc.p1': '<strong>دروس مرتبط:</strong> هواشناسی و اقلیم‌شناسی، هواشناسی، مکانیک سیالات، ریاضیات مهندسی پیشرفته و ترمودینامیک.',

            'exp.title': 'سوابق حرفه‌ای و پژوهشی',
            'exp.uu.inst': 'دانشگاه اوپسالا',
            'exp.uu.date': 'نوامبر ۲۰۲۵ – دسامبر ۲۰۲۵',
            'exp.uu.role': 'پژوهشگر مهمان / کارآموز پژوهشی (علوم جو / تحلیل داده) • اوپسالا، سوئد',
            'exp.uu.sup': 'زیر نظر <strong>پروفسور گابریله مسوری</strong>',
            'exp.uu.b1': 'انجام تحلیل‌های پیشرفته داده‌های اقلیمی مرتبط با بارش‌های حدی و دینامیک جو.',
            'exp.uu.b2': 'بررسی و رفع عدم‌تطابق‌های موجود میان پایگاه‌های داده بارش حدی.',
            'exp.uu.b3': 'همکاری با پژوهشگران در زمینه دینامیک جو و سازوکارهای فیزیکی پدیده‌های حدی آب‌وهوایی.',

            'exp.moe.inst': 'شرکت مدیریت منابع آب ایران',
            'exp.moe.date': 'مارس ۲۰۱۹ – مارس ۲۰۲۱',
            'exp.moe.role': 'کارشناس منابع آب (تمام‌وقت) • وزارت نیرو، شرکت آب منطقه‌ای، ایران',
            'exp.moe.p1': 'ارزیابی‌های کاربردی آب‌هواشناسی، برنامه‌ریزی منطقه‌ای منابع آب و ارزیابی ریسک‌های اقلیمی در مجموعه منطقه‌ای وزارت نیرو.',

            'schools.title': 'مدارس تابستانی و زمستانی',
            'schools.1': '<strong>مدرسه تابستانی CLIMES</strong>، مرکز سوئدی پیامدهای پدیده‌های حدی اقلیمی، اوپسالا، سوئد',
            'schools.2': '<strong>دهمین مدرسه تابستانی CNR-ISAC</strong> درباره آب‌وهوای شدید در اقلیم در حال تغییر، CNR-ISAC، ایتالیا',
            'schools.3': '<strong>مدرسه تابستانی Una Europa:</strong> هوش مصنوعی و خلاقیت، دانشگاه پاریس ۱ پانتئون-سوربن، فرانسه',
            'schools.4': '<strong>مدرسه زمستانی هوش مصنوعی و نوآوری</strong>، دانشگاه ورشو، لهستان',

            'conf.title': 'ارائه‌های کنفرانسی و مجموعه مقالات',
            'conf.oral': 'سخنرانی',
            'conf.poster': 'پوستر',
            'conf.lodzLink': 'وب‌سایت کنفرانس (دانشگاه ووج)',
            'conf.geotrendsLink': 'پورتال کنفرانس GEOTRENDS',
            'conf.icemLink': 'پیوند کنفرانس ICEM 2025',
            'conf.ujLink': 'پورتال میزبان (دانشگاه یاگیلونیا)',

            'pubs.title': 'فهرست کامل انتشارات علمی',
            'pubs.leadHeading': 'مقالات علمی-پژوهشی داوری‌شده (نویسنده اول و همکار)',
            'pubs.coHeading': 'مقالات مشترک ارسال‌شده برای داوری',
            'pubs.reviewHeading': 'فعالیت داوری علمی (بیش از ۲۰ داوری)',
            'pubs.reviewDesc': 'داور فعال مقالات پژوهشی اصیل برای نشریات بین‌المللی:',

            'skills.title': 'توانمندی‌های فنی و پژوهشی',
            'skill.1.title': 'تحلیل اقلیم و پدیده‌های حدی آب‌وهوایی',
            'skill.1.desc': 'تحلیل بارش‌های حدی و اکسترمم‌های اقلیمی، شناسایی رخدادهای حدی، ارزیابی تغییرپذیری زمانی و مکانی و بررسی تغییرات تاریخی و آینده.',
            'skill.2.title': 'ارزیابی مخاطرات و پیامدهای اقلیمی',
            'skill.2.desc': 'ارزیابی مخاطرات اقلیمی، شناسایی مکانی مناطق آسیب‌پذیر در برابر پدیده‌های حدی آب‌وهوایی و تحلیل اثرات و پیامدهای تغییر اقلیم.',
            'skill.3.title': 'مدیریت داده‌های اقلیمی',
            'skill.3.desc': 'پردازش، کنترل کیفیت و تحلیل مشاهدات ایستگاهی، داده‌های شبکه‌ای (E-Obs, ERA5) و برون‌یابی‌های مدل‌های اقلیمی جهانی و منطقه‌ای (CMIP5/6, CORDEX, NEX-GDDP).',
            'skill.4.title': 'تحلیل آماری',
            'skill.4.desc': 'مدل‌سازی آماری، آشکارسازی روند، محاسبه شاخص‌های حدی اقلیمی (ETCCDI)، تحلیل سری‌های زمانی و ارزیابی تغییرپذیری اقلیم.',
            'skill.5.title': 'برنامه‌نویسی و علم داده',
            'skill.5.desc': 'برنامه‌نویسی علمی، پردازش خودکار داده‌ها، تحلیل آماری و توسعه جریان‌های کاری تکرارپذیر با استفاده از <strong>Python</strong> و <strong>R</strong>.',
            'skill.6.title': 'تحلیل مکانی و مصورسازی',
            'skill.6.desc': 'تحلیل زمین‌فضایی اقلیم (GIS)، ارزیابی مکانی مخاطرات اقلیمی و تهیه و تفسیر نقشه‌های اقلیمی، داده‌های مکانی و مصورسازی‌های علمی.',
            'skill.7.title': 'ارزیابی مدل‌های اقلیمی و سناریوهای آینده',
            'skill.7.desc': 'تحلیل و مقایسه مجموعه‌های چندمدلی، ارزیابی خروجی مدل‌های اقلیمی، تصحیح اریبی و بررسی سناریوهای اقلیمی آینده.',
            'skill.8.title': 'ارتباطات علمی و همکاری بین‌المللی',
            'skill.8.desc': 'نگارش علمی، انتشار مقالات داوری‌شده، ارائه در کنفرانس‌های بین‌المللی، همکاری‌های میان‌رشته‌ای و تدریس دانشگاهی.',

            'footer.name': 'پویا فکور',
            'footer.affiliation': 'دانشجوی دکتری علوم زمین و محیط‌زیست • دانشگاه یاگیلونیا، کراکوف، لهستان'
        }
    };

    var SUPPORTED = ['en', 'pl', 'nl', 'de', 'fa'];
    var originals = new WeakMap();

    function initialLang() {
        var fromUrl = new URLSearchParams(window.location.search).get('lang');
        if (SUPPORTED.indexOf(fromUrl) !== -1) return fromUrl;
        try {
            var saved = window.localStorage.getItem('lang');
            if (SUPPORTED.indexOf(saved) !== -1) return saved;
        } catch (e) { /* storage blocked: fall back to English */ }
        return 'en';
    }

    function apply(lang) {
        var dict = T[lang] || {};
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            if (!originals.has(el)) originals.set(el, el.innerHTML);
            var value = dict[el.getAttribute('data-i18n')];
            el.innerHTML = (lang !== 'en' && value != null) ? value : originals.get(el);
        });

        window.__i18nCopyPrefix = (lang !== 'en' && dict['ui.copyPrefix']) ? dict['ui.copyPrefix'] : 'Copied email: ';
        window.__i18nReadMore = (lang !== 'en' && dict['art.readMore']) ? dict['art.readMore'] : 'Read full research note +';
        window.__i18nShowLess = (lang !== 'en' && dict['art.showLess']) ? dict['art.showLess'] : 'Show less −';

        document.querySelectorAll('button[onclick^="toggleArticleText"]').forEach(function (btn) {
            var match = btn.getAttribute('onclick').match(/'([^']+)'/);
            if (match) {
                var target = document.getElementById(match[1]);
                var isHidden = target ? target.classList.contains('hidden') : true;
                btn.textContent = isHidden ? window.__i18nReadMore : window.__i18nShowLess;
            }
        });

        var root = document.documentElement;
        root.lang = lang;
        root.dir = lang === 'fa' ? 'rtl' : 'ltr';

        document.querySelectorAll('.lang-switch [data-lang]').forEach(function (btn) {
            btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
        });

        try { window.localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }
    }

    document.addEventListener('DOMContentLoaded', function () {
        document.querySelectorAll('.lang-switch [data-lang]').forEach(function (btn) {
            btn.addEventListener('click', function () { apply(btn.getAttribute('data-lang')); });
        });
        apply(initialLang());
    });
})();
