// The order follows the project catalogue, including the featured project.
const contributions = {
  presence: [
    "MSc research|Badania magisterskie|Masterarbeit|Магістерське дослідження",
    "VR development and pilot study|Aplikacja VR i badanie pilotażowe|VR-Entwicklung und Pilotstudie|Розробка VR і пілотне дослідження",
    "Swansea University · Unity 2022.3 LTS · C# · OpenXR · Meta Quest",
  ],
  csar: [
    "University team project|Projekt zespołowy na studiach|Hochschulteam|Командний проєкт",
    "Instructor dialogue and captions|Dialogi instruktora i napisy|Dialoge und Untertitel|Діалоги інструктора та субтитри",
  ],
  basketball: [
    "Internship and university|Praktyki i studia|Praktikum und Studium|Стажування та навчання",
    "AR prototype, VR gameplay and scoring|Prototyp AR, tryb VR i punktacja|AR-Prototyp, VR-Spiel und Punktewertung|Прототип AR, гра у VR та підрахунок балів",
  ],
  tesla: [
    "Imersifi internship|Praktyki w Imersifi|Praktikum bei Imersifi|Стажування в Imersifi",
    "Room mapping and vehicle interactions|Mapowanie pomieszczenia i interakcje z autem|Raumerfassung und Fahrzeuginteraktionen|Сканування кімнати та взаємодія з авто",
  ],
  starsky: [
    "Personal project|Projekt własny|Eigenes Projekt|Власний проєкт",
    "Interface design and WebGL development|Projekt interfejsu i programowanie WebGL|Interface-Design und WebGL-Entwicklung|Дизайн інтерфейсу та розробка WebGL",
  ],
  vii: [
    "Personal build|Projekt własny|Eigener PC|Власна збірка",
    "Component selection, assembly and cooling|Dobór części, montaż i chłodzenie|Komponentenwahl, Montage und Kühlung|Підбір деталей, складання та охолодження",
  ],
};
function projectGuide(key) {
  const index = projects.findIndex((p) => p[0] === key);
  if (index < 0) return;
  const [kind, role, stack] = contributions[key];
  const intro = el(".opening59>div,.reading .intro,.projectCover");
  const heading = intro.querySelector("h1");
  main.querySelector("dl.facts58,dl.meta")?.remove();
  if (key !== "presence") intro.querySelector(".eyebrow")?.remove();
  if (key === "tesla") intro.querySelector("b")?.remove();

  if (key !== "presence") heading.insertAdjacentHTML("beforebegin", mark(kind));
  heading.insertAdjacentHTML(
    "afterend",
    '<div class="scopeNote"><span>' +
      t("My role|Moja rola|Meine Rolle|Моя роль") +
      "</span> " +
      t(role) +
      "<small>" +
      (stack || details[key][0]) +
      "</small></div>",
  );
  main.querySelector(".next57")?.remove();
  const turn = (step, label) => {
    const project =
      projects[(index + step + projects.length) % projects.length];
    return (
      '<a data-step="' +
      step +
      '" href="#' +
      project[0] +
      '"><small>' +
      t(label) +
      "</small>" +
      project[1] +
      (step > 0 ? icon("right") : icon("back")) +
      "</a>"
    );
  };
  main.insertAdjacentHTML(
    "beforeend",
    '<div role="navigation" class="turns" aria-label="' +
      t("Projects|Projekty|Projekte|Проєкти") +
      '">' +
      turn(
        -1,
        "Previous project|Poprzedni projekt|Vorheriges Projekt|Попередній проєкт",
      ) +
      turn(
        1,
        "Next project|Następny projekt|Nächstes Projekt|Наступний проєкт",
      ) +
      "</div>",
  );
}
const faqData = {
  xr: [
    "What should a prototype demonstrate?|Co powinien pokazać prototyp?|Was soll der Prototyp zeigen?|Що має показати прототип?",
    "Describe one task a user should complete, the headset and how you would recognise success.|Opisz jedno zadanie użytkownika, model gogli i to, po czym poznamy, że zadanie zostało wykonane.|Nenne eine Aufgabe, das Headset und das Erfolgskriterium.|Опишіть завдання, гарнітуру та критерій успіху.",
  ],
  games: [
    "Can I start with one mechanic?|Czy wystarczy jedna mechanika?|Reicht eine Spielmechanik?|Чи достатньо однієї механіки?",
    "Yes. Describe the controls, the goal and your target device.|Tak. Opisz sterowanie, cel gry i urządzenie docelowe.|Ja. Beschreibe Steuerung, Ziel und Gerät.|Так. Опишіть керування, мету та пристрій.",
  ],
  web: [
    "Can I keep my existing site?|Czy mogę zachować obecną stronę?|Kann ich meine Website behalten?|Чи можна залишити поточний сайт?",
    "Share the public URL and tell me what should stay. I can then assess which parts can be reused.|Podaj adres strony i napisz, co ma zostać. Sprawdzę, które elementy da się wykorzystać.|Teile die URL und was bleiben soll. Ich prüfe, was sich übernehmen lässt.|Надішліть адресу сайту та вкажіть, що залишити. Я оціню можливості.",
  ],
  design: [
    "Do I need a design brief?|Czy potrzebuję briefu?|Brauche ich ein Briefing?|Чи потрібен бриф?",
    "A brand name, audience and intended use are enough to start. Mention print sizes if relevant.|Na początek wystarczą nazwa marki, odbiorcy i zastosowanie. Przy druku podaj format.|Markenname, Zielgruppe und Einsatz reichen. Für Druck bitte das Format angeben.|Для початку вистачить назви, аудиторії та призначення. Для друку вкажіть формат.",
  ],
  print: [
    "Do I need a 3D model?|Czy potrzebuję modelu 3D?|Brauche ich ein 3D-Modell?|Чи потрібна 3D-модель?",
    "A sketch with dimensions is a good starting point. Mention loads, heat and any parts that must fit together.|Wystarczy szkic z wymiarami. Opisz obciążenia, temperaturę i elementy, które muszą do siebie pasować.|Eine bemaßte Skizze reicht. Nenne Belastung, Wärme und Passungen.|Достатньо ескізу з розмірами. Вкажіть навантаження, температуру та з’єднання.",
  ],
  build: [
    "Can I reuse components?|Czy mogę użyć swoich części?|Kann ich Teile übernehmen?|Чи можна використати мої деталі?",
    "List the exact models and your case size so I can check compatibility.|Podaj dokładne modele oraz rozmiar obudowy, żebym mógł sprawdzić zgodność.|Nenne Modelle und Gehäusegröße für die Kompatibilitätsprüfung.|Вкажіть моделі й розмір корпусу, щоб перевірити сумісність.",
  ],
  repair: [
    "What should I include?|Co podać w zgłoszeniu?|Was soll ich angeben?|Що вказати в запиті?",
    "Include the device model, symptoms and when they started. Leave passwords out of your message.|Podaj model, objawy i kiedy się pojawiły. Nie przesyłaj haseł.|Nenne Modell, Symptome und Beginn. Keine Passwörter senden.|Вкажіть модель, симптоми й час появи. Не надсилайте паролі.",
  ],
};
function serviceHelp(key) {
  const [question, answer] = faqData[key];
  const second = ["build", "repair", "print"].includes(key)
    ? [
        "Where should I send parts?|Gdzie wysłać części?|Wohin schicke ich Teile?|Куди надіслати деталі?",
        "Please wait until we agree on availability and delivery arrangements.|Poczekaj, aż ustalimy dostępność i sposób przekazania.|Bitte warte, bis wir Verfügbarkeit und Übergabe geklärt haben.|Спершу узгодимо доступність і спосіб передачі.",
      ]
    : [
        "How do I get a quote?|Jak uzyskać wycenę?|Wie bekomme ich ein Angebot?|Як отримати оцінку?",
        "Send a short description and any deadline. I’ll review the scope and ask about missing details before quoting.|Wyślij krótki opis i ewentualny termin. Przed wyceną dopytam o brakujące szczegóły.|Schick eine Beschreibung und einen Termin. Vor dem Angebot kläre ich offene Fragen.|Надішліть опис та термін. Перед оцінкою я уточню деталі.",
      ];
  const links = { print: "portfolio/hardware", repair: "portfolio/hardware" };
  return (
    '<div class="serviceHelp">' +
    (links[key]
      ? anchor(
          "#" + links[key],
          "3D & hardware gallery|Galeria 3D i sprzętu|3D- und Hardwaregalerie|Галерея 3D та обладнання",
        )
      : "") +
    "<h2>FAQ</h2>" +
    [[question, answer], second]
      .map(
        ([q, a]) =>
          "<details><summary>" +
          t(q) +
          "</summary><p>" +
          t(a) +
          "</p></details>",
      )
      .join("") +
    "</div>"
  );
}

function viewer(a) {
  const scope = a.closest(".collection,.reading,.realWork") || main;
  const slides = [...scope.querySelectorAll("[data-zoom]")].filter(
    (x) => !x.closest("[hidden]"),
  );
  let index = slides.indexOf(a),
    start;
  const dialog = document.createElement("dialog");
  dialog.className = "viewer";
  dialog.setAttribute(
    "aria-label",
    t("Image preview|Podgląd obrazu|Bildvorschau|Перегляд зображення"),
  );
  const control = (name, label, content) =>
    '<button type="button" class="' +
    name +
    '" aria-label="' +
    t(label) +
    '">' +
    content +
    "</button>";
  dialog.innerHTML =
    control("closeSlide", "Close|Zamknij|Schließen|Закрити", "×") +
    '<img><div class="slideBar">' +
    control(
      "prevSlide",
      "Previous image|Poprzednie zdjęcie|Vorheriges Bild|Попереднє фото",
      icon("back"),
    ) +
    '<p aria-live="polite"></p>' +
    control(
      "nextSlide",
      "Next image|Następne zdjęcie|Nächstes Bild|Наступне фото",
      icon("right"),
    ) +
    "</div>";
  const image = dialog.querySelector("img");
  function move(step) {
    index = (index + step + slides.length) % slides.length;
    const item = slides[index],
      brand = item
        .closest("figure")
        ?.querySelector("figcaption h4")?.textContent;
    image.alt = item.innerText.trim() || item.querySelector("img")?.alt || "";
    image.src = item.href;
    dialog.querySelector("p").textContent =
      (slides.length > 1 ? index + 1 + " / " + slides.length + "   " : "") +
      (brand && !image.alt.includes(brand) ? brand + " / " : "") +
      image.alt;
  }
  dialog.querySelector(".closeSlide").onclick = () => dialog.close();
  for (const [cls, step] of [
    ["prevSlide", -1],
    ["nextSlide", 1],
  ]) {
    const button = dialog.querySelector("." + cls);
    button.hidden = slides.length < 2;
    button.onclick = () => move(step);
  }
  dialog.onkeydown = (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      move(e.key === "ArrowRight" ? 1 : -1);
    }
  };
  image.onpointerdown = (e) => {
    if (!e.isPrimary) {
      start = null;
      return;
    }
    start = e;
    image.setPointerCapture(e.pointerId);
  };
  image.onpointercancel = () => (start = null);
  image.ondragstart = () => false;
  image.onpointerup = (e) => {
    if (!start || start.pointerId !== e.pointerId) return;
    const dx = e.clientX - start.clientX,
      dy = e.clientY - start.clientY;
    if (Math.abs(dx) > 44 && Math.abs(dx) > 1.5 * Math.abs(dy))
      move(dx < 0 ? 1 : -1);
    start = null;
  };
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
  dialog.onclose = () => {
    dialog.remove();
    if (a.isConnected) a.focus({ preventScroll: true });
  };
  document.body.append(dialog);
  move(0);
  dialog.showModal();
}
