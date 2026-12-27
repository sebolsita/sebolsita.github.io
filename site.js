(()=>{
const strings={
 "Coming soon": ["Wkrótce","Demnächst","Незабаром"],
 "CV available on request": ["CV na życzenie","Lebenslauf auf Anfrage","Резюме за запитом"],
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
 "StarSky Works / EU & UK": [
  "StarSky Works / UE i Wielka Brytania",
  "StarSky Works / EU und UK",
  "StarSky Works / ЄС і Велика Британія"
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
 "PC workshop | StarSky Works": [
  "Pracownia PC | StarSky Works",
  "PC-Werkstatt | StarSky Works",
  "Майстерня ПК | StarSky Works"
 ],
 "Digital & 3D projects | StarSky Works": [
  "Projekty cyfrowe i druk 3D | StarSky Works",
  "Digitale Projekte und 3D-Druck | StarSky Works",
  "Цифрові та 3D-проєкти | StarSky Works"
 ],
 "University Work | StarSky Works": [
  "Projekty ze studiów | StarSky Works",
  "Studienprojekte | StarSky Works",
  "Навчальні роботи | StarSky Works"
 ],
 "Portfolio": [
  "Portfolio",
  "Portfolio",
  "Портфоліо"
 ],
 "Building StarSky | StarSky Works": [
  "Jak powstało StarSky | StarSky Works",
  "Wie StarSky entstand | StarSky Works",
  "Як створено StarSky | StarSky Works"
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
 "Page not found | StarSky Works": [
  "Nie znaleziono strony | StarSky Works",
  "Seite nicht gefunden | StarSky Works",
  "Сторінку не знайдено | StarSky Works"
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
 ],
 "StarSky Lab | StarSky Works": [
  "StarSky Lab | StarSky Works",
  "StarSky Lab | StarSky Works",
  "StarSky Lab | StarSky Works"
 ],
 "Explore physics and real-time graphics. Everything runs in your browser.": [
  "Eksperymentuj z fizyką i grafiką czasu rzeczywistego. Wszystko działa w Twojej przeglądarce.",
  "Experimentiere mit Physik und Echtzeitgrafik direkt im Browser.",
  "Досліджуйте фізику та графіку в реальному часі. Усе працює у вашому браузері."
 ],
 "Interactive experiments": [
  "Interaktywne eksperymenty",
  "Interaktive Experimente",
  "Інтерактивні експерименти"
 ],
 "Experiments": [
  "Eksperymenty",
  "Experimente",
  "Експерименти"
 ],
 "Gravity": [
  "Grawitacja",
  "Gravitation",
  "Гравітація"
 ],
 "Water": [
  "Woda",
  "Wasser",
  "Вода"
 ],
 "Materials": [
  "Materiały",
  "Materialien",
  "Матеріали"
 ],
 "Gravity chamber": [
  "Komora grawitacyjna",
  "Gravitationskammer",
  "Гравітаційна камера"
 ],
 "Drag through the chamber to push the spheres.": [
  "Przeciągnij palcem po komorze, aby wprawić kule w ruch.",
  "Ziehe durch die Kammer, um die Kugeln anzustoßen.",
  "Проведіть по камері, щоб штовхнути кулі."
 ],
 "Bodies": [
  "Obiekty",
  "Körper",
  "Тіла"
 ],
 "Gravity chamber. Press Space to add an impulse.": [
  "Komora grawitacyjna. Naciśnij spację, aby dodać impuls.",
  "Gravitationskammer. Leertaste für einen Impuls.",
  "Гравітаційна камера. Натисніть пробіл, щоб додати імпульс."
 ],
 "2D / Collision solver": [
  "2D / Kolizje",
  "2D / Kollisionen",
  "2D / Зіткнення"
 ],
 "Elasticity": [
  "Sprężystość",
  "Elastizität",
  "Пружність"
 ],
 "Pause": [
  "Pauza",
  "Pause",
  "Пауза"
 ],
 "Resume": [
  "Wznów",
  "Fortsetzen",
  "Продовжити"
 ],
 "Add spheres": [
  "Dodaj kule",
  "Kugeln hinzufügen",
  "Додати кулі"
 ],
 "Impulse": [
  "Impuls",
  "Impuls",
  "Імпульс"
 ],
 "Reset": [
  "Resetuj",
  "Zurücksetzen",
  "Скинути"
 ],
 "How it works": [
  "Jak to działa",
  "So funktioniert es",
  "Як це працює"
 ],
 "Fixed time steps integrate gravity and movement. When spheres collide, their overlap is corrected and impulses transfer momentum. Elasticity controls how much relative speed remains after a collision.": [
  "Stały krok czasowy aktualizuje grawitację i ruch. Podczas zderzenia korygowane jest nakładanie się kul, a impulsy przekazują pęd. Sprężystość określa, ile prędkości względnej pozostaje po zderzeniu.",
  "Feste Zeitschritte berechnen Gravitation und Bewegung. Bei Kollisionen wird die Überlappung korrigiert und Impulse übertragen den Bewegungsimpuls. Die Elastizität bestimmt die verbleibende Relativgeschwindigkeit.",
  "Фіксований крок часу оновлює гравітацію та рух. При зіткненні перекриття куль коригується, а імпульси передають кількість руху. Пружність визначає залишкову відносну швидкість."
 ],
 "Wave tank": [
  "Zbiornik falowy",
  "Wellenbecken",
  "Хвильовий басейн"
 ],
 "Touch or drag across the surface to generate waves.": [
  "Dotknij powierzchni lub przeciągnij palcem, aby wzbudzić fale.",
  "Berühre die Oberfläche oder ziehe darüber, um Wellen zu erzeugen.",
  "Торкніться поверхні або проведіть по ній, щоб створити хвилі."
 ],
 "Grid": [
  "Siatka",
  "Raster",
  "Сітка"
 ],
 "Wave tank. Press Space to generate a ripple.": [
  "Zbiornik falowy. Naciśnij spację, aby wzbudzić falę.",
  "Wellenbecken. Leertaste für eine Welle.",
  "Хвильовий басейн. Натисніть пробіл, щоб створити хвилю."
 ],
 "2D / Wave equation": [
  "2D / Równanie falowe",
  "2D / Wellengleichung",
  "2D / Хвильове рівняння"
 ],
 "Wave speed": [
  "Prędkość fal",
  "Wellengeschwindigkeit",
  "Швидкість хвиль"
 ],
 "Damping": [
  "Tłumienie",
  "Dämpfung",
  "Затухання"
 ],
 "Ripple": [
  "Wzbudź falę",
  "Welle erzeugen",
  "Створити хвилю"
 ],
 "A finite difference solver updates the height of each cell from its neighbours. Surface gradients approximate normals and drive a real-time lighting calculation. The walls reflect the waves back into the tank.": [
  "Metoda różnic skończonych aktualizuje wysokość komórek na podstawie ich sąsiadów. Nachylenie powierzchni pozwala obliczyć przybliżone normalne i oświetlenie w czasie rzeczywistym. Ściany odbijają fale do wnętrza zbiornika.",
  "Ein Differenzenverfahren aktualisiert die Höhe jeder Zelle anhand ihrer Nachbarn. Oberflächengradienten liefern angenäherte Normalen für die Echtzeitbeleuchtung. Die Beckenwände reflektieren die Wellen.",
  "Метод скінченних різниць оновлює висоту кожної комірки за сусідніми. Градієнти поверхні наближено визначають нормалі для освітлення в реальному часі. Стінки відбивають хвилі назад у басейн."
 ],
 "Material studio": [
  "Studio materiałów",
  "Materialstudio",
  "Студія матеріалів"
 ],
 "Drag to orbit. Change the surface and move the light.": [
  "Przeciągnij, aby obracać kamerę. Wybierz powierzchnię i ustaw światło.",
  "Ziehe, um die Kamera zu drehen. Ändere die Oberfläche und bewege das Licht.",
  "Проведіть, щоб обертати камеру. Змініть поверхню та положення світла."
 ],
 "Renderer": [
  "Renderer",
  "Renderer",
  "Рендерер"
 ],
 "3D material studio. Use arrow keys to orbit.": [
  "Studio materiałów 3D. Użyj klawiszy strzałek, aby obracać kamerę.",
  "3D-Materialstudio. Pfeiltasten zum Drehen.",
  "Студія матеріалів 3D. Використовуйте клавіші зі стрілками для обертання."
 ],
 "WebGL is unavailable on this device. The other experiments still work.": [
  "WebGL jest niedostępny na tym urządzeniu. Pozostałe eksperymenty nadal działają.",
  "WebGL ist auf diesem Gerät nicht verfügbar. Die anderen Experimente funktionieren weiterhin.",
  "WebGL недоступний на цьому пристрої. Інші експерименти працюють."
 ],
 "Unavailable": [
  "Niedostępny",
  "Nicht verfügbar",
  "Недоступно"
 ],
 "3D / Ray tracing": [
  "3D / Śledzenie promieni",
  "3D / Raytracing",
  "3D / Трасування променів"
 ],
 "Surface": [
  "Powierzchnia",
  "Oberfläche",
  "Поверхня"
 ],
 "Polished metal": [
  "Polerowany metal",
  "Poliertes Metall",
  "Полірований метал"
 ],
 "Ceramic": [
  "Ceramika",
  "Keramik",
  "Кераміка"
 ],
 "Glass": [
  "Szkło",
  "Glas",
  "Скло"
 ],
 "Roughness": [
  "Chropowatość",
  "Rauheit",
  "Шорсткість"
 ],
 "Light angle": [
  "Kąt światła",
  "Lichtwinkel",
  "Кут світла"
 ],
 "Orbit left": [
  "Obróć w lewo",
  "Nach links drehen",
  "Обертати ліворуч"
 ],
 "Orbit right": [
  "Obróć w prawo",
  "Nach rechts drehen",
  "Обертати праворуч"
 ],
 "A fragment shader traces camera rays through an analytic sphere and ground plane. Reflections, refraction and a roughness-dependent lighting model give the three surfaces distinct appearances. The shader updates only when the view changes.": [
  "Shader fragmentów śledzi promienie kamery względem kuli i płaszczyzny podłoża. Odbicia, załamanie światła i model oświetlenia zależny od chropowatości nadają powierzchniom różny wygląd. Obraz odświeża się po zmianie widoku.",
  "Ein Fragment-Shader verfolgt Kamerastrahlen an einer analytischen Kugel und Bodenebene. Reflexion, Brechung und rauheitsabhängige Beleuchtung unterscheiden die Oberflächen. Der Shader aktualisiert nur bei Änderungen.",
  "Фрагментний шейдер простежує промені камери відносно аналітичної сфери та площини підлоги. Відбиття, заломлення та освітлення залежно від шорсткості розрізняють поверхні. Зображення оновлюється при зміні вигляду."
 ],
 "Discuss a simulation": [
  "Omów projekt symulacji",
  "Simulation besprechen",
  "Обговорити симуляцію"
 ],
 "Try StarSky Lab": [
  "Wypróbuj StarSky Lab",
  "StarSky Lab ausprobieren",
  "Спробувати StarSky Lab"
 ]
}
Object.assign(strings,{
 "MSc research · Distinction": [
  "Praca magisterska · Distinction",
  "Masterarbeit · Distinction",
  "Магістерська робота · Distinction"
 ],
 "Team project · Swansea University": [
  "Projekt zespołowy · Swansea University",
  "Teamprojekt · Swansea University",
  "Командний проєкт · Swansea University"
 ],
 "Explore CSAR": [
  "Zobacz CSAR",
  "CSAR ansehen",
  "Переглянути CSAR"
 ],
 "Internship challenge · Academic prototype": [
  "Zadanie z praktyk · Prototyp akademicki",
  "Praktikumsaufgabe · Hochschulprototyp",
  "Завдання з практики · Навчальний прототип"
 ],
 "Explore Basketball XR": [
  "Zobacz Basketball XR",
  "Basketball XR ansehen",
  "Переглянути Basketball XR"
 ],
 "All projects": [
  "Wszystkie projekty",
  "Alle Projekte",
  "Усі проєкти"
 ],
 "During a three-week placement at Imersifi, I worked on XR prototypes. I also demonstrated VR at Swansea University’s stand at Eisteddfod yr Urdd.": [
  "Podczas trzytygodniowych praktyk w Imersifi pracowałem nad prototypami XR. Prezentowałem też VR na stoisku Swansea University podczas Eisteddfod yr Urdd.",
  "Während meines dreiwöchigen Praktikums bei Imersifi arbeitete ich an XR-Prototypen. Beim Eisteddfod yr Urdd führte ich VR am Stand der Swansea University vor.",
  "Під час тритижневої практики в Imersifi я працював над XR-прототипами. Також демонстрував VR на стенді Swansea University на Eisteddfod yr Urdd."
 ],
 "Watch demo": [
  "Zobacz nagranie",
  "Demo ansehen",
  "Дивитися демо"
 ],
 "XR research, training simulations and interaction design in Unity.": [
  "Badania XR, symulacje szkoleniowe i projektowanie interakcji w Unity.",
  "XR-Forschung, Trainingssimulationen und Interaktionsdesign in Unity.",
  "Дослідження XR, навчальні симуляції та проєктування взаємодії в Unity."
 ],
 "Imersifi · XR internship": [
  "Imersifi · Praktyki XR",
  "Imersifi · XR-Praktikum",
  "Imersifi · Практика XR"
 ],
 "Academic demos": [
  "Projekty akademickie",
  "Studienprojekte",
  "Навчальні проєкти"
 ],
 "Personal projects": [
  "Projekty własne",
  "Eigene Projekte",
  "Особисті проєкти"
 ],
 "Text": [
  "Tekst",
  "Text",
  "Текст"
 ],
 "From Empathy Machine to CSAR": [
  "Od Empathy Machine do CSAR",
  "Von Empathy Machine zu CSAR",
  "Від Empathy Machine до CSAR"
 ],
 "Study design": [
  "Metoda badania",
  "Studiendesign",
  "Дизайн дослідження"
 ],
 "Felt pressure to keep checking or swiping": [
  "Czuło presję ciągłego sprawdzania lub przesuwania profili",
  "Spürten Druck, ständig nachzusehen oder zu swipen",
  "Відчували тиск постійно перевіряти застосунок або гортати профілі"
 ],
 "Felt in control of their time": [
  "Miało poczucie kontroli nad swoim czasem",
  "Hatten das Gefühl, ihre Zeit im Griff zu haben",
  "Відчували контроль над своїм часом"
 ],
 "Selected real-time cues such as voice, gaze or gestures": [
  "Wybrało sygnały na żywo, np. głos, spojrzenie lub gesty",
  "Wählten Echtzeitsignale wie Stimme, Blick oder Gesten",
  "Обрали сигнали в реальному часі, як-от голос, погляд або жести"
 ],
 "Life on dating and social apps": [
  "Korzystanie z aplikacji randkowych i społecznościowych",
  "Erfahrungen mit Dating-Apps und sozialen Medien",
  "Досвід користування застосунками для знайомств і спілкування"
 ],
 "General survey · 18 valid answers per item. The first two items measure agreement. The third allowed respondents to select several preferred features.": [
  "Ankieta ogólna · 18 ważnych odpowiedzi na każde pytanie. Pierwsze dwa wyniki pokazują zgodę ze stwierdzeniem. W trzecim pytaniu można było wybrać kilka funkcji.",
  "Allgemeine Umfrage · 18 gültige Antworten pro Frage. Die ersten beiden Werte zeigen Zustimmung. Bei der dritten Frage waren mehrere Funktionen wählbar.",
  "Загальне опитування · 18 дійсних відповідей на кожне запитання. Перші два показники відображають згоду. У третьому запитанні можна було вибрати кілька функцій."
 ]
})
Object.assign(strings,{
 "Basketball XR began as an augmented reality challenge during my placement at Imersifi. I developed the idea further at university, building AR and VR versions in Unity.": [
  "Koszykówka w AR była zadaniem na praktykach w Imersifi. Na studiach rozwinąłem pomysł w Unity, tworząc wersje AR i VR.",
  "Basketball XR begann als AR-Aufgabe während meines Praktikums bei Imersifi. An der Universität entwickelte ich daraus in Unity eine AR- und eine VR-Version.",
  "На практиці в Imersifi я отримав завдання створити баскетбол у доповненій реальності. В університеті я розвинув ідею, створивши версії для AR і VR в Unity."
 ],
 "My role": [
  "Moja rola",
  "Meine Rolle",
  "Моя роль"
 ],
 "Gameplay programming": [
  "Programowanie rozgrywki",
  "Gameplay-Programmierung",
  "Програмування ігрової механіки"
 ],
 "Tools": [
  "Narzędzia",
  "Werkzeuge",
  "Інструменти"
 ],
 "Focus": [
  "Zakres prac",
  "Schwerpunkt",
  "Основні завдання"
 ],
 "Hoop adjustment, scoring and streaks": [
  "Regulacja kosza, punktacja i serie trafień",
  "Korbhöhe, Punkte und Trefferserien",
  "Висота кошика, очки й серії влучань"
 ],
 "Adjusting the hoop": [
  "Regulacja wysokości kosza",
  "Korbhöhe einstellen",
  "Регулювання висоти кошика"
 ],
 "Players can raise or lower the hoop and see its height as it moves. I added automatic ball respawning so players can take consecutive shots and track their streak.": [
  "Gracze mogą podnosić i opuszczać kosz, na bieżąco widząc jego wysokość. Po rzucie automatycznie pojawia się kolejna piłka, więc można ćwiczyć bez przerw i śledzić serie trafień.",
  "Beim Verstellen des Korbs sehen die Spielenden die aktuelle Höhe. Nach jedem Wurf erscheint automatisch ein neuer Ball, sodass sie ohne Pause werfen und ihre Trefferserie verfolgen können.",
  "Гравці можуть піднімати й опускати кошик і одразу бачити його висоту. Після кидка автоматично з’являється новий м’яч, тож можна кидати без пауз і стежити за серією влучань."
 ],
 "Scoring a shot": [
  "Jak naliczam punkty",
  "Punkte für einen Treffer",
  "Підрахунок очок"
 ],
 "I used two trigger zones to detect the direction of the ball as it passes through the hoop. A successful shot earns points based on the player’s position on the court.": [
  "Dwie strefy wykrywają kierunek przelotu piłki przez obręcz. Liczba punktów za trafienie zależy od miejsca rzutu.",
  "Zwei Triggerzonen erkennen, in welche Richtung der Ball den Ring passiert. Der Standort beim Wurf bestimmt die Punktzahl.",
  "Дві тригерні зони визначають напрямок руху м’яча крізь кільце. Кількість очок залежить від позиції гравця під час кидка."
 ],
 "Our team built a VR training environment for Swansea University’s Centre for Sustainable Aquatic Research. Students can explore a recirculating aquaculture system and practise tasks such as replacing a pump.": [
  "Dla Centre for Sustainable Aquatic Research na Swansea University stworzyliśmy symulację VR. Studenci poznają w niej obieg wody w systemie akwakultury i ćwiczą m.in. wymianę pompy.",
  "Für das Centre for Sustainable Aquatic Research der Swansea University entwickelten wir ein VR-Training. Studierende erkunden eine Kreislaufanlage für Aquakultur und üben etwa den Austausch einer Pumpe.",
  "Для Centre for Sustainable Aquatic Research при Swansea University ми створили VR-тренажер. Студенти досліджують систему рециркуляції води в аквакультурі й тренуються замінювати насос."
 ],
 "Dialogue and captions": [
  "Dialogi i napisy",
  "Dialoge und Untertitel",
  "Діалоги й субтитри"
 ],
 "Guided practice in a VR training simulation": [
  "Ćwiczenia z instruktorem w VR",
  "Angeleitetes Training in VR",
  "Навчання з інструктором у VR"
 ],
 "Guided practice": [
  "Ćwiczenia z instruktorem",
  "Angeleitete Übungen",
  "Вправи з інструктором"
 ],
 "I built the system that presents the instructor’s spoken instructions and captions. The text follows the speaker and faces the student, so they can read it as they move around the equipment.": [
  "Stworzyłem system odtwarzający głos instruktora i wyświetlający napisy. Tekst podąża za mówiącym i obraca się w stronę studenta, więc można go czytać, chodząc wokół urządzeń.",
  "Ich entwickelte das System für die gesprochenen Anweisungen und Untertitel. Der Text folgt der sprechenden Person und richtet sich zur lernenden Person aus. So bleibt er beim Rundgang um die Anlage lesbar.",
  "Я створив систему голосових інструкцій і субтитрів. Текст рухається разом з інструктором і повертається до студента, тому його можна читати, обходячи обладнання."
 ],
 "I first developed the dialogue system for Empathy Machine, a VR project about communication in healthcare. For CSAR, I adapted it to pace each caption to the recording and advance once both have finished.": [
  "Pierwszą wersję stworzyłem dla Empathy Machine, projektu VR o komunikacji w ochronie zdrowia. W CSAR dopasowałem tempo napisów do nagrania. Kolejna kwestia zaczyna się po zakończeniu obu.",
  "Die erste Version entstand für Empathy Machine, ein VR-Projekt zur Kommunikation im Gesundheitswesen. Für CSAR passte ich die Untertitel an das Sprechtempo an. Erst wenn Ton und Text zu Ende sind, beginnt die nächste Passage.",
  "Першу версію я створив для Empathy Machine, VR-проєкту про спілкування в медицині. У CSAR я узгодив темп субтитрів із записом. Наступна репліка починається після завершення обох."
 ],
 "Request a quote →": [
  "Zapytaj o wycenę →",
  "Angebot anfragen →",
  "Запитати вартість →"
 ],
 "Skip to projects": [
  "Przejdź do projektów",
  "Zu den Projekten springen",
  "Перейти до проєктів"
 ],
 "View projects": [
  "Zobacz projekty",
  "Projekte ansehen",
  "Переглянути проєкти"
 ],
 "For my MSc research, I built a virtual café on Meta Quest to explore what makes a conversation with an AI avatar feel personal.": [
  "W ramach pracy magisterskiej stworzyłem wirtualną kawiarnię na Meta Quest, by sprawdzić, co nadaje rozmowie z awatarem AI osobisty charakter.",
  "Für meine Masterarbeit entwickelte ich ein virtuelles Café auf Meta Quest. Ich untersuchte, was ein Gespräch mit einem KI-Avatar persönlich wirken lässt.",
  "Для магістерської роботи я створив віртуальну кав’ярню на Meta Quest, щоб дослідити, що робить розмову з ШІ-аватаром особистою."
 ],
 "I built the virtual instructor’s dialogue and caption system for a VR training simulation at Swansea University.": [
  "Na Swansea University stworzyłem system dialogów i napisów dla wirtualnego instruktora w symulacji szkoleniowej VR.",
  "Für eine VR-Schulung der Swansea University entwickelte ich das Dialog- und Untertitelsystem des virtuellen Trainers.",
  "Для навчальної VR-симуляції Swansea University я створив систему діалогів і субтитрів віртуального інструктора."
 ],
 "I turned an AR basketball challenge from my Imersifi placement into a university project with an adjustable hoop, scoring and shot statistics.": [
  "Zadanie z koszykówki AR z praktyk w Imersifi rozwinąłem na studiach o regulację wysokości kosza, punktację i statystyki rzutów.",
  "Aus einer AR-Basketballaufgabe bei Imersifi entstand mein Uniprojekt mit verstellbarem Korb, Punktesystem und Wurfstatistik.",
  "У межах університетського проєкту я додав до баскетболу в AR з практики в Imersifi регулювання висоти кошика, підрахунок очок і статистику кидків."
 ],
 "Enquire": [
  "Zapytaj o usługę",
  "Anfragen",
  "Залишити запит"
 ],
 "Service details": [
  "Szczegóły usługi",
  "Leistungsdetails",
  "Деталі послуги"
 ],
 "I build VR and AR experiences in Unity and C#, from training simulations to": [
  "W Unity i C# tworzę aplikacje VR i AR, od symulacji szkoleniowych po",
  "Mit Unity und C# entwickle ich VR- und AR-Anwendungen, von Trainingssimulationen bis hin zu",
  "В Unity та C# я створюю VR- і AR-застосунки, від навчальних симуляцій до"
 ],
 ", my MSc research project on social interaction in VR.": [
  ", mój projekt magisterski o interakcjach społecznych w VR.",
  ", meinem Masterprojekt über soziale Interaktion in VR.",
  ", мого магістерського дослідження соціальної взаємодії у VR."
 ],
 "PresenceLab / MSc Virtual Reality, 2026 · Distinction": [
  "PresenceLab / MSc Virtual Reality, 2026 · Wyróżnienie",
  "PresenceLab / MSc Virtual Reality, 2026 · Mit Auszeichnung",
  "PresenceLab / MSc Virtual Reality, 2026 · З відзнакою"
 ],
 "What makes someone feel present across a virtual table? I built a voice-driven café on Meta Quest and studied how five people experienced a conversation with an AI avatar.": [
  "Co sprawia, że czujemy czyjąś obecność po drugiej stronie wirtualnego stolika? Na Meta Quest stworzyłem kawiarnię, w której pięć osób rozmawiało głosowo z awatarem AI. Zbadałem, jak odebrały tę rozmowę.",
  "Wann spüren wir ein Gegenüber am virtuellen Tisch? Ich entwickelte ein Café auf Meta Quest und untersuchte, wie fünf Personen ein Gespräch mit einem KI-Avatar erlebten.",
  "Що дає відчуття, що за віртуальним столиком хтось є? Я створив кав’ярню на Meta Quest і дослідив, як п’ятеро людей сприйняли голосову розмову з ШІ-аватаром."
 ],
 "Watch presentation ▶": [
  "Obejrzyj prezentację ▶",
  "Präsentation ansehen ▶",
  "Переглянути презентацію ▶"
 ],
 "See findings ↓": [
  "Zobacz wyniki ↓",
  "Ergebnisse ansehen ↓",
  "До результатів ↓"
 ],
 "Four of five participants described the exchange as mutual and responsive. Three felt someone was genuinely there.": [
  "Cztery z pięciu osób czuły, że obie strony reagowały na siebie. Trzy miały poczucie, że ktoś naprawdę przy nich jest.",
  "Vier von fünf Personen empfanden das Gespräch als wechselseitig. Drei hatten das Gefühl, dass wirklich jemand da war.",
  "Четверо з п’яти відчули взаємність у розмові. Троє відчували, що поруч справді хтось є."
 ],
 "VR developer and researcher": [
  "Programista VR i badacz",
  "VR-Entwickler und Forscher",
  "VR-розробник і дослідник"
 ],
 "Research / Swansea University": [
  "Badania / Swansea University",
  "Forschung / Swansea University",
  "Дослідження / Swansea University"
 ],
 "From browsing profiles to sharing a table": [
  "Od przeglądania profili do wspólnego stolika",
  "Vom Profil zum gemeinsamen Tisch",
  "Від перегляду профілів до спільного столика"
 ],
 "My dissertation,": [
  "Punktem wyjścia mojej pracy",
  "Ausgangspunkt meiner Masterarbeit",
  "У магістерській роботі"
 ],
 ", started with a question about dating apps. Once two people have matched, what might help them feel connected?": [
  "było pytanie o aplikacje randkowe. Co po dopasowaniu pary pomaga dwóm osobom poczuć więź?",
  "war eine Frage zu Dating-Apps. Was hilft zwei Menschen nach einem Match, eine Verbindung aufzubauen?",
  "я поставив запитання про застосунки для знайомств. Що допомагає двом людям відчути зв’язок після взаємної симпатії?"
 ],
 "I collected 19 anonymous responses, 13 in English and six in Polish. I asked how people felt about the time they spent on apps and which features they wanted. People could skip questions, so the number of answers varies by item.": [
  "Zebrałem 19 anonimowych odpowiedzi, 13 po angielsku i 6 po polsku. Pytałem o odczucia związane z czasem spędzanym w aplikacjach i o pożądane funkcje. Pytania można było pominąć, więc liczba odpowiedzi się różni.",
  "Ich erhielt 19 anonyme Antworten, 13 auf Englisch und sechs auf Polnisch. Ich fragte nach der Zeit in Apps und nach gewünschten Funktionen. Fragen konnten übersprungen werden, daher variiert die Zahl der Antworten.",
  "Я отримав 19 анонімних відповідей, 13 англійською і 6 польською. Запитував про час у застосунках і бажані функції. Питання можна було пропускати, тому кількість відповідей різниться."
 ],
 "After the headset came off": [
  "Po zdjęciu gogli",
  "Nach dem Absetzen des Headsets",
  "Після зняття гарнітури"
 ],
 "Five people rated the conversation immediately after their VR session. I looked at their ratings alongside written comments about comfort, control and the sense of another person being there. I analysed the two surveys separately because the responses were anonymous and unlinked.": [
  "Pięć osób oceniło rozmowę tuż po sesji VR. Zestawiłem oceny z komentarzami o komforcie, kontroli i poczuciu czyjejś obecności. Ankiety analizowałem oddzielnie, bo anonimowe odpowiedzi nie były ze sobą powiązane.",
  "Fünf Personen bewerteten das Gespräch direkt nach der VR-Sitzung. Ich verglich die Bewertungen mit Kommentaren zu Komfort, Kontrolle und Präsenz. Die anonymen Antworten waren nicht verknüpft, daher wertete ich beide Umfragen getrennt aus.",
  "П’ятеро людей оцінили розмову одразу після VR-сеансу. Я зіставив оцінки з коментарями про комфорт, контроль і відчуття присутності. Анонімні відповіді не були пов’язані, тому я аналізував опитування окремо."
 ],
 "Fixed render scale for a stable view during head movement": [
  "Stała skala renderowania zapewniająca stabilny obraz przy ruchach głowy",
  "Feste Renderauflösung für ein stabiles Bild bei Kopfbewegungen",
  "Фіксований масштаб рендерингу для стабільного зображення під час рухів голови"
 ],
 "One turn in the conversation": [
  "Jedna wymiana zdań",
  "Ein Gesprächswechsel",
  "Обмін репліками"
 ],
 "The headset runs the café and the avatar. Cloud services handle speech recognition, dialogue and speech synthesis. Select a stage to see what the participant experiences.": [
  "Gogle wyświetlają kawiarnię i awatara. Usługi w chmurze rozpoznają mowę, generują odpowiedź i zamieniają ją na dźwięk. Wybierz etap, by poznać perspektywę uczestnika.",
  "Das Headset stellt Café und Avatar dar. Spracherkennung, Dialog und Sprachsynthese laufen in der Cloud. Wähle eine Phase aus, um sie aus Sicht der Teilnehmenden zu erleben.",
  "Гарнітура відображає кав’ярню й аватара. Хмарні сервіси розпізнають мовлення, генерують відповідь і озвучують її. Виберіть етап, щоб побачити його очима учасника."
 ],
 "Quest microphone": [
  "Mikrofon Questa",
  "Quest-Mikrofon",
  "Мікрофон Quest"
 ],
 "Listening": [
  "Słuchanie",
  "Zuhören",
  "Слухаю"
 ],
 "My voice activity detector identifies a turn in the microphone signal. The participant can speak without pressing a button for every sentence.": [
  "Mój detektor aktywności głosowej wykrywa wypowiedź w sygnale z mikrofonu. Nie trzeba naciskać przycisku przed każdym zdaniem.",
  "Meine Spracherkennung erkennt am Mikrofonsignal, wann jemand spricht. Ein Tastendruck vor jedem Satz entfällt.",
  "Мій детектор голосової активності визначає репліку за сигналом мікрофона. Не потрібно натискати кнопку перед кожним реченням."
 ],
 "Processing": [
  "Przetwarzanie",
  "Verarbeitung",
  "Обробка"
 ],
 "Whisper converts the recorded speech into text. The transcript becomes the participant's turn in the conversation.": [
  "Whisper zamienia nagranie na tekst, który staje się wypowiedzią uczestnika w dialogu.",
  "Whisper wandelt die Aufnahme in Text um. Das Transkript bildet den Gesprächsbeitrag der Person.",
  "Whisper перетворює запис на текст, який стає реплікою учасника в діалозі."
 ],
 "I send the new turn with recent dialogue so the avatar can follow up on what the participant just said. I clear this context when the session resets.": [
  "Wysyłam nową wypowiedź wraz z ostatnimi kwestiami, by awatar mógł nawiązać do słów rozmówcy. Przy resecie sesji usuwam ten kontekst.",
  "Ich sende den neuen Beitrag mit dem jüngsten Dialog, damit der Avatar daran anknüpfen kann. Beim Zurücksetzen der Sitzung lösche ich diesen Kontext.",
  "Я надсилаю нову репліку разом із недавнім діалогом, щоб аватар міг продовжити думку співрозмовника. Під час скидання сеансу я очищаю контекст."
 ],
 "Text-to-speech converts the reply into audio using the voice assigned to the selected avatar. The participant hears the same voice from the greeting onwards.": [
  "Syntezator odczytuje odpowiedź głosem przypisanym do awatara. Uczestnik słyszy ten sam głos od powitania.",
  "Die Sprachsynthese liest die Antwort mit der Stimme des gewählten Avatars vor. Diese bleibt ab der Begrüßung gleich.",
  "Синтезатор озвучує відповідь голосом вибраного аватара. Від привітання учасник чує той самий голос."
 ],
 "Speaking": [
  "Mówienie",
  "Sprechen",
  "Говорю"
 ],
 "The avatar plays the audio while OVR LipSync drives its mouth movements. I block microphone capture during playback so the avatar cannot respond to its own voice. Listening resumes after the reply.": [
  "OVR LipSync porusza ustami awatara w rytm nagrania. Na czas odtwarzania wyłączam przechwytywanie dźwięku, by awatar nie odpowiadał sam sobie. Po odpowiedzi mikrofon znów słucha.",
  "OVR LipSync bewegt die Lippen passend zum Ton. Während der Wiedergabe pausiere ich die Aufnahme, damit der Avatar sich nicht selbst antwortet. Danach hört das Mikrofon wieder zu.",
  "OVR LipSync синхронізує рухи губ зі звуком. Під час відтворення я вимикаю запис, щоб аватар не відповідав сам собі. Після репліки мікрофон знову активний."
 ],
 "Cloud processing leaves a pause between turns. I used three visible states, Listening, Processing and Speaking, to show when the participant could speak and when the avatar was preparing a reply.": [
  "Chmura potrzebuje chwili na odpowiedź. Trzy stany pokazują, kiedy można mówić, kiedy system przetwarza wypowiedź i kiedy odpowiada awatar.",
  "Die Cloud braucht Zeit für die Antwort. Drei Anzeigen zeigen, wann das System zuhört, den Beitrag verarbeitet oder spricht.",
  "Хмарна обробка потребує часу. Три стани показують, коли система слухає, обробляє репліку або говорить."
 ],
 "Chose real-time cues such as voice, gaze or gestures": [
  "Wybrali głos, spojrzenie lub gesty w czasie rzeczywistym",
  "Wählten Echtzeitsignale wie Stimme, Blick oder Gestik",
  "Обрали голос, погляд або жести в реальному часі"
 ],
 "Chose stronger safety or boundary controls": [
  "Wybrali większą kontrolę nad bezpieczeństwem i granicami",
  "Wünschten mehr Kontrolle über Sicherheit und Grenzen",
  "Обрали кращий контроль безпеки й особистих меж"
 ],
 "Five participants rated their experience immediately after leaving the virtual café.": [
  "Pięć osób oceniło rozmowę tuż po wyjściu z wirtualnej kawiarni.",
  "Fünf Personen bewerteten ihr Gespräch direkt nach dem Verlassen des virtuellen Cafés.",
  "П’ятеро учасників оцінили розмову одразу після виходу з віртуальної кав’ярні."
 ],
 "Agreed it felt natural and believable": [
  "Uznali rozmowę za naturalną i wiarygodną",
  "Fanden das Gespräch natürlich und glaubwürdig",
  "Вважали розмову природною та переконливою"
 ],
 "These ratings describe the five participants’ experiences. The study did not compare VR and existing apps under controlled conditions.": [
  "Wyniki opisują doświadczenia pięciu osób. Badanie nie porównywało VR z istniejącymi aplikacjami w kontrolowanych warunkach.",
  "Diese Angaben beschreiben die Erfahrungen der fünf Personen. Es gab keinen kontrollierten Vergleich mit bestehenden Apps.",
  "Оцінки описують досвід п’ятьох людей. Контрольованого порівняння VR з наявними застосунками не проводили."
 ],
 "What I would study next": [
  "Co zbadałbym dalej",
  "Was ich als Nächstes untersuchen würde",
  "Що я дослідив би далі"
 ],
 "One participant strongly disagreed that another being felt present. Two wanted changes to the session length. In a follow-up study I would let participants choose when to end the conversation and ask when, if at all, they felt someone was there with them.": [
  "Jedna osoba zdecydowanie nie czuła niczyjej obecności. Dwie chciały zmiany czasu sesji. W kolejnym badaniu dałbym uczestnikom wybór momentu zakończenia i zapytał, kiedy, jeśli w ogóle, poczuli czyjąś obecność.",
  "Eine Person verneinte deutlich, ein Gegenüber zu spüren. Zwei wünschten sich eine andere Dauer. Künftig würde ich die Teilnehmenden selbst das Ende wählen lassen und fragen, wann sie überhaupt jemanden wahrgenommen haben.",
  "Одна людина рішуче заперечила відчуття присутності, двоє хотіли змінити тривалість сеансу. Далі я дозволив би учасникам самим завершувати розмову й запитав би, коли вони відчули чиюсь присутність, якщо таке відчуття виникало."
 ],
 "All five participants expected a stronger connection with a human partner. To test that expectation, I would bring two people into the same virtual café and compare their experiences with the AI sessions.": [
  "Cała piątka spodziewała się silniejszej więzi z człowiekiem. Sprawdziłbym to, zapraszając do kawiarni dwie osoby i porównując ich doświadczenia z sesjami z AI.",
  "Alle fünf erwarteten eine stärkere Verbindung mit einem Menschen. Ich würde zwei Menschen ins Café einladen und ihre Erfahrungen mit den KI-Sitzungen vergleichen.",
  "Усі п’ятеро очікували сильнішого зв’язку з людиною. Я запросив би до кав’ярні двох людей і порівняв би їхній досвід із сеансами з ШІ."
 ],
 "I developed the interaction and voice systems in Unity using third-party avatars, animations and environment assets.": [
  "W Unity stworzyłem systemy interakcji i obsługi głosu, korzystając z gotowych awatarów, animacji i otoczenia.",
  "Ich entwickelte die Interaktions- und Sprachsysteme in Unity mit Avataren, Animationen und Umgebungen von Drittanbietern.",
  "Я створив системи взаємодії й голосу в Unity, використавши сторонні аватари, анімації та оточення."
 ],
 "I built Project VII to fit a 16-core Ryzen 9 7950X, an RTX 4080 Super and a 240 mm liquid cooler into a compact workstation.": [
  "W kompaktowej stacji roboczej Project VII zmieściłem 16-rdzeniowy Ryzen 9 7950X, RTX 4080 Super i chłodzenie cieczą 240 mm.",
  "In der kompakten Workstation Project VII brachte ich einen Ryzen 9 7950X mit 16 Kernen, eine RTX 4080 Super und eine 240-mm-Wasserkühlung unter.",
  "У компактній робочій станції Project VII я розмістив 16-ядерний Ryzen 9 7950X, RTX 4080 Super та рідинне охолодження 240 мм."
 ],
 "PC design and assembly": [
  "Projekt i montaż komputera",
  "PC-Planung und Montage",
  "Проєктування й складання ПК"
 ],
 "Cooling and tuning in a compact case": [
  "Chłodzenie i optymalizacja w małej obudowie",
  "Kühlung und Optimierung auf engem Raum",
  "Охолодження й налаштування в компактному корпусі"
 ],
 "Related project": [
  "Powiązany projekt",
  "Ähnliches Projekt",
  "Пов’язаний проєкт"
 ],
 "Building StarSky →": [
  "Jak powstało StarSky →",
  "Wie StarSky entstand →",
  "Як створено StarSky →"
 ],
 "Web design and development": [
  "Projektowanie i tworzenie stron",
  "Webdesign und Entwicklung",
  "Дизайн і розробка сайтів"
 ],
 "Adaptive rendering and interactive lighting": [
  "Adaptacyjne renderowanie i interaktywne oświetlenie",
  "Adaptive Darstellung und interaktive Beleuchtung",
  "Адаптивний рендеринг та інтерактивне освітлення"
 ],
 "I built an adaptive renderer that adjusts resolution as the frame rate changes, keeping the landscape responsive on mobile devices.": [
  "Stworzyłem mechanizm, który dopasowuje rozdzielczość do liczby klatek na sekundę, by krajobraz płynnie reagował na ruch na telefonie.",
  "Mein Renderer passt die Auflösung an die Bildrate an, damit die Landschaft auch auf Mobilgeräten flüssig reagiert.",
  "Мій рушій змінює роздільність залежно від частоти кадрів, щоб пейзаж плавно реагував на рух на телефоні."
 ],
 "During my three-week placement at Imersifi, I worked on two augmented reality challenges in Unity. I prototyped a Tesla showroom and a basketball game.": [
  "Na trzytygodniowych praktykach w Imersifi pracowałem nad dwoma zadaniami w Unity. Stworzyłem prototypy salonu Tesli i gry w koszykówkę w AR.",
  "Während meines dreiwöchigen Praktikums bei Imersifi entwickelte ich in Unity zwei AR-Prototypen, einen Tesla-Showroom und ein Basketballspiel.",
  "За три тижні практики в Imersifi я створив у Unity два AR-прототипи, автосалон Tesla й баскетбольну гру."
 ],
 "I added a health display to the VR controller and developed the scoring system and enemy behaviour for a forest fire simulation.": [
  "Dodałem wskaźnik zdrowia na kontrolerze VR, system punktacji i zachowanie przeciwników w symulacji pożaru lasu.",
  "Für eine Waldbrandsimulation entwickelte ich eine Lebensanzeige am VR-Controller, das Punktesystem und das Gegnerverhalten.",
  "Для симуляції лісової пожежі я додав індикатор здоров’я на VR-контролер і розробив підрахунок очок та поведінку супротивників."
 ],
 "I used the platforms at Swansea railway station as a reference for a Unity study of scale, lighting and ambient sound.": [
  "Na podstawie peronów dworca w Swansea badałem w Unity skalę, oświetlenie i dźwięki otoczenia.",
  "Anhand der Bahnsteige in Swansea untersuchte ich in Unity Maßstab, Licht und Umgebungsgeräusche.",
  "За зразком платформ вокзалу Свонсі я досліджував у Unity масштаб, освітлення й навколишні звуки."
 ],
 "I placed virtual objects at spatial anchors in a scanned room with Meta’s Mixed Reality Utility Kit.": [
  "Za pomocą Mixed Reality Utility Kit firmy Meta umieściłem obiekty wirtualne w zeskanowanym pokoju, wykorzystując kotwice przestrzenne.",
  "Mit Metas Mixed Reality Utility Kit platzierte ich virtuelle Objekte über räumliche Anker in einem gescannten Raum.",
  "За допомогою Mixed Reality Utility Kit від Meta я розмістив віртуальні об’єкти на просторових якорях у відсканованій кімнаті."
 ],
 "I recreated the neighbourhood where I grew up from memory. It was my first large environment in Unity.": [
  "Z pamięci odtworzyłem osiedle, na którym dorastałem. Było to moje pierwsze duże środowisko w Unity.",
  "Ich baute das Viertel meiner Kindheit aus dem Gedächtnis nach. Es war meine erste große Umgebung in Unity.",
  "Я з пам’яті відтворив район свого дитинства. Це було моє перше велике середовище в Unity."
 ],
 "A Unity level design project focused on the layout of a miniature golf course.": [
  "Projekt z level designu w Unity poświęcony układowi pola do minigolfa.",
  "Ein Leveldesign-Projekt in Unity zur Gestaltung eines Minigolfplatzes.",
  "Навчальний проєкт із дизайну рівнів в Unity, присвячений плануванню поля для мінігольфу."
 ],
 "Link to Forest Fire VR": [
  "Link do Forest Fire VR",
  "Link zu Forest Fire VR",
  "Посилання на Forest Fire VR"
 ],
 "Link to Swansea Railway Station": [
  "Link do Swansea Railway Station",
  "Link zu Swansea Railway Station",
  "Посилання на Swansea Railway Station"
 ],
 "Link to Festo MR": [
  "Link do Festo MR",
  "Link zu Festo MR",
  "Посилання на Festo MR"
 ],
 "Link to My World": [
  "Link do My World",
  "Link zu My World",
  "Посилання на My World"
 ],
 "Link to Minigolf": [
  "Link do Minigolf",
  "Link zu Minigolf",
  "Посилання на Minigolf"
 ],
 "Sebastian S. | XR Developer | StarSky Works": [
  "Sebastian S. | Programista XR | StarSky Works",
  "Sebastian S. | XR-Entwickler | StarSky Works",
  "Sebastian S. | XR-розробник | StarSky Works"
 ],
 "Portfolio | StarSky Works": [
  "Portfolio | StarSky Works",
  "Portfolio | StarSky Works",
  "Портфоліо | StarSky Works"
 ],
 "Research journal": [
  "Dziennik badawczy",
  "Forschungsjournal",
  "Дослідницький щоденник"
 ],
"What can a match tell us about a conversation?": [
  "Co dopasowanie mówi o przyszłej rozmowie?",
  "Was verrät ein Match über ein Gespräch?",
  "Що взаємна симпатія говорить про майбутню розмову?"
 ],
 "Two people can like each other’s profiles without knowing how it will feel to sit across a table together. In my MSc dissertation at Swansea University, I explored that gap. Four ideas from my literature review shaped the virtual café I built for PresenceLab.": [
  "Dwie osoby mogą polubić swoje profile i nadal nie wiedzieć, jak będą się czuły przy wspólnym stoliku. Tę lukę badałem w pracy magisterskiej na Swansea University. Cztery wątki z przeglądu literatury wpłynęły na projekt wirtualnej kawiarni PresenceLab.",
  "Zwei Menschen können einander auf einer Dating-App ein Like geben. Wie es sich anfühlt, gemeinsam an einem Tisch zu sitzen, bleibt offen. Dieser Frage ging ich in meiner Masterarbeit an der Swansea University nach. Vier Gedanken aus der Literatur prägten mein virtuelles Café in PresenceLab.",
  "Двоє людей можуть вподобати профілі одне одного й досі не знати, як почуватимуться за одним столиком. Це питання я досліджував у магістерській роботі в Університеті Свонсі. Чотири ідеї з огляду літератури вплинули на те, як я спроєктував віртуальну кав’ярню PresenceLab."
 ],
 "Why do we keep checking?": [
  "Dlaczego ciągle zaglądamy do aplikacji?",
  "Warum schauen wir immer wieder nach?",
  "Чому ми знову відкриваємо застосунок?"
 ],
 "You open an app for ten seconds to check for a reply. You do it twelve times. Someone else spends the same two minutes writing one message. A counter records two minutes in both cases. Which experience would you want a dating app to encourage?": [
  "Zaglądasz na dziesięć sekund, żeby sprawdzić, czy ktoś odpisał. Robisz to dwanaście razy. Ktoś inny przez te same dwie minuty pisze jedną wiadomość. Licznik w obu przypadkach pokaże dwie minuty. Które zachowanie powinna wspierać aplikacja randkowa?",
  "Du schaust zwölfmal für je zehn Sekunden nach, ob eine Antwort da ist. Jemand anderes schreibt in derselben Zeit eine einzige Nachricht. In beiden Fällen zählt die App zwei Minuten. Welches Verhalten sollte eine Dating-App fördern?",
  "Ти дванадцять разів відкриваєш застосунок на десять секунд, щоб перевірити, чи є відповідь. Хтось інший витрачає ці ж дві хвилини на одне повідомлення. Лічильник в обох випадках покаже дві хвилини. Яку поведінку варто заохочувати в застосунку для знайомств?"
 ],
 "In a survey of 411 young adults, Wadsley and colleagues found that different motives predicted how often people checked social networks and how long they stayed. Frequent checking was linked to social comparison, concern about missing out and the appeal of enjoyable content.": [
  "W badaniu 411 młodych dorosłych Wadsley i współautorzy powiązali częstotliwość zaglądania do mediów społecznościowych i czas korzystania z nich z różnymi motywami. Częstemu sprawdzaniu towarzyszyły m.in. porównywanie się z innymi, obawa, że coś nas ominie, i chęć znalezienia ciekawych treści.",
  "In einer Befragung von 411 jungen Erwachsenen fanden Wadsley und sein Team unterschiedliche Motive für die Häufigkeit und die Dauer der Nutzung sozialer Netzwerke. Wer oft nachschaute, wollte sich etwa mit anderen vergleichen, nichts verpassen oder unterhaltsame Inhalte finden.",
  "Опитавши 411 молодих дорослих, Водслі та колеги виявили, що частота перевірок соцмереж і тривалість користування пов’язані з різними мотивами. Часті перевірки були пов’язані з порівнянням себе з іншими, страхом щось пропустити й пошуком цікавого контенту."
 ],
 "The study covered social networks broadly. I took a question from it into dating design. Once a conversation starts, what else competes for your attention? In PresenceLab you choose one of three characters. Once seated, you see no further profiles, match scores or prompts to keep browsing.": [
  "Badanie dotyczyło ogólnie sieci społecznościowych. Przy projektowaniu spotkania zadałem sobie pytanie, co jeszcze walczy o uwagę, gdy rozmowa już trwa. W PresenceLab wybierasz jedną z trzech postaci. Przy stoliku nie widzisz już kolejnych profili, ocen dopasowania ani zachęt do dalszego przeglądania.",
  "Die Studie untersuchte soziale Netzwerke allgemein. Für mein Projekt fragte ich mich, was während eines Gesprächs noch um Aufmerksamkeit konkurriert. In PresenceLab wählt man eine von drei Figuren. Am Tisch erscheinen keine weiteren Profile, Kompatibilitätswerte oder Aufforderungen zum Weitersuchen.",
  "Дослідження стосувалося соцмереж загалом. Для свого проєкту я поставив питання, що ще відволікає людину, коли розмова вже почалася. У PresenceLab ти обираєш одного з трьох персонажів. За столиком більше немає нових профілів, оцінок сумісності чи закликів гортати далі."
 ],
 "What gets lost in a profile?": [
  "Co umyka w profilu?",
  "Was fehlt im Profil?",
  "Чого не видно у профілі?"
 ],
 "A profile can tell you that someone likes coffee. It takes a little history for “the usual?” to mean something between two people.": [
  "Z profilu dowiesz się, że ktoś lubi kawę. Żeby pytanie „to co zawsze?” nabrało dla dwojga ludzi znaczenia, muszą już coś razem przeżyć.",
  "Im Profil steht vielleicht, dass jemand Kaffee mag. Bis die Frage „Wie immer?“ für zwei Menschen etwas bedeutet, braucht es eine gemeinsame Geschichte.",
  "У профілі можна прочитати, що людина любить каву. Щоб запитання «Як завжди?» набуло значення для двох людей, їм потрібна спільна історія."
 ],
 "De Ridder describes how dating platforms turn parts of our intimate lives into data. What an app asks us to record helps shape what a stranger can notice first. Vetere and colleagues approached intimacy from the other end, studying people already close to one another. A small gesture could carry meaning because the pair shared its context.": [
  "De Ridder opisuje, jak aplikacje randkowe zamieniają elementy życia intymnego w dane. Pytania w formularzu wpływają na to, co obca osoba zauważy jako pierwsze. Vetere i współautorzy przyjrzeli się ludziom, którzy już byli sobie bliscy. Drobny gest mógł mieć znaczenie dzięki wspólnej historii.",
  "De Ridder beschreibt, wie Dating-Plattformen Teile unseres Intimlebens in Daten übersetzen. Die Profilfragen prägen den ersten Eindruck. Vetere und sein Team untersuchten Menschen, die sich bereits nahestanden. Eine kleine Geste konnte viel bedeuten, weil beide ihren Kontext kannten.",
  "Де Ріддер описує, як платформи знайомств перетворюють частину нашого інтимного життя на дані. Запитання анкети впливають на перше враження. Ветере та колеги вивчали людей, які вже були близькими. Маленький жест міг багато означати завдяки спільному досвіду."
 ],
 "How much context can two strangers build in a few minutes? I gave the dialogue model access to recent turns so the character could return to a detail mentioned earlier. I cleared that context between sessions. That let me explore the beginnings of conversational continuity within a single meeting.": [
  "Ile wspólnego kontekstu da się stworzyć w kilka minut? Model dialogowy dostawał ostatnie wypowiedzi, więc postać mogła wrócić do wcześniej wspomnianego szczegółu. Między sesjami czyściłem ten kontekst. Dzięki temu mogłem badać, jak w trakcie jednego spotkania powstaje ciągłość rozmowy.",
  "Wie viel gemeinsamen Kontext kann man in wenigen Minuten aufbauen? Ich gab dem Dialogmodell die letzten Gesprächsbeiträge mit, damit die Figur frühere Details aufgreifen konnte. Zwischen den Sitzungen löschte ich diesen Kontext. So konnte ich untersuchen, wie ein Gespräch innerhalb eines Treffens einen roten Faden entwickelt.",
  "Скільки спільного контексту можна створити за кілька хвилин? Модель отримувала попередні репліки, щоб персонаж міг згадати раніше озвучену деталь. Між сеансами я очищав цей контекст. Так я міг дослідити, як окремі репліки стають цілісною розмовою протягом однієї зустрічі."
 ],
 "Who is across the table?": [
  "Kto siedzi naprzeciwko?",
  "Wer sitzt mir gegenüber?",
  "Хто сидить навпроти?"
 ],
 "Close your eyes in the café. If the voice picks up where you left off, how much of the feeling that someone is there survives? I use this thought experiment to separate two experiences that are easy to confuse in VR.": [
  "Zamknij oczy w kawiarni. Jeśli głos podejmie urwany wątek, ile zostanie z poczucia, że ktoś jest obok? Ten eksperyment myślowy pomaga mi rozdzielić dwa doświadczenia, które w VR łatwo pomylić.",
  "Schließ im Café die Augen. Wenn die Stimme den letzten Gedanken aufgreift, wie viel vom Gefühl der Anwesenheit bleibt? Mit diesem Gedankenexperiment trenne ich zwei Erlebnisse, die man in VR leicht verwechselt.",
  "Заплющ очі в кав’ярні. Якщо голос підхопить твою думку, наскільки збережеться відчуття, що поруч хтось є? Цей уявний експеримент допомагає розрізнити два відчуття, які у VR легко сплутати."
 ],
 "Lee distinguishes physical presence from social presence. Biocca and colleagues ask how people notice and respond to one another. In a striking experiment by Froese and colleagues, pairs of people could recognise a partner through reciprocal movement even with very little sensory information.": [
  "Lee odróżnia obecność fizyczną od społecznej. Biocca i współautorzy pytają, jak ludzie zauważają siebie nawzajem i na siebie reagują. W eksperymencie Froesego i współautorów uczestnicy potrafili rozpoznać partnera dzięki wzajemnym reakcjom na ruch, choć docierało do nich bardzo mało bodźców.",
  "Lee unterscheidet physische und soziale Präsenz. Biocca und sein Team fragen, wie Menschen einander wahrnehmen und aufeinander reagieren. In einem Experiment von Froese und Kollegen erkannten Menschen ihr Gegenüber anhand wechselseitiger Bewegungen, obwohl sie nur sehr wenige Sinneseindrücke erhielten.",
  "Лі розрізняє фізичну та соціальну присутність. Біокка й колеги досліджують, як люди помічають одне одного та реагують. В експерименті Фрезе та колег учасники могли розпізнати партнера завдяки взаємним рухам навіть за мінімальної кількості сенсорних сигналів."
 ],
 "Their partners were human. Mine was an AI character. I used speech and lip synchronisation to give the voice a visible source, then asked participants separately whether the exchange felt responsive and whether they sensed another being there. A convincing reply could earn two different answers.": [
  "Tam po obu stronach byli ludzie. W moim badaniu rozmówcą była postać sterowana przez AI. Zsynchronizowałem ruch ust z mową, żeby głos miał widoczne źródło. Osobno pytałem, czy postać reagowała na wypowiedzi i czy uczestnik czuł czyjąś obecność. Po tej samej rozmowie odpowiedzi mogły się różnić.",
  "Dort interagierten zwei Menschen. In meinem Café saß den Teilnehmenden eine KI-Figur gegenüber. Ich synchronisierte die Lippen mit der Stimme und fragte getrennt, ob die Figur auf das Gesagte einging und ob die Teilnehmenden die Anwesenheit eines Gegenübers spürten. Die Antworten konnten unterschiedlich ausfallen.",
  "У тому експерименті спілкувалися двоє людей. У моєму співрозмовником був персонаж зі ШІ. Я синхронізував рух губ із мовленням, щоб було видно джерело голосу. Окремо запитував, чи персонаж реагував на сказане і чи відчувалася чиясь присутність. Відповіді могли різнитися."
 ],
 "Where does consent end?": [
  "Gdzie kończy się zgoda?",
  "Wie weit reicht Zustimmung?",
  "Де закінчується згода?"
 ],
 "If two people agree to sit close together in VR, what have they agreed to when they meet in person?": [
  "Jeśli dwie osoby zgadzają się usiąść blisko siebie w VR, na co wyraziły zgodę podczas późniejszego spotkania na żywo?",
  "Zwei Menschen sitzen in VR einvernehmlich eng beieinander. Wozu haben sie damit bei einem späteren persönlichen Treffen eingewilligt?",
  "Якщо двоє людей погодилися сидіти поруч у VR, на що вони дали згоду під час подальшої зустрічі наживо?"
 ],
 "In workshops with 17 women and/or LGBTQIA+ participants, Tebbe and colleagues heard concerns about how people might carry expectations from a virtual date into a physical meeting. I took a simple design principle from this work. Each change of setting calls for a fresh choice.": [
  "Na warsztatach Tebbe i współautorów 17 osób, wśród nich kobiety i osoby LGBTQIA+, mówiło o obawach związanych z przenoszeniem oczekiwań z wirtualnej randki na spotkanie na żywo. Wyciągnąłem z tego prostą zasadę projektową. Zmiana kontekstu wymaga ponownego wyboru.",
  "In Workshops mit 17 Frauen und/oder LGBTQIA+-Personen hörten Tebbe und sein Team von der Sorge, Erwartungen aus einem virtuellen Date könnten sich auf ein persönliches Treffen übertragen. Daraus leite ich eine Gestaltungsregel ab. Bei jedem Wechsel des Rahmens sollten beide neu entscheiden können.",
  "На воркшопах Теббе та колег 17 учасників, серед яких були жінки та люди з ЛГБТКІА+ спільноти, висловлювали побоювання щодо перенесення очікувань із віртуального побачення на особисту зустріч. Звідси мій принцип проєктування. Кожна зміна контексту потребує нового рішення."
 ],
 "The café session lasted up to four and a half minutes and ended without a contact exchange. A human version would introduce a decision the prototype never faced. I would ask each person privately whether they wanted another conversation, keeping the option to leave as easy to find as the option to continue.": [
  "Sesja w kawiarni trwała do czterech i pół minuty i kończyła się bez wymiany kontaktów. W wersji dla dwojga ludzi pojawiłaby się nowa decyzja. Każdą osobę z osobna zapytałbym, czy chce kolejnej rozmowy. Wyjście powinno być równie łatwe do znalezienia jak kontynuacja.",
  "Das Gespräch im Café dauerte höchstens viereinhalb Minuten und endete ohne Austausch von Kontaktdaten. In einer Version für zwei Menschen käme eine Entscheidung hinzu. Ich würde beide getrennt fragen, ob sie ein weiteres Gespräch wünschen. Der Ausstieg sollte ebenso leicht zu finden sein wie die Fortsetzung.",
  "Сеанс у кав’ярні тривав до чотирьох з половиною хвилин і завершувався без обміну контактами. У версії для двох людей з’явився б новий вибір. Я б окремо запитав кожного, чи хоче він продовжити спілкування. Вийти має бути так само легко, як і продовжити."
 ],
 "See findings": [
  "Zobacz wyniki",
  "Ergebnisse ansehen",
  "Переглянути результати"
 ],
 "Sources": [
  "Literatura",
  "Quellen",
  "Джерела"
 ],
 "Read the research journal →": [
  "Czytaj dziennik badawczy →",
  "Zum Forschungsjournal →",
  "Читати щоденник дослідження →"
 ],
 "Back to contents ↑": [
  "Wróć do spisu treści ↑",
  "Zum Inhalt ↑",
  "До змісту ↑"
 ],
 "Conversation stages": [
  "Etapy rozmowy",
  "Gesprächsphasen",
  "Етапи розмови"
 ],
 "The virtual café in PresenceLab": [
  "Wirtualna kawiarnia w PresenceLab",
  "Das virtuelle Café in PresenceLab",
  "Віртуальна кав’ярня в PresenceLab"
 ],
 "Research journal | StarSky Works": [
  "Dziennik badawczy | StarSky Works",
  "Forschungsjournal | StarSky Works",
  "Дослідницький щоденник | StarSky Works"
 ]
})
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
 if(!n.parentElement.closest('body [lang="en"]')&&strings[key(n.data)])nodes.push([n,n.data])
}
function apply(){
 document.documentElement.lang=lang
 picker.value=lang
 document.title=window.tr(reverse.get(document.title)||document.title)
 for(const [n,t] of nodes)n.data=(t.trim().startsWith(", started")&&lang!=="en"?" ":"")+t.replace(t.trim(),window.tr(t.trim()))
 for(const attr of ['aria-label','placeholder','title','alt']){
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

// Store the source section with the history entry, independent of the last hash.
;(()=>{
 const area=document.getElementById('content')
 const handle=()=>area&&getComputedStyle(area).display!=='contents'?area:document.scrollingElement
 const page=location.pathname.split('/').pop()||'index.html'
 const labels={'journal.html':'Research journal','university.html':'All projects','presence-lab.html':'PresenceLab','basketball.html':'Basketball XR','csar.html':'CSAR','starsky.html':'StarSky Web','project-vii.html':'Project VII','freelance.html':'Digital & 3D projects','hardware.html':'PC workshop','lab.html':'StarSky Lab'}
 const sections={home:'Home',work:'Selected work',services:'Services',about:'About',contact:'Contact'}
 const back=document.querySelector('.top .back')
 const lang=document.querySelector('.language')
 const plain=e=>!e.defaultPrevented&&e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey
 const remember=(extra,url=location.href)=>history.replaceState({...history.state,...extra},'',url)
 let parent=history.state?.parent57
 try{
  const hop=JSON.parse(sessionStorage.getItem('hop57'))
  sessionStorage.removeItem('hop57')
  if(hop?.to===location.href&&Date.now()-hop.time<45000&&new URL(hop.from).origin===location.origin){
   parent=hop
   remember({parent57:hop})
  }
 }catch{}
 function bindReturn(button,source){
  const fallback=new URL(button.href||location.href,location.href)
  const name=source?.label||sections[fallback.hash.slice(1)]||labels[fallback.pathname.split('/').pop()]||'Home'
  if(source)button.href=source.from
  const label=()=>{button.textContent='← '+window.tr(name)}
  label()
  lang?.addEventListener('change',label)
  if(source)button.addEventListener('click',e=>{
   if(!plain(e)||history.length<2||button.href!==source.from)return
   if(page==='index.html'&&location.hash!==new URL(source.to).hash)return
   e.preventDefault()
   history.back()
  })
 }
 if(back){
  bindReturn(back,parent)
  const main=document.querySelector('main')
  const isService=['freelance.html','hardware.html'].includes(page)
  const category=isService?'services':'work'
  const trail=document.createElement('div')
  trail.className='trail57'
  const categoryLink=document.createElement('a')
  categoryLink.href='index.html#'+category
  const current=document.createElement('span')
  current.setAttribute('aria-current','page')
  const update=()=>{
   categoryLink.textContent=window.tr(sections[category])
   current.textContent=window.tr(labels[page]||document.title.split('|')[0])
  }
  update()
  lang?.addEventListener('change',update)
  trail.append(categoryLink,document.createTextNode(' / '),current)
  main?.prepend(trail)
  const brand=document.querySelector('.brand')
  brand?.setAttribute('aria-label','StarSky Works')
  if(brand)brand.after(back)
 }else if(parent&&location.hash==='#contact'){
  const button=document.querySelector('.return57')
  if(button){button.hidden=false;bindReturn(button,parent)}
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]')
  if(!a||!plain(e)||a.target||a.download||a.origin!==location.origin)return
  if(a===back&&!parent)return
  if(back&&parent&&history.length>1&&!a.classList.contains('brand')){
   const prev=new URL(parent.from)
   if(a.pathname===prev.pathname&&(!a.hash||a.hash===prev.hash)&&(!a.search||a.search===prev.search)){
    e.preventDefault()
    history.back()
    return
   }
  }
  if(a.pathname===location.pathname&&a.search===location.search){
   if(!back||!a.hash)return
   const target=document.getElementById(a.hash.slice(1))
   if(!target)return
   e.preventDefault()
   remember({},a.href)
   target.tabIndex=-1
   target.focus({preventScroll:true})
   target.scrollIntoView({block:'start'})
   return
  }
  if(!a.pathname.endsWith('.html'))return
  const section=a.closest('section,main')?.id
  const label=labels[page]||sections[section]||'Home'
  const from=new URL(location.href)
  if(area&&sections[section])from.hash=section
  const saved={y:handle().scrollTop,details:[...document.querySelectorAll('details')].map(d=>d.open)}
  remember({starskyReturn:saved},from.href)
  try{sessionStorage.setItem('hop57',JSON.stringify({from:from.href,to:a.href,time:Date.now(),label}))}catch{}
 })
 addEventListener('pageshow',()=>{
  const saved=history.state?.starskyReturn
  if(!saved)return
  document.querySelectorAll('details').forEach((el,i)=>{el.open=!!saved.details?.[i]})
  requestAnimationFrame(()=>requestAnimationFrame(()=>handle().scrollTo({top:saved.y,behavior:'instant'})))
  remember({starskyReturn:null})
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
