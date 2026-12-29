// Canonical routes on the server. Portable previews keep fragment navigation.
const hosted = /^https?:$/.test(location.protocol);
const routes = {
  home: "/",
  portfolio: "/portfolio/",
  services: "/services/",
  about: "/about/",
  contact: "/contact/",
  "contact/jobs": "/contact/jobs/",
  journal: "/portfolio/presencelab/research/",
  archive: "/portfolio/archive/",
};
for (const [id] of services) routes[id] = "/services/" + id + "/";
for (const [id] of projects)
  routes[id] = "/portfolio/" + (id === "presence" ? "presencelab" : id) + "/";
function pageKey() {
  const fragment = location.hash.slice(1);
  if (fragment === "work") return "portfolio";
  if (fragment) return fragment;
  return (
    Object.keys(routes).find(
      (k) => routes[k] === location.pathname.replace(/index\.html$/, ""),
    ) || "home"
  );
}
function pageUrl(key) {
  if (!hosted) return "#" + key;
  if (Object.hasOwn(routes, key)) return routes[key];
  return (routes[key.split("/")[0]] || "/") + "#" + key;
}
function wireLinks(node = document) {
  if (!hosted) return;
  node.querySelectorAll('a[href^="#"]:not(.skip)').forEach((a) => {
    const key = a.hash.slice(1);
    a.dataset.route = key;
    a.href = pageUrl(key);
  });
}
function meta(key) {
  const route =
    key === "contact" && pageKey() === "contact/jobs" ? "contact/jobs" : key;
  const canonical = "https://starskyworks.com" + routes[route];
  const descriptions = {
    home: "Sebastian Sitarski develops VR and mixed reality applications for Meta Quest, interactive simulations and games in Unity.",
    portfolio:
      "Explore Sebastian Sitarski’s VR and Unity projects, from conversational AI in PresenceLab to interactive training and gameplay.",
    services:
      "Request a quote for XR, game development, branding, websites, 3D printing, custom PC builds or repairs.",
    starsky:
      "How Sebastian Sitarski built a responsive WebGL landscape with dynamic lighting, reflections and motion controls.",
  };
  const details = {
    contact:"Discuss a project with Sebastian Sitarski. Share your brief, timing and budget by email or WhatsApp.",
    "contact/jobs":"Contact Sebastian Sitarski about software development roles in Unity, C#, virtual reality and interactive simulations.",
    about:"Meet Sebastian Sitarski, a Unity and C# developer with an MSc in Virtual Reality and experience building mixed reality prototypes for Meta Quest.",
    archive:"Browse the StarSky Works project archive, including university experiments, game prototypes and interactive simulations.",
    presence:"Explore PresenceLab, a Meta Quest VR cafe built to study social presence through conversation, hand tracking and real-time lip sync.",
    journal:"Read the research behind PresenceLab, from building a conversational VR character to a pilot study of social presence on Meta Quest.",
    csar:"See how Sebastian built a virtual instructor dialogue and caption system for a team training simulation at Swansea University.",
    basketball:"An AR basketball prototype developed at Imersifi, expanded at university with a VR mode, adjustable hoop and shot statistics.",
    tesla:"Explore a mixed reality showroom prototype for Meta Quest, with a virtual car placed in the room and interactive doors and lights.",
    vii:"Inside Project VII, a compact ITX workstation built around a Ryzen 9 7950X and an RTX 4080 Super for development and 3D work.",
    xr:"Commission a Unity prototype, VR training experience or mixed reality simulation for Meta Quest. Explore examples and request a quote.",
    web:"Plan a responsive business website or portfolio with StarSky Works. Share the pages, features and timeline you have in mind.",
    games:"Discuss a Unity game prototype, gameplay mechanics or level design with Sebastian Sitarski and request a quote.",
    design:"Explore logo design, visual identity, graphics and banners from StarSky Works. Send your brand brief for a quote.",
    print:"Request a custom 3D model or print. Share your dimensions, intended use and material preferences with StarSky Works.",
    build:"Plan a custom PC for games, development or creative work. Share your budget and requirements for a tailored build.",
    repair:"Describe a PC fault or planned upgrade and discuss diagnostics, repairs and servicing with StarSky Works.",
  };
  const pageTitles = {
    about:"Sebastian Sitarski | Unity and XR developer",
    portfolio:"Unity, XR and design portfolio | StarSky Works",
    services:"XR, design and hardware services | StarSky Works",
    contact:"Contact StarSky Works | Project enquiries",
    presence:"PresenceLab | Social presence in VR on Meta Quest",
    journal:"PresenceLab VR research journal | Sebastian Sitarski",
    archive:"Project archive | StarSky Works",
    starsky:"Building StarSky | WebGL portfolio",
    home:"StarSky Works | XR development and interactive simulations",
  };
  const excerpt = main.querySelector(".lead,.intro p:not(.eyebrow),p:not(.eyebrow)")?.textContent.trim();
  const summary = (!lang && (details[route] || descriptions[route])) ||
    excerpt?.slice(0,200) || details[route] || descriptions[route];
  const title = route === "contact/jobs" ? t(jobsLabel) + " | Sebastian Sitarski"
    : (!lang && pageTitles[route]) || document.title;
  document.title = title;
  const shareImage = "https://starskyworks.com/share/" + (routes[route].split("/").filter(Boolean).join("-") || "home") + ".jpg";
  const schema = el("#schema");
  const project = projects.some(p => p[0] === key);
  const type = project ? "CreativeWork" : services.some(s => s[0] === key) ? "Service"
    : ({home:"WebSite",about:"AboutPage",portfolio:"CollectionPage",archive:"CollectionPage",contact:"ContactPage",journal:"Article"})[key] || "WebPage";
  const person = {"@type":"Person",name:"Sebastian Sitarski",url:"https://starskyworks.com/about/"};
  if (schema) schema.textContent = JSON.stringify({
    "@context":"https://schema.org","@type":type,image:shareImage,url:canonical,name:title,description:summary,
    ...(type === "Service" ? {provider:person} : {inLanguage:langs[lang]}),
    ...(project || key === "journal" ? {author:person} : {}),
    ...(key === "about" ? {mainEntity:person} : {})
  });
  document.querySelector("link[rel=canonical]").href = canonical;
  for (const [name, value] of Object.entries({
    "og:url": canonical,
    "og:title": title,
    "og:description": summary,
    description: summary,
    "og:image": shareImage, "og:image:alt":title, "twitter:title":title, "twitter:image":shareImage,
  })) {
    const target = document.querySelector(
        'meta[property="' + name + '"],meta[name="' + name + '"]',
      );
    if (value && target) target.content = value;
  }
}
const requests = {
  xr: [
    "VR",
    "Mixed reality|Rzeczywistość mieszana|Mixed Reality|Змішана реальність",
    "Training|Szkolenie|Training|Навчання",
  ],
  games: [
    "Prototype|Prototyp|Prototyp|Прототип",
    "Gameplay",
    "Level design|Projekt poziomu|Leveldesign|Дизайн рівнів",
  ],
  web: [
    "New website|Nowa strona|Neue Website|Новий сайт",
    "Redesign|Przebudowa|Redesign|Редизайн",
    "Maintenance|Utrzymanie|Wartung|Підтримка",
    "Consultation|Konsultacja|Beratung|Консультація",
  ],
  design: [
    "Logo|Logo|Logo|Логотип",
    "Brand identity|Identyfikacja|Markenauftritt|Айдентика",
    "Banners|Banery|Banner|Банери",
  ],
  print: [
    "I have a model|Mam model|Modell vorhanden|Є модель",
    "I need a model|Potrzebuję modelu|Modell benötigt|Потрібна модель",
    "Spare part|Część zamienna|Ersatzteil|Запчастина",
    "Prototype|Prototyp|Prototyp|Прототип",
  ],
  build: [
    "Gaming|Gry|Gaming|Ігри",
    "Workstation|Stacja robocza|Workstation|Робоча станція",
    "ITX",
    "Content creation|Tworzenie treści|Medienproduktion|Створення контенту",
  ],
  repair: [
    "Diagnostics|Diagnostyka|Diagnose|Діагностика",
    "Cooling|Chłodzenie|Kühlung|Охолодження",
    "Upgrade|Modernizacja|Aufrüstung|Оновлення",
  ],
};
function choices(d) {
  if (!d) return "";
  return (
    '<fieldset class="choices"><legend>' +
    t(
      "What do you need? · optional|Czego potrzebujesz? · opcjonalnie|Bedarf · optional|Що вам потрібно? · необов’язково",
    ) +
    "</legend>" +
    requests[d[0]]
      .map(
        (s, i) =>
          '<button type="button" aria-pressed="false" data-opt="' +
          i +
          '">' +
          t(s) +
          "</button>",
      )
      .join("") +
    "</fieldset>"
  );
}
function quickQuote(d) {
  const dock = document.createElement("aside");
  dock.className = "quoteDock";
  dock.innerHTML =
    '<button class="btn">' +
    t("Request a quote|Zapytaj o wycenę|Angebot anfragen|Запит на оцінку") +
    "</button><button>" +
    chatIcon +
    "WhatsApp</button>";
  document.body.append(dock);
  dock.firstChild.onclick = () => el(".briefLink").click();
  dock.lastChild.onclick = () => {
    if (el("#message").value.trim()) return el("#wa").click();
    const topic = t(d[2]);
    const intro = t(
      "Hi Sebastian, could we discuss a project?|Cześć Sebastian, możemy omówić projekt?|Hallo Sebastian, können wir ein Projekt besprechen?|Привіт, Себастьяне! Можемо обговорити проєкт?",
    );
    track("whatsapp_open", { topic: d[0] });
    window.open(
      "https://wa.me/" +
        numberWA +
        "?text=" +
        encodeURIComponent(
          [
            topic,
            intro,
            ...Array.from(
              main.querySelectorAll("[data-opt][aria-pressed=true]"),
              (o) => o.textContent,
            ),
          ].join("\n"),
        ),
      "_blank",
      "noopener,noreferrer",
    );
  };
  const update = () => {
    const quote = el(".briefLink").getBoundingClientRect();
    const top = el("form").getBoundingClientRect().top;
    dock.hidden =
      innerWidth > 850 ||
      scrollY < 55 ||
      top < innerHeight - 65 ||
      (quote.top < innerHeight - 20 &&
        quote.bottom > el("header").offsetHeight) ||
      !!el("form:focus-within");
  };
  update();
  const events = ["scroll", "resize", "focusin", "focusout"];
  events.forEach((name) =>
    window.addEventListener(name, update, { passive: true }),
  );
  return () => {
    events.forEach((name) => window.removeEventListener(name, update));
    dock.remove();
  };
}
function profile() {
  const role = (title, place, details) =>
    "<li><h3>" +
    t(title) +
    "</h3><span>" +
    place +
    "</span>" +
    (details ? "<p>" + t(details) + "</p>" : "") +
    "</li>";
  const experience =
    role(
      "Immersive Developer · Internship|Programista XR · Praktyki|XR-Entwickler · Praktikum|XR-розробник · Стажування",
      "Imersifi",
      "Mixed reality prototypes for Meta Quest.|Prototypy rzeczywistości mieszanej na Meta Quest.|Mixed-Reality-Prototypen für Meta Quest.|Прототипи змішаної реальності для Meta Quest.",
    ) +
    role(
      "Freelance designer & developer|Grafik i programista · Freelance|Freiberuflicher Designer und Entwickler|Дизайнер і розробник · Фриланс",
      "StarSky Works",
      "Websites, brand identities and custom PC builds.|Strony internetowe, identyfikacja wizualna i składanie komputerów.|Websites, visuelle Identitäten und individuelle PCs.|Сайти, айдентика та збірка ПК.",
    );
  const education =
    role("MSc Virtual Reality", "Swansea University") +
    role("BSc Computer Graphics, Vision and Games", "Aberystwyth University") +
    role("IT Technician|Technik informatyk|IT-Techniker|ІТ-технік", "Gdynia");
  const group = (title, rows) =>
    "<section><h2>" + t(title) + "</h2><ul>" + rows + "</ul></section>";
  return (
    '<section class="bio"><div>' +
    mark("Sebastian Sitarski / EU & UK") +
    '<h1>Software Developer</h1><p class="lead">' +
    t(
      "I build VR applications and interactive simulations in Unity and C#. My MSc research explored what makes a conversation with a virtual character feel personal.|Tworzę aplikacje VR i interaktywne symulacje w Unity i C#. W pracy magisterskiej badałem, co sprawia, że rozmowa z wirtualną postacią wydaje się osobista.|Ich entwickle VR-Anwendungen und interaktive Simulationen mit Unity und C#. In meiner Masterarbeit habe ich untersucht, wann sich ein Gespräch mit einer virtuellen Figur persönlich anfühlt.|Я створюю VR-застосунки й інтерактивні симуляції в Unity та C#. У магістерській роботі я дослідив, що робить розмову з віртуальним персонажем особистою.",
    ) +
    "</p><p>" +
    t(
      "I work in English and Polish.|Pracuję po polsku i angielsku.|Ich arbeite auf Englisch und Polnisch.|Працюю англійською та польською.",
    ) +
    '</p><div class="actions">' +
    btn("#portfolio", portfolioLink) +
    (assets["cv.pdf"] ? cv() : anchor("#contact/jobs", jobsLabel)) +
    anchor(linkedin, "LinkedIn") +
    '</div></div><div class="credentials">' +
    group(
      "Experience|Doświadczenie|Berufserfahrung|Досвід роботи",
      experience,
    ) +
    group("Education|Wykształcenie|Ausbildung|Освіта", education) +
    "</div></section>"
  );
}
const voice = [
  [
    "01",
    "Whisper",
    "Speech recognition|Rozpoznawanie mowy|Spracherkennung|Розпізнавання мовлення",
  ],
  ["02", "GPT-4o-mini", "Dialogue|Dialog|Dialog|Діалог"],
  [
    "03",
    "OpenAI TTS",
    "Speech synthesis|Synteza mowy|Sprachsynthese|Синтез мовлення",
  ],
  ["04", "OVR LipSync", "Lip movement|Ruch ust|Lippenbewegung|Рух губ"],
];
function voiceSummary() {
  return (
    '<details class="voice"><summary>' +
    t(
      "How the avatar responds|Jak odpowiada awatar|So antwortet der Avatar|Як відповідає аватар",
    ) +
    "</summary><div>" +
    voice
      .map(
        ([n, v, s]) =>
          "<div><small>" + n + "</small><b>" + v + "</b>" + t(s) + "</div>",
      )
      .join("") +
    "</div></details>"
  );
}
function compareScene() {
  const original = main.querySelector(".scene40");
  if (!original) return;
  const figure = document.createElement("figure");
  figure.className = "layersDemo";
  const label = t(
    "Reveal the foreground|Odsłoń pierwszy plan|Vordergrund einblenden|Показати передній план",
  );
  figure.innerHTML =
    "<figcaption>" +
    t("Behind the scenes|Od kulis|Hinter den Kulissen|За лаштунками") +
    '</figcaption><div class="cut"><img alt=""><span aria-hidden="true"></span><input aria-label="' +
    label +
    '" type="range" min="0" max="100" value="44"></div><small>' +
    t(
      "Drag to compare the original scene with the background used for parallax.|Przesuń suwak, by porównać oryginalną scenę z tłem użytym do paralaksy.|Vergleiche die Szene mit dem Hintergrund für den Parallaxeneffekt.|Порівняй оригінальну сцену з фоном для паралаксу за допомогою повзунка.",
    ) +
    "</small>";
  original.replaceWith(figure);
  const back = figure.querySelector("img");
  back.src = assets["landscape.webp"];
  back.alt = t(
    "Sky and water without the pillars|Niebo i woda bez filarów|Himmel und Wasser ohne Säulen|Небо та вода без колон",
  );
  back.after(original);
  const range = figure.querySelector("input");
  range.oninput = () => figure.style.setProperty("--cut", range.value + "%");
}
function upgradeStudy(k) {
  if (k === "starsky") compareScene();
  if (k === "presence") {
    const intro = el(".opening59");
    intro.insertAdjacentHTML("afterend", voiceSummary());
    const more = el('.reading a[href="#contact"]');
    if (more && history.state?.from === "xr") {
      more.href = "#xr";
      more.classList.add("back");
      more.textContent = t(
        "Return to XR enquiry|Wróć do zapytania XR|Zur XR-Anfrage|До запиту XR",
      );
    }
    main
      .querySelectorAll(".reading img:not([fetchpriority])")
      .forEach((i) => (i.loading = "lazy"));
  }
  if (k === "portfolio") {
    el(".workIndex .tiles").insertAdjacentHTML(
      "afterend",
      identityGallery() + studyList() + fabricationList(),
    );
    el(".workIndex h2").textContent = t(
      "Selected projects|Wybrane projekty|Ausgewählte Projekte|Вибрані проєкти",
    );
  }
}
function extras(k, d) {
  projectMedia(k);
  if (k === "archive") {
    const academic = el("#read-academic");
    for (const [id, title, desc] of studies)
      academic.insertAdjacentHTML(
        "beforeend",
        '<div class="row55" id="read-' +
          id +
          '"><h3>' +
          title +
          "</h3><p>" +
          t(desc) +
          "</p></div>",
      );
    for (const node of academic.querySelectorAll(".row55"))
      node.insertAdjacentHTML("beforeend", imageSet(node.id.slice(5)));
    el("#read-personal .jump55").insertAdjacentHTML(
      "beforeend",
      anchor("#portfolio/branding", visualTitle, "readlink"),
    );
  }
  if (k === "about") {
    const print = document.createElement("button");
    print.className = "printBio";
    print.textContent = t(
      "Print profile|Drukuj profil|Profil drucken|Друкувати профіль",
    );
    print.onclick = () => window.print();
    el(".credentials").append(print);
  }
  const cleanup = [];
  if (d) {
    cleanup.push(quickQuote(d));
    el(".service>div:first-child .back").insertAdjacentHTML(
      "afterend",
      '<div class="mobileSketch">' + blueprint(k) + "</div>",
    );
    const side = el(".brief>p");
    const art = document.createElement("div");
    side.replaceWith(art);
    art.className = "serviceArt";
    art.innerHTML = ["print", "repair", "build"].includes(k)
      ? studyModel(k)
      : '<div class="planDrawing">' + blueprint(k) + "</div>";
    side.remove();
  }
  if (k === "vii") {
    el(".studyArt").remove();
    el(".reading .intro").after(
      Object.assign(document.createElement("div"), {
        innerHTML: studyModel(k),
      }),
    );
  }
  if (el(".model")) cleanup.push(startModel(k));
  if (cleanup.length) {
    const before = stop;
    stop = () => {
      before();
      cleanup.forEach((fn) => fn());
    };
  }
}
function projectMedia(key) {
  const media = gallery[key];
  if (!media?.length)
    return upcomingPreview(key, el(".brief,.reading .intro,.projectCover"));
  const target = el(".brief,.reading .intro,.projectCover");
  if (!target) return;
  const strip = document.createElement("div");
  strip.className = "realWork";
  for (const item of media) {
    const image = new Image();
    image.loading = "lazy";
    image.alt = t(item.alt);
    image.src = assets[item.src] || item.src;
    const link = document.createElement("a");
    link.href = image.src;
    link.dataset.zoom = "1";
    link.append(image);
    strip.append(link);
  }
  if (el(".brief")) target.before(strip);
  else target.after(strip);
}

const upcoming = {
  print: "Print gallery|Galeria wydruków|Druckgalerie|Галерея виробів",
  build: "Build photos|Zdjęcia zestawów|PC-Fotos|Фото збірок",
  vii: "Project VII photos|Zdjęcia Project VII|Fotos von Project VII|Фото Project VII",
  csar: "Simulation footage|Nagranie symulacji|Simulation in Aktion|Запис симуляції",
  basketball: "Gameplay footage|Nagranie rozgrywki|Gameplay-Video|Запис гри",
  tesla:
    "Showroom demo|Prezentacja prototypu|Showroom-Demo|Демонстрація прототипу",
  repair: "Workshop gallery|Zdjęcia z serwisu|Werkstattgalerie|Фото майстерні",
};
function upcomingPreview(key, target) {
  if (!Object.hasOwn(upcoming, key)) return;
  const strip = document.createElement("div");
  strip.className = "upcoming";
  strip.innerHTML =
    '<span class="filmFrame" aria-hidden="true"><svg viewBox="0 0 42 32" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="36" height="26" rx="4"/>' +
    (["csar", "tesla", "basketball"].includes(key)
      ? '<path d="M17 10 L27 16 17 22Z"/>'
      : '<circle cx="27" cy="11" r="3"/><path d="M4 23l10-10 9 9 5-5 10 9"/>') +
    "</svg></span><strong>" +
    t(upcoming[key]) +
    "</strong><span>" +
    t("Coming soon|Wkrótce|Demnächst|Незабаром") +
    "</span>";
  if (el(".brief")) target.before(strip);
  else target.after(strip);
}

// A small repeatable cloud mask moves independently of the fixed landscape.
function skyVeil() {
  if (document.querySelector(".skyVeil") || paused) return;
  const tile = cloudField(),
    c = tile.getContext("2d"),
    im = c.getImageData(0, 0, 256, 256);
  for (let i = 3; i < im.data.length; i += 4)
    im.data[i] = (im.data[i] - 102) * 3.2;
  c.putImageData(im, 0, 0);
  const layer = document.createElement("div");
  layer.className = "skyVeil";
  layer.setAttribute("aria-hidden", "true");
  layer.style.setProperty("--cirrus", "url(" + tile.toDataURL() + ")");
  document.body.prepend(layer);
}

function imageSet(id) {
  const images = gallery[id] || [];
  if (!images.length) return "";
  return (
    '<div class="artSet">' +
    images
      .map((item) => {
        const src = assets[item.src] || item.src;
        const alt = t(item.alt)
          .replaceAll("&", "&amp;")
          .replaceAll('"', "&quot;")
          .replaceAll("<", "&lt;");
        return (
          '<a data-zoom="1" href="' +
          src +
          '"><img loading="lazy" src="' +
          src +
          '" alt="' +
          alt +
          '"></a>'
        );
      })
      .join("") +
    "</div>"
  );
}
const visualTitle =
  "Logos & branding|Logo i identyfikacja wizualna|Logos und Branding|Логотипи та брендинг";
function identityGallery() {
  const missing = identities.filter(([id]) => !gallery[id].length);
  const cards = [...identities]
    .sort(
      ([a], [b]) =>
        Number(Boolean(gallery[b].length)) - Number(Boolean(gallery[a].length)),
    )
    .map(
      ([id, name, scope]) =>
        "<figure>" +
        imageSet(id) +
        "<figcaption><h4>" +
        name +
        "</h4><span>" +
        t(scope) +
        "</span></figcaption></figure>",
    )
    .join("");
  const note =
    missing.length === identities.length
      ? "Artwork coming soon|Grafiki wkrótce|Grafiken folgen|Зображення незабаром"
      : "More artwork coming soon|Kolejne grafiki wkrótce|Weitere Grafiken folgen|Більше робіт незабаром";
  return (
    '<div class="collection" data-group="4" id="read-branding"><div class="collectionHead">' +
    mark(
      "Client work|Realizacje dla klientów|Kundenprojekte|Клієнтські проєкти",
    ) +
    "<h3>" +
    t(visualTitle) +
    "</h3>" +
    (missing.length ? "<small>" + t(note) + "</small>" : "") +
    '<svg class="penStudy" aria-hidden="true" viewBox="0 0 360 112" fill="none" stroke="currentColor"><path opacity=".45" stroke-dasharray="4 4" d="M0 56H360M130 0V112M230 0V112"/><path d="M2 88L112 10M248 102L358 24"/><path stroke="var(--accent)" stroke-width="2" d="M2 88C112 10 126 12 180 56S248 102 358 24"/><circle cx="112" cy="10" r="4"/><circle cx="248" cy="102" r="4"/><rect x="175" y="51" width="10" height="10" fill="var(--accent)"/></svg></div><div class="brandGrid">' +
    cards +
    "</div></div>"
  );
}
function studyList() {
  const source = document.createElement("template");
  source.innerHTML = localisedBook("archive");
  const rows = [
    ...source.content.querySelectorAll("#read-academic .row55"),
  ].map((node) => {
    const id = node.id.slice(5);
    const demo = node.querySelector("a.readlink");
    return [
      id,
      node.querySelector("h3").firstChild.textContent.trim(),
      node.querySelector("p").textContent,
      demo?.href,
    ];
  });
  const title =
    "Unity & XR studies|Projekty Unity i XR|Unity- und XR-Projekte|Проєкти Unity та XR";
  return (
    '<div class="collection" data-group="1"><h3>' +
    t(title) +
    '</h3><div class="studyRows">' +
    rows
      .concat(studies)
      .map(([id, name, desc, demo]) => {
        const action = demo
          ? anchor(demo, "Watch demo|Zobacz demo|Demo ansehen|Дивитися демо")
          : gallery[id].length || id === "aqua" || id === "plastic"
            ? ""
            : "<small>" +
              t(
                "Images coming soon|Zdjęcia wkrótce|Bilder folgen|Зображення незабаром",
              ) +
              "</small>";
        return (
          "<article><h4>" +
          name +
          "</h4><p>" +
          t(desc) +
          "</p>" +
          action +
          imageSet(id) +
          "</article>"
        );
      })
      .join("") +
    "</div></div>"
  );
}
function fabricationList() {
  const cases = [
    [
      "ignacy",
      "Ignacy Mokrzecki",
      "3D editing|Obróbka 3D|3D-Bearbeitung|Обробка 3D",
    ],
    ["print", "", "3D prints|Wydruki 3D|3D-Drucke|3D-друк"],
    ["build", "", "PC builds|Zestawy PC|PC-Systeme|Збірки ПК"],
  ];
  return (
    '<div class="collection" data-group="3" id="read-hardware"><h3>' +
    t(
      "3D & hardware gallery|Galeria 3D i sprzętu|3D- und Hardwaregalerie|Галерея 3D та обладнання",
    ) +
    '</h3><div class="brandGrid">' +
    cases
      .map(
        ([id, name, desc]) =>
          "<figure>" +
          imageSet(id) +
          "<figcaption><h4>" +
          (name || t(desc)) +
          "</h4><span>" +
          (id === "ignacy" ? t(desc) + (gallery[id].length ? "" : " · ") : "") +
          (gallery[id].length
            ? ""
            : t(
                "Images coming soon|Zdjęcia wkrótce|Bilder folgen|Зображення незабаром",
              )) +
          "</span></figcaption></figure>",
      )
      .join("") +
    "</div></div>"
  );
}
