(()=>{
const strings={
 "What kind of website do you need and what should visitors be able to do?": [
  "Jakiej strony potrzebujesz i co mają na niej robić odwiedzający?",
  "Welche Website brauchst du und was sollen Besucher dort tun können?",
  "Який сайт потрібен і що відвідувачі мають на ньому робити?"
 ],
 "What do you need designed and where will you use it?": [
  "Co mam zaprojektować i gdzie to wykorzystasz?",
  "Was soll ich gestalten und wo möchtest du es einsetzen?",
  "Що потрібно розробити й де це використовуватиметься?"
 ],
 "Describe the game idea and the platform you have in mind.": [
  "Opisz pomysł na grę i docelową platformę.",
  "Beschreibe deine Spielidee und die gewünschte Plattform.",
  "Опишіть ідею гри та бажану платформу."
 ],
 "What should people experience or practise?": [
  "Czego użytkownicy mają doświadczyć lub co przećwiczyć?",
  "Was sollen die Nutzer erleben oder üben?",
  "Що користувачі мають відчути або відпрацювати?"
 ],
 "What should the part do? Do you have a model or sketch?": [
  "Do czego służy część? Masz już model lub szkic?",
  "Wofür ist das Teil gedacht? Gibt es ein Modell oder eine Skizze?",
  "Для чого потрібна деталь? Є модель або ескіз?"
 ],
 "Any preferences for size, cooling or noise levels?": [
  "Masz preferencje dotyczące rozmiaru, chłodzenia lub głośności?",
  "Gibt es Wünsche zu Größe, Kühlung oder Lautstärke?",
  "Чи є побажання щодо розміру, охолодження або рівня шуму?"
 ],
 "What is going wrong and when did it start?": [
  "Co nie działa i od kiedy?",
  "Was funktioniert nicht und seit wann?",
  "Що не працює і відколи?"
 ],
 "How can I help?": [
  "W czym mogę pomóc?",
  "Wie kann ich helfen?",
  "Чим можу допомогти?"
 ],
 "Budget": [
  "Budżet",
  "Budget",
  "Бюджет"
 ],
 "PC use": [
  "Zastosowanie PC",
  "Einsatzzweck",
  "Призначення ПК"
 ],
 "Case size": [
  "Rozmiar obudowy",
  "Gehäusegröße",
  "Розмір корпусу"
 ],
 "Compact / ITX": [
  "Kompaktowa / ITX",
  "Kompakt / ITX",
  "Компактний / ITX"
 ],
 "Mid tower": [
  "Średnia",
  "Midi-Tower",
  "Середній корпус"
 ],
 "Full tower": [
  "Duża",
  "Big-Tower",
  "Великий корпус"
 ],
 "Top priority": [
  "Priorytet",
  "Priorität",
  "Основний пріоритет"
 ],
 "Quiet operation": [
  "Cicha praca",
  "Leiser Betrieb",
  "Тиха робота"
 ],
 "Performance": [
  "Wydajność",
  "Leistung",
  "Продуктивність"
 ],
 "Value for money": [
  "Cena do wydajności",
  "Preis-Leistung",
  "Оптимальне співвідношення ціни та продуктивності"
 ],
 "Parts to keep": [
  "Części do zachowania",
  "Vorhandene Teile",
  "Компоненти для повторного використання"
 ],
 "Open to advice": [
  "Chętnie przyjmę sugestie",
  "Ich freue mich über Beratung",
  "Потрібна порада"
 ],
 "Skills and experience": [
  "Umiejętności i doświadczenie",
  "Kenntnisse und Erfahrung",
  "Навички та досвід"
 ],
 "I spent three weeks on placement at Imersifi. My background also includes hands-on experience in computer servicing.": [
  "Odbyłem trzytygodniowe praktyki w Imersifi. Mam też doświadczenie z praktyk w serwisie komputerowym.",
  "Ich habe ein dreiwöchiges Praktikum bei Imersifi absolviert und praktische Erfahrung im PC-Service gesammelt.",
  "Я пройшов тритижневе стажування в Imersifi. Також маю практичний досвід обслуговування комп'ютерів."
 ],
 "For PresenceLab I connected speech recognition, dialogue and avatar animation in Unity. I tested the final build directly on Meta Quest.": [
  "W PresenceLab połączyłem w Unity rozpoznawanie mowy, dialog i animację awatara. Gotową aplikację testowałem na Meta Quest.",
  "Für PresenceLab habe ich Spracherkennung, Dialog und Avataranimation in Unity verbunden und die Anwendung direkt auf Meta Quest getestet.",
  "У PresenceLab я поєднав розпізнавання мовлення, діалог і анімацію аватара в Unity. Фінальну версію я тестував безпосередньо на Meta Quest."
 ],
 "From idea to handover": [
  "Od pomysłu do przekazania projektu",
  "Von der Idee zur Übergabe",
  "Від ідеї до готового проєкту"
 ],
 "Start with one task. For a VR training demo, that might be picking up a tool and using it in the correct order.": [
  "Zacznijmy od jednego zadania. W szkoleniu VR może to być podniesienie narzędzia i wykonanie czynności we właściwej kolejności.",
  "Wir beginnen mit einer Aufgabe. Bei einem VR-Training könnte es darum gehen, ein Werkzeug aufzunehmen und die Arbeitsschritte in der richtigen Reihenfolge auszuführen.",
  "Почнімо з одного завдання. Наприклад, у демонстраційній VR-симуляції навчання це може бути використання інструмента з дотриманням правильної послідовності дій."
 ],
 "We agree on the scope, price and deliverables. You try the first version on the target device or check a test print before we refine the design.": [
  "Ustalamy zakres, cenę i to, co otrzymasz. Przed poprawkami sprawdzasz pierwszą wersję na docelowym urządzeniu lub oceniasz wydruk próbny.",
  "Wir vereinbaren Umfang, Preis und Lieferumfang. Vor der Überarbeitung testest du die erste Version auf dem Zielgerät oder prüfst einen Probedruck.",
  "Узгоджуємо обсяг роботи, ціну та очікуваний результат. Ви випробовуєте першу версію на цільовому пристрої або перевіряєте пробний друк, перш ніж ми вдосконалимо проєкт."
 ],
 "At handover, we check the result against the brief and go through the files or parts together.": [
  "Przy odbiorze wspólnie sprawdzamy zgodność z ustaleniami i przeglądamy pliki lub części.",
  "Bei der Übergabe prüfen wir gemeinsam das Ergebnis anhand der vereinbarten Anforderungen und gehen die Dateien oder Bauteile durch.",
  "Під час передачі перевіряємо результат за узгодженими вимогами та разом переглядаємо файли або деталі."
 ],
 "Building StarSky": [
  "Jak powstało StarSky",
  "Wie StarSky entstand",
  "Як створено StarSky"
 ],
 "A landscape that responds to movement, light and the device running it.": [
  "Krajobraz reagujący na ruch, światło i możliwości urządzenia.",
  "Eine Landschaft, die auf Bewegung, Licht und die Leistung des Geräts reagiert.",
  "Краєвид, що реагує на рух, освітлення та можливості пристрою."
 ],
 "View in cinema mode": [
  "Zobacz w trybie kinowym",
  "Im Kinomodus ansehen",
  "Переглянути в кінорежимі"
 ],
 "One scene, two moods": [
  "Jedna scena, dwa nastroje",
  "Eine Szene, zwei Stimmungen",
  "Одна сцена, два настрої"
 ],
 "The WebGL shader blends daylight into night. Reflections, fog and the aurora change with the light. Try switching modes while watching the water.": [
  "Shader WebGL płynnie przechodzi od dnia do nocy. Wraz ze światłem zmieniają się odbicia, mgła i zorza. Przy zmianie trybu spójrz na wodę.",
  "Der WebGL-Shader lässt den Tag in die Nacht übergehen. Reflexionen, Nebel und Polarlicht verändern sich mit dem Licht. Achte beim Umschalten auf das Wasser.",
  "Шейдер WebGL плавно змінює денне освітлення на нічне. Відблиски, туман і полярне сяйво змінюються разом зі світлом. Спробуйте перемкнути режим і поспостерігати за водою."
 ],
 "Keeping motion smooth": [
  "Płynność na telefonie",
  "Flüssige Bewegung",
  "Плавність руху"
 ],
 "Rendering every pixel on a high-resolution phone is expensive. The renderer measures frame rate over several seconds. It scales resolution down under load and restores it gradually after performance stabilises.": [
  "Renderowanie każdego piksela na ekranie telefonu o dużej rozdzielczości obciąża grafikę. Silnik mierzy płynność przez kilka sekund. Pod obciążeniem zmniejsza rozdzielczość i stopniowo ją przywraca, gdy wydajność się stabilizuje.",
  "Auf hochauflösenden Smartphones kostet jedes Pixel Rechenleistung. Der Renderer misst die Bildrate über mehrere Sekunden, senkt bei hoher Last die Auflösung und erhöht sie schrittweise, sobald die Leistung stabil ist.",
  "Обчислення кожного пікселя на телефоні з високою роздільною здатністю створює значне навантаження. Система вимірює частоту кадрів протягом кількох секунд, зменшує роздільну здатність під навантаженням і поступово відновлює її після стабілізації продуктивності."
 ],
 "Close": [
  "Zamknij",
  "Schließen",
  "Закрити"
 ],
 "Previous slide": [
  "Poprzedni slajd",
  "Vorherige Folie",
  "Попередній слайд"
 ],
 "Next slide": [
  "Następny slajd",
  "Nächste Folie",
  "Наступний слайд"
 ],
 "StarSky home": [
  "StarSky – start",
  "StarSky Startseite",
  "StarSky — головна"
 ],
 "Main navigation": [
  "Menu główne",
  "Hauptmenü",
  "Головна навігація"
 ],
 "Home": [
  "Start",
  "Start",
  "Головна"
 ],
 "Work": [
  "Projekty",
  "Projekte",
  "Роботи"
 ],
 "Services": [
  "Usługi",
  "Angebot",
  "Послуги"
 ],
 "About": [
  "O mnie",
  "Über mich",
  "Про мене"
 ],
 "Contact": [
  "Kontakt",
  "Kontakt",
  "Контакт"
 ],
 "Cinema mode": [
  "Tryb kinowy",
  "Kinomodus",
  "Кінорежим"
 ],
 "Exit cinema": [
  "Wyjdź z kina",
  "Kino verlassen",
  "Вийти з кінорежиму"
 ],
 "Enable tilt parallax": [
  "Włącz paralaksę ruchem telefonu",
  "Parallaxe durch Neigen aktivieren",
  "Увімкнути паралакс під час нахилу"
 ],
 "Night mode": [
  "Tryb nocny",
  "Nachtmodus",
  "Нічний режим"
 ],
 "Ambient sound": [
  "Dźwięki otoczenia",
  "Umgebungsgeräusche",
  "Звуки оточення"
 ],
 "XR Developer": [
  "Programista XR",
  "XR-Entwickler",
  "XR-розробник"
 ],
 "Selected work": [
  "Wybrane projekty",
  "Projektauswahl",
  "Вибрані роботи"
 ],
 "Rotate StarSky emblem": [
  "Obróć logo StarSky",
  "StarSky-Logo drehen",
  "Обертати емблему StarSky"
 ],
 "Drag to rotate": [
  "Przeciągnij, aby obrócić",
  "Zum Drehen ziehen",
  "Перетягніть, щоб обертати"
 ],
 "Work categories": [
  "Kategorie projektów",
  "Projektkategorien",
  "Категорії робіт"
 ],
 "Uni Work": [
  "Studia",
  "Studium",
  "Навчальні"
 ],
 "Hardware": [
  "Sprzęt",
  "Hardware",
  "Техніка"
 ],
 "Featured / MSc research": [
  "Wyróżniony projekt / Badanie magisterskie",
  "Im Fokus / Masterarbeit",
  "Обраний проєкт / Магістерське дослідження"
 ],
 "A standalone Meta Quest experience exploring authentic connection in immersive social environments. I built a virtual café where participants could speak naturally with an AI-driven avatar.": [
  "W wirtualnej kawiarni na Meta Quest uczestnicy rozmawiali głosowo z awatarem sterowanym przez AI. Badałem, czy w takiej rozmowie można poczuć autentyczną więź.",
  "Für Meta Quest habe ich ein virtuelles Café entwickelt, in dem Teilnehmende mit einem KI-Avatar sprechen konnten. Ich untersuchte, ob dabei ein Gefühl echter Verbundenheit entstehen kann.",
  "Автономний застосунок для Meta Quest, присвячений щирому спілкуванню в імерсивних соціальних середовищах. Я створив віртуальну кав'ярню, де учасники могли природно розмовляти з аватаром на основі ШІ."
 ],
 "Conversational AI": [
  "Konwersacyjna AI",
  "Dialog-KI",
  "Розмовний ШІ"
 ],
 "Explore PresenceLab": [
  "Poznaj PresenceLab",
  "PresenceLab entdecken",
  "Детальніше про PresenceLab"
 ],
 "Watch presentation": [
  "Obejrzyj prezentację",
  "Präsentation ansehen",
  "Переглянути презентацію"
 ],
 "All university work →": [
  "Wszystkie projekty ze studiów →",
  "Alle Studienprojekte →",
  "Усі навчальні проєкти →"
 ],
 "Hardware / Small form factor": [
  "Sprzęt / Kompaktowy PC",
  "Hardware / Kompakt-PC",
  "Техніка / Компактний ПК"
 ],
 "I built a compact workstation around a Ryzen 9 7950X, an RTX 4080 Super and a 240 mm liquid cooler.": [
  "Zbudowałem kompaktową stację roboczą z Ryzenem 9 7950X, RTX 4080 Super i chłodzeniem cieczą 240 mm.",
  "Ich habe eine kompakte Workstation mit Ryzen 9 7950X, RTX 4080 Super und einer 240-mm-Wasserkühlung gebaut.",
  "Я зібрав компактну робочу станцію з Ryzen 9 7950X, RTX 4080 Super та 240-мм системою рідинного охолодження."
 ],
 "I tuned the processor to run at 4.8 GHz at 1.05 V.": [
  "Ustawiłem procesor na 4,8 GHz przy 1,05 V.",
  "Die CPU habe ich auf 4,8 GHz bei 1,05 V eingestellt.",
  "Я налаштував процесор на частоту 4,8 ГГц і напругу 1,05 В."
 ],
 "Explore the build": [
  "Zobacz konfigurację",
  "Konfiguration ansehen",
  "Переглянути збірку"
 ],
 "PC builds & servicing →": [
  "Składanie i serwis PC →",
  "PC-Bau und Service →",
  "Збірка та обслуговування ПК →"
 ],
 "Previous project": [
  "Poprzedni projekt",
  "Vorheriges Projekt",
  "Попередній проєкт"
 ],
 "Next project": [
  "Następny projekt",
  "Nächstes Projekt",
  "Наступний проєкт"
 ],
 "Services →": [
  "Usługi →",
  "Angebot →",
  "Послуги →"
 ],
 "Freelance services": [
  "Usługi na zamówienie",
  "Freelance-Angebot",
  "Послуги на замовлення"
 ],
 "Available for project enquiries, from interactive digital experiences to custom hardware.": [
  "Tworzę strony, gry i symulacje, projektuję części do druku 3D i składam komputery.",
  "Ich entwickle Websites, Spiele und Simulationen, konstruiere Teile für den 3D-Druck und baue PCs.",
  "Відкритий до запитів щодо проєктів — від інтерактивних цифрових продуктів до індивідуальних збірок ПК."
 ],
 "Website development": [
  "Strony internetowe",
  "Webentwicklung",
  "Розробка сайтів"
 ],
 "Responsive sites, portfolios and interactive web experiences.": [
  "Responsywne strony, portfolio i interaktywne aplikacje internetowe.",
  "Responsive Websites, Portfolios und interaktive Webanwendungen.",
  "Адаптивні сайти, портфоліо та інтерактивні вебпроєкти."
 ],
 "XR & simulations": [
  "XR i symulacje",
  "XR und Simulationen",
  "XR і симуляції"
 ],
 "VR and AR prototypes, interactive training and simulation concepts.": [
  "Prototypy VR i AR, interaktywne szkolenia i koncepcje symulacji.",
  "VR- und AR-Prototypen, interaktive Schulungen und Simulationskonzepte.",
  "Прототипи VR та AR, інтерактивне навчання й концепції симуляцій."
 ],
 "Game development": [
  "Tworzenie gier",
  "Spieleentwicklung",
  "Розробка ігор"
 ],
 "Gameplay prototypes, interaction design and small game projects.": [
  "Prototypy rozgrywki, projektowanie interakcji i małe gry.",
  "Gameplay-Prototypen, Interaktionsdesign und kleinere Spiele.",
  "Прототипи ігрової механіки, дизайн взаємодії та невеликі ігрові проєкти."
 ],
 "3D design & printing": [
  "Projektowanie i druk 3D",
  "3D-Konstruktion und Druck",
  "3D-моделювання та друк"
 ],
 "Custom parts, printable designs and small physical prototypes.": [
  "Części na wymiar, modele do druku i drobne prototypy.",
  "Maßteile, druckbare Modelle und kleine Prototypen.",
  "Індивідуальні деталі, моделі для друку та невеликі фізичні прототипи."
 ],
 "Custom PC builds": [
  "Składanie komputerów",
  "PC nach Maß",
  "Збірка ПК на замовлення"
 ],
 "Component selection, compact builds, assembly and configuration.": [
  "Dobór podzespołów, kompaktowe zestawy, montaż i konfiguracja.",
  "Komponentenauswahl, kompakte Systeme, Montage und Konfiguration.",
  "Підбір компонентів, компактні збірки, монтаж і налаштування."
 ],
 "PC servicing": [
  "Serwis PC",
  "PC-Service",
  "Обслуговування ПК"
 ],
 "Diagnostics, maintenance, cooling and hardware upgrades.": [
  "Diagnostyka, konserwacja, chłodzenie i modernizacja sprzętu.",
  "Diagnose, Wartung, Kühlung und Aufrüstung.",
  "Діагностика, обслуговування, охолодження та модернізація."
 ],
 "Scope, availability and pricing are agreed for each request. Hardware and printing arrangements depend on location.": [
  "Zakres, termin i cenę ustalam indywidualnie. Możliwość realizacji usług sprzętowych i druku zależy od lokalizacji.",
  "Umfang, Termin und Preis vereinbaren wir individuell. Hardware- und Druckaufträge hängen vom Standort ab.",
  "Обсяг робіт, доступність і вартість узгоджуються індивідуально. Можливість виконання робіт із технікою та друком залежить від місця виконання замовлення."
 ],
 "XR Developer / EU & UK": [
  "Programista XR / UE i Wielka Brytania",
  "XR-Entwickler / EU und UK",
  "XR-розробник / ЄС і Велика Британія"
 ],
 "I develop interactive experiences, with a focus on XR and how people communicate inside virtual environments. My latest VR project,": [
  "Tworzę interaktywne aplikacje XR. Szczególnie interesuje mnie komunikacja w wirtualnych środowiskach. Mój ostatni projekt VR,",
  "Ich entwickle interaktive XR-Anwendungen. Mich interessiert, wie Menschen in virtuellen Welten kommunizieren. Mein jüngstes VR-Projekt,",
  "Я розробляю інтерактивні продукти, зосереджуючись на XR і спілкуванні людей у віртуальних середовищах. Мій останній VR-проєкт,"
 ],
 ", started with a question about human connection.": [
  ", zaczął się od pytania o to, jak ludzie nawiązują więź.",
  ", entstand aus einer Frage nach menschlicher Verbundenheit.",
  ", почався з питання про людські взаємини."
 ],
 "Get in touch →": [
  "Napisz do mnie →",
  "Kontakt aufnehmen →",
  "Зв'язатися →"
 ],
 "View services": [
  "Zobacz usługi",
  "Angebot ansehen",
  "Переглянути послуги"
 ],
 "StarSky Productions / EU & UK": [
  "StarSky Productions / UE i Wielka Brytania",
  "StarSky Productions / EU und UK",
  "StarSky Productions / ЄС і Велика Британія"
 ],
 "Get in touch": [
  "Napisz do mnie",
  "Kontakt aufnehmen",
  "Зв'язатися"
 ],
 "Copy": [
  "Kopiuj",
  "Kopieren",
  "Копіювати"
 ],
 "What are you interested in?": [
  "Czego potrzebujesz?",
  "Worum geht es?",
  "Що вас цікавить?"
 ],
 "General enquiry": [
  "Pytanie ogólne",
  "Allgemeine Anfrage",
  "Загальний запит"
 ],
 "Your message": [
  "Twoja wiadomość",
  "Deine Nachricht",
  "Ваше повідомлення"
 ],
 "Tell me about your project, requirements or PC issue.": [
  "Opisz projekt, wymagania lub problem z komputerem.",
  "Beschreibe dein Projekt, deine Anforderungen oder dein PC-Problem.",
  "Розкажіть про ваш проєкт, вимоги або проблему з ПК."
 ],
 "Open email draft ↗": [
  "Otwórz szkic e-maila ↗",
  "E-Mail-Entwurf öffnen ↗",
  "Відкрити чернетку листа ↗"
 ],
 "Review and send the draft in your email app.": [
  "Sprawdź i wyślij wiadomość w swojej aplikacji pocztowej.",
  "Prüfe und sende die Nachricht in deiner E-Mail-App.",
  "Перевірте та надішліть чернетку у своїй поштовій програмі."
 ],
 "Back to work": [
  "Wróć do projektów",
  "Zurück zu Projekten",
  "До портфоліо"
 ],
 "Portfolio / University work": [
  "Portfolio / Studia",
  "Portfolio / Studium",
  "Портфоліо / Навчальні роботи"
 ],
 "University work": [
  "Projekty ze studiów",
  "Studienprojekte",
  "Навчальні роботи"
 ],
 "Academic research, interactive experiences and early prototypes.": [
  "Badania, interaktywne aplikacje i pierwsze prototypy.",
  "Forschung, interaktive Anwendungen und frühe Prototypen.",
  "Академічні дослідження, інтерактивні застосунки та ранні прототипи."
 ],
 "Selected projects from my university studies. Further case studies will be added as I revisit and document earlier work.": [
  "Wybór prac ze studiów. Kolejne opisy pojawią się, gdy wrócę do starszych projektów i je udokumentuję.",
  "Eine Auswahl aus meinem Studium. Weitere Projekte dokumentiere ich, wenn ich sie wieder aufgreife.",
  "Вибрані проєкти, створені під час навчання в університеті. Нові описи з'являтимуться в міру оновлення та документування попередніх робіт."
 ],
 "From Swipe to Presence. A standalone Meta Quest experience exploring authentic connection in immersive social environments through natural conversations with an AI-driven avatar.": [
  "From Swipe to Presence. Projekt na Meta Quest, w którym badałem poczucie więzi podczas rozmowy z awatarem AI.",
  "From Swipe to Presence. Eine Anwendung für Meta Quest, mit der ich Verbundenheit im Gespräch mit einem KI-Avatar untersucht habe.",
  "From Swipe to Presence. Автономний застосунок для Meta Quest, що досліджує щире спілкування в імерсивних соціальних середовищах через природні розмови з аватаром на основі ШІ."
 ],
 "Explore the case study": [
  "Zobacz opis projektu",
  "Projekt ansehen",
  "Переглянути опис проєкту"
 ],
 "Watch presentation ↗": [
  "Obejrzyj prezentację ↗",
  "Präsentation ansehen ↗",
  "Переглянути презентацію ↗"
 ],
 "Academic project archive": [
  "Archiwum projektów",
  "Projektarchiv",
  "Архів навчальних проєктів"
 ],
 "University projects awaiting expanded documentation.": [
  "Projekty ze studiów, których opisy planuję rozwinąć.",
  "Studienprojekte, die ich noch ausführlicher dokumentieren möchte.",
  "Навчальні проєкти, для яких ще готується докладніша документація."
 ],
 "Team project at Swansea University": [
  "Projekt zespołowy na Swansea University",
  "Teamprojekt an der Swansea University",
  "Командний проєкт у Swansea University"
 ],
 "A compact liquid-cooled workstation built around a Ryzen 9 7950X and an RTX 4080 Super.": [
  "Kompaktowa stacja robocza chłodzona cieczą, z procesorem Ryzen 9 7950X i kartą RTX 4080 Super.",
  "Kompakte, wassergekühlte Workstation mit Ryzen 9 7950X und RTX 4080 Super.",
  "Компактна робоча станція з рідинним охолодженням, Ryzen 9 7950X та RTX 4080 Super."
 ],
 "Cooling and tuning": [
  "Chłodzenie i ustawienia",
  "Kühlung und Abstimmung",
  "Охолодження та налаштування"
 ],
 "I paired a Cooler Master Atmos 240 with a SilverStone Air Slimmer 120 and a Phanteks T30. I set the CPU to 4.8 GHz at 1.05 V on this build.": [
  "Z chłodzeniem Cooler Master Atmos 240 połączyłem wentylatory SilverStone Air Slimmer 120 i Phanteks T30. Procesor ustawiłem na 4,8 GHz przy 1,05 V.",
  "Den Cooler Master Atmos 240 habe ich mit einem SilverStone Air Slimmer 120 und einem Phanteks T30 kombiniert. Die CPU läuft in diesem System mit 4,8 GHz bei 1,05 V.",
  "Я поєднав Cooler Master Atmos 240 із вентиляторами SilverStone Air Slimmer 120 та Phanteks T30. У цій збірці процесор налаштовано на 4,8 ГГц і напругу 1,05 В."
 ],
 "Memory": [
  "Pamięć RAM",
  "Arbeitsspeicher",
  "Оперативна пам'ять"
 ],
 "Storage": [
  "Dyski",
  "Laufwerke",
  "Накопичувачі"
 ],
 "Custom PC builds & servicing": [
  "Składanie i serwis komputerów",
  "PC-Bau und Service",
  "Збірка та обслуговування ПК"
 ],
 "Interested in a compact workstation, a gaming PC or upgrades to an existing machine? Get in touch to discuss requirements, budget and availability.": [
  "Planujesz stację roboczą, komputer do gier lub modernizację? Napisz, by omówić wymagania, budżet i termin.",
  "Planst du eine Workstation, einen Gaming-PC oder ein Upgrade? Schreib mir, um Anforderungen, Budget und Termin zu besprechen.",
  "Цікавить компактна робоча станція, ігровий ПК або модернізація наявного комп'ютера? Зв'яжіться зі мною, щоб обговорити вимоги, бюджет і доступність."
 ],
 "Discuss a custom build": [
  "Omów konfigurację",
  "PC planen",
  "Обговорити збірку"
 ],
 "Enquire about servicing →": [
  "Zapytaj o serwis →",
  "Service anfragen →",
  "Запит щодо обслуговування →"
 ],
 "Exploring Authentic Connection in Immersive Social Platforms": [
  "Autentyczna więź na immersyjnych platformach społecznościowych",
  "Echte Verbundenheit auf immersiven sozialen Plattformen",
  "Дослідження щирого спілкування на імерсивних соціальних платформах"
 ],
 "A standalone Meta Quest research prototype that investigates whether conversational interaction in an immersive environment can feel comfortable, responsive and socially present.": [
  "W prototypie na Meta Quest badałem, czy rozmowa w VR może dawać poczucie swobody, wzajemnej reakcji i obecności drugiej osoby.",
  "Mit diesem eigenständigen Prototyp für Meta Quest untersuchte ich, ob Gespräche in VR angenehm wirken und das Gefühl von Austausch und sozialer Präsenz vermitteln.",
  "Автономний дослідницький прототип для Meta Quest, що вивчає, чи може розмова в імерсивному середовищі бути комфортною, взаємною та створювати відчуття соціальної присутності."
 ],
 "Watch project presentation": [
  "Obejrzyj prezentację projektu",
  "Projektpräsentation ansehen",
  "Переглянути презентацію проєкту"
 ],
 "Developer": [
  "Autor",
  "Entwickler",
  "Розробник"
 ],
 "Research": [
  "Badania",
  "Forschung",
  "Дослідження"
 ],
 "Platform": [
  "Platforma",
  "Plattform",
  "Платформа"
 ],
 "Engine": [
  "Silnik",
  "Engine",
  "Рушій"
 ],
 "Case study": [
  "Opis projektu",
  "Fallstudie",
  "Опис проєкту"
 ],
 "Experience": [
  "Rozmowa",
  "Erlebnis",
  "Досвід"
 ],
 "Voice pipeline": [
  "Obsługa głosu",
  "Sprachverarbeitung",
  "Обробка голосу"
 ],
 "Findings": [
  "Wyniki",
  "Ergebnisse",
  "Результати"
 ],
 "Experience design": [
  "Projekt interakcji",
  "Interaktionsdesign",
  "Дизайн взаємодії"
 ],
 "A conversation in a virtual café": [
  "Rozmowa w wirtualnej kawiarni",
  "Ein Gespräch im virtuellen Café",
  "Розмова у віртуальній кав'ярні"
 ],
 "Participants selected one of three avatars and joined a seated conversation lasting up to 4 minutes 30 seconds. The experience was designed around natural speech, ambient audio, a visible timer and clear conversation-state feedback.": [
  "Uczestnicy wybierali jednego z trzech awatarów i rozmawiali na siedząco do 4 minut i 30 sekund. Mogli mówić swobodnie, słyszeli odgłosy kawiarni i widzieli licznik czasu oraz stan rozmowy.",
  "Die Teilnehmenden wählten einen von drei Avataren und sprachen im Sitzen bis zu 4 Minuten und 30 Sekunden mit ihm. Sie konnten frei sprechen, hörten Cafégeräusche und sahen die verbleibende Zeit und den Gesprächsstatus.",
  "Учасники обирали одного з трьох аватарів і спілкувалися сидячи протягом не більше ніж 4 хвилин 30 секунд. В основі застосунку — природне мовлення, звуки оточення, видимий таймер та зрозуміла індикація стану розмови."
 ],
 "English and Polish onboarding": [
  "Wprowadzenie po polsku i angielsku",
  "Einführung auf Englisch und Polnisch",
  "Вступні інструкції англійською та польською"
 ],
 "Three selectable avatars with individual voices and greetings": [
  "Trzy awatary z różnymi głosami i powitaniami",
  "Drei Avatare mit eigenen Stimmen und Begrüßungen",
  "Три аватари на вибір із власними голосами та привітаннями"
 ],
 "Controller interaction used in the study, with hand tracking also implemented": [
  "W badaniu użyto kontrolerów. Zaimplementowałem też śledzenie dłoni.",
  "In der Studie kamen Controller zum Einsatz. Handtracking war ebenfalls implementiert.",
  "Під час дослідження використовували контролери, також було реалізовано відстеження рук"
 ],
 "Early exit and session reset": [
  "Wcześniejsze wyjście i reset sesji",
  "Vorzeitiger Ausstieg und Zurücksetzen der Sitzung",
  "Дострокове завершення та скидання сеансу"
 ],
 "Implementation": [
  "Realizacja",
  "Umsetzung",
  "Реалізація"
 ],
 "Built for standalone VR": [
  "VR bez komputera",
  "VR ohne PC",
  "Створено для автономного VR"
 ],
 "I developed the prototype in C# using Unity, OpenXR and selected Meta XR SDK components. The final Android APK ran on Meta Quest without PC streaming.": [
  "Prototyp napisałem w C# w Unity, korzystając z OpenXR i wybranych komponentów Meta XR SDK. Finalny plik APK działał bezpośrednio na Meta Quest.",
  "Ich entwickelte den Prototyp in C# mit Unity, OpenXR und ausgewählten Komponenten des Meta XR SDK. Die Android-APK lief direkt auf Meta Quest ohne PC-Streaming.",
  "Я розробив прототип на C# з Unity, OpenXR і окремими компонентами Meta XR SDK. Фінальна версія APK для Android працювала на Meta Quest без трансляції з ПК."
 ],
 "Short-term conversational context, reset between sessions": [
  "Krótka pamięć rozmowy czyszczona po każdej sesji",
  "Kurzzeitkontext, der nach jeder Sitzung gelöscht wird",
  "Короткочасний контекст розмови, який скидається між сеансами"
 ],
 "Real-time avatar speech and lip synchronisation": [
  "Mowa awatara i synchronizacja ruchu ust w czasie rzeczywistym",
  "Sprachausgabe und Lippensynchronisation in Echtzeit",
  "Мовлення аватара та синхронізація рухів губ у реальному часі"
 ],
 "Fixed render scale after dynamic resolution caused visual instability during head movement": [
  "Stała skala renderowania, bo dynamiczna rozdzielczość powodowała niestabilność obrazu przy ruchach głowy",
  "Feste Render-Skalierung, da die dynamische Auflösung bei Kopfbewegungen zu Bildinstabilität führte",
  "Фіксований масштаб рендерингу після того, як динамічна роздільна здатність спричинила нестабільність зображення при рухах голови"
 ],
 "Technical architecture": [
  "Architektura systemu",
  "Systemarchitektur",
  "Технічна архітектура"
 ],
 "The voice interaction pipeline": [
  "Od głosu uczestnika do reakcji awatara",
  "Vom Mikrofon zur Antwort des Avatars",
  "Послідовність обробки голосової взаємодії"
 ],
 "Capture": [
  "Nagranie",
  "Aufnahme",
  "Запис"
 ],
 "Quest microphone / custom VAD": [
  "Mikrofon Quest / własny VAD",
  "Quest-Mikrofon / eigene Spracherkennung (VAD)",
  "Мікрофон Quest / власний VAD"
 ],
 "Transcribe": [
  "Transkrypcja",
  "Transkription",
  "Розпізнавання"
 ],
 "Respond": [
  "Odpowiedź",
  "Antwort",
  "Відповідь"
 ],
 "Synthesise": [
  "Synteza",
  "Sprachsynthese",
  "Синтез"
 ],
 "Animate": [
  "Animacja",
  "Animation",
  "Анімація"
 ],
 "Avatar audio / OVR LipSync": [
  "Głos awatara / OVR LipSync",
  "Avatarstimme / OVR LipSync",
  "Звук аватара / OVR LipSync"
 ],
 "Microphone capture is blocked while the avatar speaks. Listening, Processing and Speaking feedback communicates the current system state.": [
  "Gdy awatar mówi, mikrofon jest zablokowany. Wskaźnik pokazuje, czy system słucha, przetwarza wypowiedź czy odpowiada.",
  "Während der Avatar spricht, ist das Mikrofon gesperrt. Eine Anzeige zeigt, ob das System zuhört, die Eingabe verarbeitet oder spricht.",
  "Запис із мікрофона блокується, коли аватар говорить. Індикація «Слухає», «Обробляє» та «Говорить» показує поточний стан системи."
 ],
 "Exploratory evaluation": [
  "Badanie wstępne",
  "Explorative Auswertung",
  "Пошукове дослідження"
 ],
 "How did the conversation feel?": [
  "Jak uczestnicy odebrali rozmowę?",
  "Wie fühlte sich das Gespräch an?",
  "Якою здавалася розмова?"
 ],
 "The research included two separate, anonymous questionnaires: a general survey (19 respondents) and a post-session VR questionnaire (5 participants). The two groups were surveyed separately. The figures below come from the five people who tried the café.": [
  "Przeprowadziłem dwie osobne anonimowe ankiety. W ogólnej wzięło udział 19 osób, a po sesji VR odpowiedziało 5 osób. Poniższe wyniki dotyczą tylko pięciu osób, które odwiedziły kawiarnię.",
  "Es gab zwei getrennte anonyme Befragungen. 19 Personen nahmen an der allgemeinen Umfrage teil und 5 beantworteten den Fragebogen nach der VR-Sitzung. Die folgenden Ergebnisse beziehen sich nur auf diese fünf Personen.",
  "Дослідження включало дві окремі анонімні анкети: загальне опитування (19 респондентів) та опитування після VR-сеансу (5 учасників). Групи опитували окремо. Наведені нижче показники стосуються п'яти людей, які відвідали віртуальну кав'ярню."
 ],
 "Felt the interaction was mutually responsive": [
  "miało poczucie, że obie strony reagują na siebie",
  "empfanden den Austausch als wechselseitig",
  "Відчули взаємну реакцію під час спілкування"
 ],
 "Agreed it felt natural and emotionally genuine": [
  "uznało rozmowę za naturalną i emocjonalnie szczerą",
  "empfanden das Gespräch als natürlich und emotional authentisch",
  "Визнали розмову природною та емоційно щирою"
 ],
 "Reported a sense of genuine presence": [
  "odczuło rzeczywistą obecność rozmówcy",
  "spürten echte Präsenz",
  "Відчули справжню присутність співрозмовника"
 ],
 "Expected a stronger connection with a real human": [
  "spodziewało się silniejszej więzi z człowiekiem",
  "erwarteten eine stärkere Verbindung zu einem Menschen",
  "Очікували сильнішого зв'язку з реальною людиною"
 ],
 "These are exploratory, self-reported findings from a small sample. They do not establish superiority over existing platforms or demonstrate human-to-human interaction outcomes.": [
  "To subiektywne oceny małej grupy. Nie dowodzą przewagi nad innymi platformami ani nie mówią, jak przebiegłaby rozmowa dwóch osób.",
  "Diese subjektiven Einschätzungen einer kleinen Gruppe belegen weder eine Überlegenheit gegenüber anderen Plattformen noch die Wirkung eines Gesprächs zwischen Menschen.",
  "Це попередні результати самооцінки невеликої вибірки. Вони не доводять переваги над наявними платформами та не показують результатів взаємодії між двома людьми."
 ],
 "Project scope": [
  "Zakres projektu",
  "Projektumfang",
  "Обсяг проєкту"
 ],
 "Where the evidence stops": [
  "Granice wniosków",
  "Grenzen der Aussagekraft",
  "Обмеження доказів"
 ],
 "Four participants described the conversation as natural, yet all five expected a stronger connection with a person. A useful next test would pair two people in the same café and compare their experiences with the avatar sessions. The implementation uses third-party avatar, animation and environment assets alongside the project's own interaction and voice systems.": [
  "Cztery osoby uznały rozmowę za naturalną, a wszystkie pięć spodziewało się silniejszej więzi z człowiekiem. W kolejnym badaniu warto porównać sesje z awatarem z rozmową dwóch osób w tej samej kawiarni. Własne systemy interakcji i głosu połączyłem z gotowymi awatarami, animacjami i otoczeniem.",
  "Vier Personen empfanden das Gespräch als natürlich. Alle fünf erwarteten eine stärkere Verbindung zu einem Menschen. Ein nächster Test könnte Gespräche zwischen zwei Menschen im selben Café mit den Avatar-Sitzungen vergleichen. Für Avatare, Animationen und Umgebung nutzte ich externe Inhalte, die ich mit eigenen Interaktions- und Sprachsystemen kombinierte.",
  "Четверо учасників назвали розмову природною, а всі п'ятеро очікували сильнішого зв'язку з людиною. Доцільним наступним дослідженням було б спілкування двох людей у цій самій кав'ярні та порівняння їхнього досвіду із сеансами з аватаром. У реалізації використано сторонні моделі аватарів, анімації та елементи середовища разом із власними системами взаємодії й голосової обробки."
 ],
 "Stack: Unity, C#, OpenXR, Meta XR SDK, Ready Player Me, Whisper, GPT-4o-mini, OpenAI TTS and OVR LipSync.": [
  "Technologie: Unity, C#, OpenXR, Meta XR SDK, Ready Player Me, Whisper, GPT-4o-mini, OpenAI TTS i OVR LipSync.",
  "Technologien: Unity, C#, OpenXR, Meta XR SDK, Ready Player Me, Whisper, GPT-4o-mini, OpenAI TTS und OVR LipSync.",
  "Технології: Unity, C#, OpenXR, Meta XR SDK, Ready Player Me, Whisper, GPT-4o-mini, OpenAI TTS та OVR LipSync."
 ],
 "Language": [
  "Język",
  "Sprache",
  "Мова"
 ],
 "PC workshop": [
  "Pracownia PC",
  "PC-Werkstatt",
  "Майстерня ПК"
 ],
 "Digital & 3D projects": [
  "Projekty cyfrowe i druk 3D",
  "Digitale Projekte und 3D-Druck",
  "Цифрові та 3D-проєкти"
 ],
 "Budget (optional)": [
  "Budżet (opcjonalnie)",
  "Budget (optional)",
  "Бюджет (необов'язково)"
 ],
 "PC use (optional)": [
  "Zastosowanie PC (opcjonalnie)",
  "Einsatzzweck (optional)",
  "Призначення ПК (необов'язково)"
 ],
 "Gaming, VR, CAD...": [
  "Gry, VR, CAD...",
  "Gaming, VR, CAD...",
  "Ігри, VR, CAD..."
 ],
 "Back to services": [
  "Wróć do usług",
  "Zum Angebot",
  "До послуг"
 ],
 "Request a quote ↗": [
  "Poproś o wycenę ↗",
  "Angebot anfragen ↗",
  "Запитати вартість ↗"
 ],
 "Tell me what you want to make and who will use it.": [
  "Opisz, co chcesz stworzyć i dla kogo.",
  "Was möchtest du entwickeln und für wen?",
  "Розкажіть, що ви хочете створити та хто цим користуватиметься."
 ],
 "Share your page list, content and any reference sites.": [
  "Podaj listę podstron, dostępne treści i przykłady stron.",
  "Schick mir die Seitenstruktur, vorhandene Inhalte und Beispielseiten.",
  "Надайте перелік сторінок, вміст і приклади сайтів."
 ],
 "Include the target headset and the task you want to simulate.": [
  "Podaj model gogli i opisz zadanie do symulacji.",
  "Nenne das Headset und die Aufgabe, die du simulieren möchtest.",
  "Вкажіть цільову VR-гарнітуру та завдання, яке потрібно змоделювати."
 ],
 "Describe the core mechanic and the target platform.": [
  "Opisz główną mechanikę i podaj platformę docelową.",
  "Beschreibe die zentrale Spielmechanik und die Zielplattform.",
  "Опишіть основну ігрову механіку та цільову платформу."
 ],
 "Include dimensions, intended use and any existing model.": [
  "Podaj wymiary, zastosowanie i dołącz model, jeśli go masz.",
  "Gib Maße und Einsatzzweck an und füge ein vorhandenes Modell bei.",
  "Вкажіть розміри, призначення та надайте наявну модель, якщо вона є."
 ],
 "Custom builds, upgrades and diagnostics.": [
  "Składanie, modernizacja i diagnostyka komputerów.",
  "Individuelle PCs, Aufrüstung und Diagnose.",
  "Індивідуальні збірки, модернізація та діагностика."
 ],
 "Include your budget, target resolution, preferred size and parts to reuse.": [
  "Podaj budżet, rozdzielczość ekranu, rozmiar obudowy i części do ponownego użycia.",
  "Nenne Budget, Bildschirmauflösung, Gehäusegröße und Teile, die du weiterverwenden möchtest.",
  "Вкажіть бюджет, цільову роздільну здатність, бажаний розмір та компоненти для повторного використання."
 ],
 "Describe the symptoms, current components and recent changes.": [
  "Opisz objawy, podzespoły i ostatnie zmiany.",
  "Beschreibe Symptome, verbaute Teile und letzte Änderungen.",
  "Опишіть проблему, наявні компоненти та останні зміни."
 ],
 "Gallery": [
  "Galeria",
  "Galerie",
  "Галерея"
 ],
 "Inside the café": [
  "W kawiarni",
  "Im Café",
  "Усередині кав'ярні"
 ],
 "Language and avatar selection": [
  "Wybór języka i awatara",
  "Sprach- und Avatarauswahl",
  "Вибір мови та аватара"
 ],
 "The virtual café": [
  "Wirtualna kawiarnia",
  "Das virtuelle Café",
  "Віртуальна кав'ярня"
 ],
 "Speech and facial animation": [
  "Mowa i mimika",
  "Sprache und Mimik",
  "Мовлення та анімація обличчя"
 ],
 "Conversation from the headset": [
  "Widok rozmowy w goglach",
  "Gespräch aus Sicht der Teilnehmenden",
  "Розмова з погляду користувача гарнітури"
 ],
 "Copied": [
  "Skopiowano",
  "Kopiert",
  "Скопійовано"
 ],
 "Selected": [
  "Zaznaczono",
  "Markiert",
  "Виділено"
 ],
 "Mute spatial audio": [
  "Wycisz dźwięk przestrzenny",
  "Raumklang stummschalten",
  "Вимкнути просторовий звук"
 ],
 "Enable spatial audio": [
  "Włącz dźwięk przestrzenny",
  "Raumklang aktivieren",
  "Увімкнути просторовий звук"
 ],
 "Sound unavailable. Tap to retry": [
  "Brak dźwięku. Dotknij, by ponowić",
  "Ton nicht verfügbar. Zum Wiederholen tippen",
  "Звук недоступний. Натисніть, щоб повторити"
 ],
 "Tilt parallax ready; tap if permission is needed": [
  "Paralaksa gotowa. Dotknij, by zezwolić",
  "Parallaxe bereit. Für Zugriff tippen",
  "Паралакс готовий. Натисніть, якщо потрібен дозвіл"
 ],
 "Disable tilt parallax": [
  "Wyłącz paralaksę",
  "Parallaxe deaktivieren",
  "Вимкнути паралакс під час нахилу"
 ],
 "Tilt permission denied": [
  "Odmowa dostępu do czujników",
  "Sensorzugriff verweigert",
  "Доступ до датчиків заборонено"
 ],
 "Waiting for motion sensors": [
  "Czekam na czujniki",
  "Warten auf Sensoren",
  "Очікування даних від датчиків"
 ],
 "Motion unavailable; tap to retry": [
  "Brak odczytu. Dotknij, by ponowić",
  "Keine Sensordaten. Zum Wiederholen tippen",
  "Дані руху недоступні. Натисніть, щоб повторити"
 ],
 "Tilt permission unavailable": [
  "Brak dostępu do czujników",
  "Sensorzugriff nicht verfügbar",
  "Доступ до датчиків недоступний"
 ],
 "Swipe sideways to rotate; swipe vertically to scroll": [
  "Przesuń w bok, by obrócić, lub pionowo, by przewinąć",
  "Seitlich drehen, vertikal scrollen",
  "Проведіть убік, щоб обертати, або вгору чи вниз, щоб прокручувати"
 ],
 "PC workshop | StarSky Productions": [
  "Pracownia PC | StarSky Productions",
  "PC-Werkstatt | StarSky Productions",
  "Майстерня ПК | StarSky Productions"
 ],
 "Digital & 3D projects | StarSky Productions": [
  "Projekty cyfrowe i druk 3D | StarSky Productions",
  "Digitale Projekte und 3D-Druck | StarSky Productions",
  "Цифрові та 3D-проєкти | StarSky Productions"
 ],
 "University Work | StarSky Productions": [
  "Projekty ze studiów | StarSky Productions",
  "Studienprojekte | StarSky Productions",
  "Навчальні роботи | StarSky Productions"
 ],
 "Portfolio": [
  "Portfolio",
  "Portfolio",
  "Портфоліо"
 ],
 "Building StarSky | StarSky Productions": [
  "Jak powstało StarSky | StarSky Productions",
  "Wie StarSky entstand | StarSky Productions",
  "Як створено StarSky | StarSky Productions"
 ],
 "MSc Virtual Reality": [
  "MSc Virtual Reality",
  "MSc Virtual Reality",
  "Магістр віртуальної реальності"
 ],
 "BSc Computer Graphics and Games": [
  "BSc Computer Graphics and Games",
  "BSc Computer Graphics and Games",
  "Бакалавр комп’ютерної графіки та ігор"
 ],
 "PresenceLab / MSc Virtual Reality, 2026": [
  "PresenceLab / MSc Virtual Reality, 2026",
  "PresenceLab / MSc Virtual Reality, 2026",
  "PresenceLab / Магістерське дослідження VR, 2026"
 ],
 "You can write in English, Polish, German or Ukrainian. I speak English and Polish.": [
  "Możesz napisać po angielsku, polsku, niemiecku lub ukraińsku. Rozmawiam po angielsku i polsku.",
  "Du kannst mir auf Englisch, Polnisch, Deutsch oder Ukrainisch schreiben. Ich spreche Englisch und Polnisch.",
  "Ви можете написати англійською, польською, німецькою або українською. Я розмовляю англійською та польською."
 ],
 "Graphic design & branding": [
  "Grafika i identyfikacja wizualna",
  "Grafikdesign und Markenauftritt",
  "Графічний дизайн та айдентика"
 ],
 "Logos, banners, brand colour palettes and product graphics.": [
  "Logotypy, banery, palety kolorystyczne marek i grafiki produktowe.",
  "Logos, Banner, Markenfarbpaletten und Produktgrafiken.",
  "Логотипи, банери, фірмові палітри кольорів та графіка для продуктів."
 ],
 "Visual identities, logos, brand colour palettes, banners, promotional materials and product visuals for digital and print use.": [
  "Identyfikacja wizualna, logotypy, palety kolorystyczne, banery, materiały promocyjne i grafiki produktowe do internetu i druku.",
  "Visuelle Identitäten, Logos, Markenfarbpaletten, Banner, Werbematerialien und Produktgrafiken für digitale und gedruckte Medien.",
  "Візуальна айдентика, логотипи, фірмові палітри кольорів, банери, рекламні матеріали й графіка для продуктів у цифровому та друкованому форматах."
 ],
 "Share your brand name, target audience, preferred style and the formats you need.": [
  "Podaj nazwę marki, grupę odbiorców, preferowany styl i potrzebne formaty.",
  "Nenne deinen Markennamen, die Zielgruppe, den gewünschten Stil und die benötigten Formate.",
  "Вкажіть назву бренду, цільову аудиторію, бажаний стиль і потрібні формати."
 ],
 "Alongside XR, I work on web experiences, graphic design and visual identities, design parts for 3D printing and build compact PCs.": [
  "Poza XR tworzę strony internetowe, grafikę i identyfikację wizualną, projektuję części do druku 3D oraz składam kompaktowe komputery.",
  "Neben XR entwickle ich Web-Erlebnisse, gestalte Grafiken und visuelle Identitäten, konstruiere 3D-Druckteile und baue kompakte PCs.",
  "Окрім XR, я створюю вебпроєкти, графічний дизайн і візуальну айдентику, моделюю деталі для 3D-друку та збираю компактні ПК."
 ],
 "Switch to day mode": [
  "Przełącz na dzień",
  "Zum Tagmodus wechseln",
  "Перемкнути на денний режим"
 ],
 "Switch to night mode": [
  "Przełącz na noc",
  "Zum Nachtmodus wechseln",
  "Перемкнути на нічний режим"
 ],
 "Headset or platform": [
  "Gogle lub platforma",
  "Headset oder Plattform",
  "Гарнітура або платформа"
 ],
 "Task to simulate": [
  "Zadanie do symulacji",
  "Aufgabe in der Simulation",
  "Завдання для симуляції"
 ],
 "Website type": [
  "Rodzaj strony",
  "Art der Website",
  "Тип сайту"
 ],
 "Approximate page count": [
  "Liczba podstron",
  "Ungefähre Seitenzahl",
  "Кількість сторінок"
 ],
 "Design or asset": [
  "Rodzaj grafiki",
  "Art der Grafik",
  "Вид графіки"
 ],
 "Formats and dimensions": [
  "Formaty i wymiary",
  "Formate und Maße",
  "Формати й розміри"
 ],
 "Target platform": [
  "Platforma docelowa",
  "Zielplattform",
  "Цільова платформа"
 ],
 "Game concept or scope": [
  "Pomysł na grę lub zakres",
  "Spielidee oder Umfang",
  "Ідея гри або обсяг"
 ],
 "Dimensions and material": [
  "Wymiary i materiał",
  "Maße und Material",
  "Розміри й матеріал"
 ],
 "Existing model or sketch": [
  "Gotowy model lub szkic",
  "Vorhandenes Modell oder Skizze",
  "Готова модель або ескіз"
 ],
 "PC model or components": [
  "Model PC lub podzespoły",
  "PC-Modell oder Komponenten",
  "Модель ПК або компоненти"
 ],
 "Symptoms and recent changes": [
  "Objawy i ostatnie zmiany",
  "Symptome und letzte Änderungen",
  "Симптоми й останні зміни"
 ],
 "Project details (optional)": [
  "Szczegóły zlecenia (opcjonalnie)",
  "Projektdetails (optional)",
  "Деталі проєкту (необов’язково)"
 ],
 "Copy enquiry": [
  "Kopiuj zapytanie",
  "Anfrage kopieren",
  "Скопіювати запит"
 ],
 "Clear draft": [
  "Wyczyść szkic",
  "Entwurf löschen",
  "Очистити чернетку"
 ],
 "Draft saved in this tab": [
  "Szkic zapisany w tej karcie",
  "Entwurf in diesem Tab gespeichert",
  "Чернетку збережено в цій вкладці"
 ],
 "Add a message or project details.": [
  "Dodaj wiadomość lub szczegóły zlecenia.",
  "Ergänze eine Nachricht oder Projektdetails.",
  "Додайте повідомлення або деталі проєкту."
 ],
 "Select and copy the text below.": [
  "Zaznacz i skopiuj poniższy tekst.",
  "Markiere und kopiere den Text unten.",
  "Виділіть і скопіюйте текст нижче."
 ],
 "Explore the VR café": [
  "Zobacz kawiarnię VR",
  "VR-Café entdecken",
  "Відвідати VR-кав’ярню"
 ],
 "Page not found": [
  "Nie znaleziono strony",
  "Seite nicht gefunden",
  "Сторінку не знайдено"
 ],
 "Return home": [
  "Wróć na start",
  "Zur Startseite",
  "На головну"
 ],
 "Your draft stays in this tab until you clear it or close the tab.": [
  "Szkic pozostanie w tej karcie, dopóki go nie usuniesz lub nie zamkniesz karty.",
  "Der Entwurf bleibt in diesem Tab, bis du ihn löschst oder den Tab schließt.",
  "Чернетка залишається в цій вкладці, доки ви не видалите її або не закриєте вкладку."
 ],
 "Copy project link": [
  "Kopiuj link do projektu",
  "Projektlink kopieren",
  "Скопіювати посилання на проєкт"
 ],
 "XR & immersive simulations": [
  "XR i symulacje immersyjne",
  "XR und immersive Simulationen",
  "XR та імерсивні симуляції"
 ],
 "Show project details": [
  "Pokaż szczegóły projektu",
  "Projektdetails anzeigen",
  "Показати деталі проєкту"
 ],
 "Back": [
  "Wróć",
  "Zurück",
  "Назад"
 ],
 "Copy link": [
  "Kopiuj link",
  "Link kopieren",
  "Скопіювати посилання"
 ],
 "Page not found | StarSky Productions": [
  "Nie znaleziono strony | StarSky Productions",
  "Seite nicht gefunden | StarSky Productions",
  "Сторінку не знайдено | StarSky Productions"
 ],
 "Web": [
  "Strony",
  "Web",
  "Веб"
 ],
 "Web development / Portfolio": [
  "Strony internetowe / Portfolio",
  "Webentwicklung / Portfolio",
  "Веброзробка / Портфоліо"
 ],
 "How I built StarSky": [
  "Jak powstało StarSky",
  "So entstand StarSky",
  "Як я створив StarSky"
 ],
 "I built this portfolio around an interactive landscape. Switch from day to night to see how the light changes on the water, or drag the glass sphere to rotate it.": [
  "Tłem mojego portfolio jest interaktywny krajobraz. Przełącz dzień na noc i zobacz, jak zmieniają się odbicia na wodzie. Przeciągnij szklaną kulę, żeby ją obrócić.",
  "Für mein Portfolio habe ich eine interaktive Landschaft gestaltet. Wechsle vom Tag zur Nacht und beobachte die Spiegelungen auf dem Wasser. Ziehe die Glaskugel, um sie zu drehen.",
  "Я створив це портфоліо навколо інтерактивного пейзажу. Перемкніть день на ніч і подивіться, як змінюються відблиски на воді. Потягніть скляну кулю, щоб обернути її."
 ]
}
const picker=document.querySelector('.language')
const toggle=document.querySelector('#mode-switch')
let lang='en'
try{lang=localStorage.getItem('starsky-lang')||'en'}catch{}
if(!['en','pl','de','uk'].includes(lang))lang='en'
const key=t=>t.trim().replace(/\s+/g,' ')
const reverse=new Map()
for(const [k,v] of Object.entries(strings))for(const t of v)reverse.set(t,k)
window.tr=t=>strings[key(t)]?.[['pl','de','uk'].indexOf(lang)]??t
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
const nodes=[]
while(walker.nextNode()){
 const n=walker.currentNode
 if(strings[key(n.data)])nodes.push([n,n.data])
}
function apply(){
 document.documentElement.lang=lang
 picker.value=lang
 document.title=window.tr(reverse.get(document.title)||document.title)
 for(const [n,t] of nodes)n.data=t.replace(t.trim(),window.tr(t.trim()))
 for(const attr of ['aria-label','placeholder','title']){
  for(const el of document.querySelectorAll('['+attr+']')){
   const t=el.getAttribute(attr)
   el.setAttribute(attr,window.tr(reverse.get(t)||t))
  }
 }
 if(typeof window.alignLens==='function')window.alignLens()
}
picker.onchange=()=>{
 lang=picker.value
 try{localStorage.setItem('starsky-lang',lang)}catch{}
 apply()
}
apply()
const trigger=toggle||document.querySelector('#theme')
// Manual mode lasts only for the current browser tab session.
let override=null
function readOverride(){
 try{
  const saved=sessionStorage.getItem('starsky-mode-session')
  override=['0','1'].includes(saved)?saved:null
 }catch{}
}
function refresh(){
 readOverride()
 const hour=new Date().getHours()
 const active=override===null?hour<7||hour>=19:override==='1'
 const changed=active!==document.body.classList.contains('night')
 document.body.classList.toggle('night',active)
 if(toggle)toggle.textContent=active?'☀':'☾'
 trigger.setAttribute('aria-pressed',String(active))
 trigger.title=window.tr(active?'Switch to day mode':'Switch to night mode')
 if(changed)window.dispatchEvent(new Event('scene-mode'))
}
trigger.onclick=()=>{
 override=document.body.classList.contains('night')?'0':'1'
 try{sessionStorage.setItem('starsky-mode-session',override)}catch{}
 refresh()
}
refresh()
setInterval(()=>{if(!document.hidden&&override===null)refresh()},60000)
addEventListener('pageshow',refresh)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
const viewer=document.querySelector('#viewer')
if(viewer){
 const slides=[...document.querySelectorAll('.slide')]
 const photo=viewer.querySelector('img')
 const [dismiss,previous,next]=viewer.querySelectorAll('button')
 let index=0,start=null
 function show(i){
  index=(i+slides.length)%slides.length
  const slide=slides[index],caption=slide.querySelector('span').textContent
  photo.src=slide.href
  photo.alt=caption
  viewer.querySelector('span').textContent=(index+1)+' / '+slides.length+' · '+caption
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)photo.animate([{opacity:.4},{opacity:1}],{duration:190})
 }
 slides.forEach((s,i)=>s.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return
  e.preventDefault()
  show(i)
  viewer.showModal()
 })
 dismiss.onclick=()=>viewer.close()
 previous.onclick=()=>show(index-1)
 next.onclick=()=>show(index+1)
 viewer.onkeydown=e=>{
  if(e.key==='ArrowRight')next.click()
  if(e.key==='ArrowLeft')previous.click()
 }
 photo.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
 photo.ontouchend=e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX
  const dy=e.changedTouches[0].clientY-start.clientY
  if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.5))show(index-Math.sign(dx))
  start=null
 }
 photo.ontouchcancel=()=>{start=null}
}
})()

// Keep the return point with its history entry, including the mobile scroll container.
;(()=>{
 const area=document.getElementById('content')
 const handle=()=>area&&getComputedStyle(area).display!=='contents'?area:document.scrollingElement
 const origin=location.origin
 const back=document.querySelector('.top .back')
 function connectBack(from){
  if(!back||!from?.startsWith(origin+'/'))return
  back.href=from
  const label=()=>back.textContent=window.tr('Back')
  label()
  document.querySelector('.language').addEventListener('change',label)
  back.onclick=e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||history.length<2)return
   e.preventDefault()
   history.back()
  }
 }
 connectBack(history.state?.starskyParent)
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]')
  if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target||a.download||a.origin!==origin||a.pathname===location.pathname||!a.pathname.endsWith('.html'))return
  const active=document.querySelector('[role=tab][aria-selected=true]')
  history.replaceState({...history.state,starskyReturn:{y:handle().scrollTop,tab:active?.id}},'')
  try{sessionStorage.setItem('starsky-next',JSON.stringify({from:location.href,to:a.href,time:Date.now()}))}catch{}
 })
 try{
  const item=JSON.parse(sessionStorage.getItem('starsky-next'))
  sessionStorage.removeItem('starsky-next')
  if(item?.to===location.href&&Date.now()-item.time<30000){
   history.replaceState({...history.state,starskyParent:item.from},'')
   connectBack(item.from)
  }
 }catch{}
 addEventListener('pageshow',()=>{
  const saved=history.state?.starskyReturn
  if(!saved)return
  if(saved.tab)document.getElementById(saved.tab)?.click()
  requestAnimationFrame(()=>handle().scrollTo({top:saved.y,behavior:'instant'}))
  history.replaceState({...history.state,starskyReturn:null},'')
 })
 const share=document.querySelector('.share')
 if(share)share.onclick=async()=>{
  try{
   await navigator.clipboard.writeText(location.href)
   share.textContent=window.tr('Copied')
   setTimeout(()=>share.textContent=window.tr('Copy link'),2000)
  }catch{window.prompt(window.tr('Copy link'),location.href)}
 }
})()
