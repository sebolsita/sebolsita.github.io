const el = (q) => document.querySelector(q),
  main = el("main"),
  root = document.documentElement;
const email = "hello@starskyworks.com",
  linkedin = "https://www.linkedin.com/in/sebstarsky/",
  github = "https://github.com/sebolsita";
const langs = ["en", "pl", "de", "uk"],
  stored = (key, fallback) => {
    try {
      return sessionStorage.getItem("ss-" + key) || fallback;
    } catch {
      return fallback;
    }
  };
function remember(key, value) {
  try {
    sessionStorage.setItem("ss-" + key, value);
  } catch {}
}
let lang = Math.max(0, langs.indexOf(stored("lang", "en"))),
  day =
    stored(
      "theme",
      new Date().getHours() >= 7 && new Date().getHours() < 19
        ? "day"
        : "night",
    ) === "day";
let paused =
  stored(
    "motion",
    matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "on",
  ) === "off";
const t = (str) => {
  const values = str.split("|");
  return values[lang] || values[0];
};
const drafts = {},
  paths = {
    right: "M4 12h16m-6-6 6 6-6 6",
    back: "M20 12H4m6-6-6 6 6 6",
    ext: "M5 19 19 5M6 5h13v13",
    moon: "M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z",
    sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M18.5 18.5 20 20M4 20l1.5-1.5M18.5 5.5 20 4",
    xr: "M6 6h12q3 0 3 3l1 7q-1 4-5 2l-3-3h-4l-3 3q-4 2-5-2l1-7q0-3 3-3ZM7 10v4m-2-2h4m7 0h.1m2-2h.1",
    web: "M3 4h18v16H3zM3 9h18m-14-2.5h.2M9 12l-2 2 2 2m6-4 2 2-2 2",
    pc: "M12 2 2 7.5v10L12 23l10-5.5v-10ZM2 7.5 12 13l10-5.5M12 13v10M7 5l10 5.5",
    games: "M5 6h14l3 12-2 1-4-4H8l-4 4-2-1ZM6 10h4m-2-2v4m7-1h.2m2-2h.2",
    design: "M3 21l4-1 14-14-3-3L4 17ZM14 7l3 3",
    print: "M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5",
    build: "M5 2h14v20H5ZM8 6h8m-8 3h8m-4 6v1",
    repair:
      "M21 5a6 6 0 0 1-7 8L6 21a2 2 0 0 1-3-3l8-8a6 6 0 0 1 8-7l-4 4 2 2Z",
    pause: "M8 5v14m8-14v14",
    play: "M6 4v16l13-8Z",
    up: "M12 20V4m-7 7 7-7 7 7",
  };
const icon = (id) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
  paths[id] +
  '"/></svg>';
const mark = (s) => '<div class="eyebrow">' + t(s) + "</div>";
const anchor = (url, label, cls = "textlink", arrow = true) =>
  '<a class="' +
  cls +
  '" href="' +
  url +
  '" ' +
  (url.startsWith("http") ? 'target="_blank" rel="noopener"' : "") +
  ">" +
  t(label) +
  (arrow ? icon(url.startsWith("#") ? "right" : "ext") : "") +
  "</a>";
const row = (url, title, desc = "") =>
  anchor(
    url,
    "<div>" +
      t(title) +
      (desc ? "<small>" + t(desc) + "</small>" : "") +
      "</div>",
    "item",
  );
const btn = (url, label, secondary = false) =>
  anchor(url, label, "btn" + (secondary ? " secondary" : ""));
const titles = {
  home: "Home|Start|Start|Головна",
  services: "Services|Usługi|Leistungen|Послуги",
  portfolio: "Portfolio|Portfolio|Portfolio|Портфоліо",
  about: "About|O mnie|Über mich|Про мене",
  contact: "Contact|Kontakt|Kontakt|Контакти",
  presence: "PresenceLab",
};
const cv = () =>
  assets["cv.pdf"]
    ? anchor(assets["cv.pdf"], "View CV|Zobacz CV|Lebenslauf|Резюме")
    : anchor(
        "mailto:" + email + "?subject=CV%20request",
        "Request CV|Poproś o CV|CV anfordern|Запросити резюме",
      );
const tag = "Selected project|Wybrany projekt|Projekt im Fokus|Вибраний проєкт",
  caseLabel = "View project|Zobacz projekt|Projekt ansehen|Переглянути проєкт",
  getIn = "Get in touch|Napisz do mnie|Kontakt aufnehmen|Написати мені",
  allServices = "All services|Wszystkie usługi|Alle Leistungen|Усі послуги";
const portfolioLink =
  "View portfolio|Zobacz portfolio|Zum Portfolio|До портфоліо";
const toggleLabel = () =>
  t(
    paused
      ? "Resume motion|Wznów animacje|Animation starten|Увімкнути анімацію"
      : "Pause motion|Zatrzymaj animacje|Animation stoppen|Зупинити анімацію",
  );
function chrome(k) {
  const bar = el("header");
  if (bar.dataset.language === langs[lang] && bar.querySelector(".brand")) {
    bar.querySelectorAll("nav a").forEach((a) => {
      const active = (a.dataset.route || a.hash.slice(1)) === k;
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    return;
  }
  bar.dataset.language = langs[lang];
  const prevTools = el("#sceneMenu");
  root.classList.toggle("day", day);
  const theme = t(
    day
      ? "Night mode|Tryb nocny|Nachtmodus|Нічний режим"
      : "Day mode|Tryb dzienny|Tagmodus|Денний режим",
  );
  el("header").innerHTML =
    '<a class="skip" href="#main">' +
    t("Skip to content|Przejdź do treści|Zum Inhalt|До вмісту") +
    '</a><a href="#home" class="brand" aria-label="StarSky Works"><img src="logo.png" alt="StarSky Works"></a><nav>' +
    ["portfolio", "services", "about", "contact"]
      .map(
        (n) =>
          '<a href="#' +
          n +
          '" ' +
          (n === k ? 'class="active" aria-current="page"' : "") +
          ">" +
          t(titles[n]) +
          "</a>",
      )
      .join("") +
    '</nav><div class="tools"><button id="theme" title="' +
    theme +
    '" aria-label="' +
    theme +
    '">' +
    icon(day ? "moon" : "sun") +
    '</button><select aria-label="' +
    t("Language|Język|Sprache|Мова") +
    '">' +
    ["EN", "PL", "DE", "UA"]
      .map(
        (l, i) =>
          '<option lang="' +
          langs[i] +
          '" ' +
          (i === lang ? "selected" : "") +
          ">" +
          l +
          "</option>",
      )
      .join("") +
    "</select></div>";
  if (prevTools && k === "home") el(".tools").append(prevTools);
  const themeButton = el("#theme");
  themeButton.onclick = () => {
    const apply = () => {
      day = !day;
      remember("theme", day ? "day" : "night");
      root.classList.toggle("day", day);
      themeButton.title = t(
        day
          ? "Night mode|Tryb nocny|Nachtmodus|Нічний режим"
          : "Day mode|Tryb dzienny|Tagmodus|Денний режим",
      );
      themeButton.setAttribute("aria-label", themeButton.title);
      themeButton.innerHTML = icon(day ? "moon" : "sun");
      redraw();
    };
    const scene = el(".hero.rendered");
    if (
      (scene && scene.getBoundingClientRect().bottom >= innerHeight * 0.86) ||
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      apply();
      return;
    }
    const change = document.startViewTransition(apply);
    if (change.types) change.types.add("lighting");
    else {
      root.classList.add("lighting");
      change.finished.finally(() => root.classList.remove("lighting"));
    }
  };
  el("select").onchange = (e) => {
    lang = e.target.selectedIndex;
    track("language_changed");
    remember("lang", langs[lang]);
    render(true);
    el("select").focus({ preventScroll: true });
  };
  el(".skip").onclick = (e) => {
    e.preventDefault();
    main.focus();
  };
  el("footer").innerHTML =
    "<div>© StarSky Works · Sebastian S.</div>" +
    anchor("mailto:" + email, email, "", false) +
    anchor(linkedin, "LinkedIn") +
    anchor(github, "GitHub") +
    '<button id="dataInfo">' + t("Privacy|Prywatność|Datenschutz|Приватність") + '</button>' +
    '<button id="top">' +
    t("Top|Do góry|Nach oben|Нагору") +
    " " +
    icon("up") +
    "</button>";
  el("#dataInfo").onclick = openInfo;
  el("#top").onclick = () => {
    scrollTo(0, 0);
    el(".brand").focus();
  };
}
const areas = [
  [
    "interactive",
    "Interactive Development|Aplikacje i gry|Interaktive Anwendungen|Інтерактивна розробка",
    "XR, simulations and games|XR, symulacje i gry|XR, Simulationen und Spiele|XR, симуляції та ігри",
    ["xr", "games"],
  ],
  [
    "digital",
    "Digital Design|Projektowanie cyfrowe|Digitaldesign|Цифровий дизайн",
    "Websites, graphics and branding|Strony, grafika i branding|Websites, Grafik und Branding|Сайти, графіка та брендинг",
    ["web", "design"],
  ],
  [
    "hardware",
    "Hardware & Fabrication|Sprzęt i druk 3D|Hardware und 3D-Druck|Техніка та 3D-друк",
    "3D printing, custom PCs and repairs|Druk 3D, budowa i serwis PC|3D-Druck, PC-Bau und Service|3D-друк, збірка та ремонт ПК",
    ["print", "build", "repair"],
  ],
];
const serviceById = (id) => services.find((s) => s[0] === id);
const jobsLabel =
  "Job opportunities|Oferty pracy|Jobangebote|Пропозиції роботи";
const projectLabel =
  "Project enquiries|Zapytania o projekt|Projektanfragen|Запити щодо проєктів";

// Technical illustrations use the same orthographic projection and brass edges.
function blueprint(id) {
  const lines = (count, draw) =>
    Array.from({ length: count }, (_, i) => draw(i)).join("");
  const path = (d, c = "") => `<path class="${c}" d="${d}"/>`;
  const ring = (x, y, r, c = "") =>
    `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
  function box(x, y, a, b, h, c = "") {
    const q = `M${x} ${y}l${a} ${a * 0.45} ${-b} ${b * 0.45} ${-a} ${-a * 0.45}Z`;
    return path(
      q +
        `M${x - b} ${y + b * 0.45}v${h}l${a} ${a * 0.45} ${b} ${-b * 0.45}v${-h}M${x + a - b} ${y + (a + b) * 0.45}v${h}`,
      c,
    );
  }
  let drawing = "";
  switch (id) {
    case "xr":
      drawing =
        lines(
          9,
          (i) =>
            `<g transform="translate(${-i * 4} ${-i * 2}) skewY(-6)" opacity="${1 - i * 0.09}">` +
            path(
              "M142 111Q124 113 122 131L116 176Q113 203 139 205H191C212 205 210 181 230 181S247 205 269 205H318Q343 203 340 177L335 132Q333 111 314 111Z",
              i ? "" : "gold",
            ) +
            "</g>",
        ) +
        path(
          "M94 110C69 52 128 35 191 43Q267 49 289 70M92 124C68 80 114 47 181 56Q254 60 275 74",
        ) +
        lines(
          3,
          (i) =>
            `<rect x="${151 + i * 70}" y="${113 - i * 7}" width="14" height="32" rx="7"/>`,
        ) +
        path("M103 192Q213 225 348 182", "guide");
      break;
    case "games":
      drawing =
        box(214, 157, 122, 126, 9) +
        box(210, 119, 70, 70, 55) +
        box(126, 125, 32, 35, 66) +
        box(290, 85, 40, 41, 97, "gold") +
        box(226, 75, 18, 19, 17, "gold") +
        path("M118 140Q164 41 207 84Q255 16 296 102", "guide");
      break;
    case "web":
      drawing = lines(
        3,
        (i) =>
          `<g transform="translate(${68 + 34 * i} ${72 + 20 * i}) skewY(-10)">` +
          path("M0 0H212V130H0ZM0 19H212", i === 2 ? "gold" : "") +
          ring(12, 10, 2) +
          ring(20, 10, 2) +
          ring(28, 10, 2) +
          path(
            "M17 56H93M17 66H79M17 76H86M17 93H57V104H17ZM112 35H196V112H112ZM112 112L196 35",
          ) +
          "</g>",
      );
      break;
    case "design":
      drawing =
        lines(4, (i) =>
          ring(175 + (i % 2) * 71, 100 + Math.floor(i / 2) * 67, 60),
        ) +
        path("M78 58H341M78 209H341M137 19V246M284 19V246", "guide") +
        path("M137 209C137 104 284 162 284 58L210 133Z", "gold") +
        ring(137, 209, 5, "gold") +
        ring(284, 58, 5, "gold");
      break;
    case "print":
      drawing =
        lines(15, (i) =>
          box(210, 155 - 6 * i, 87, 87, 2, i === 14 ? "gold" : ""),
        ) +
        path(
          "M194 32H226V64L214 82V92H206V82L194 64ZM210 92V116L259 138",
          "gold",
        );
      break;
    case "build":
      drawing =
        box(222, 28, 87, 123, 132) +
        box(223, 40, 65, 101, 103, "guide") +
        box(227, 128, 64, 98, 9, "gold") +
        lines(
          2,
          (i) =>
            `<g transform="translate(154 ${125 + i * 47}) skewY(24)">` +
            ring(0, 0, 20) +
            ring(0, 0, 5, "gold") +
            "</g>",
        ) +
        path("M329 76L365 60V184L329 200Z", "gold");
      break;
    case "repair":
      drawing =
        lines(3, (i) => ring(211, 132, 27 + i * 27)) +
        lines(
          10,
          (i) =>
            `<g transform="rotate(${i * 36} 211 132)">` +
            path("M211 105Q174 87 198 52Q230 50 224 66L216 105", "blade") +
            "</g>",
        ) +
        path("M38 131H133L153 110L184 165L210 76L239 168L257 131H378", "gold");
      break;
  }
  return `<svg class="blueprint" data-drawing="${id}" viewBox="0 0 420 268" aria-hidden="true"><g class="guide">${path("M42 133H378M210 14V253")}${ring(210, 133, 115)}</g>${drawing}</svg>`;
}
function groupIntro() {
  return (
    '<div class="areaLinks">' +
    areas
      .map(
        ([slug, label, brief, ids]) =>
          `<a href="#services/${slug}" class="areaLink">${blueprint(ids[0])}<div><h3>${t(label)}</h3><span>${t(brief)}</span></div>${icon("right")}</a>`,
      )
      .join("") +
    "</div>"
  );
}
function previewService(d) {
  return `<div class="planDrawing">${blueprint(d[0])}</div><div class="planText"><h3>${t(d[2])}</h3><p>${t(d[3])}</p>${anchor("#" + d[0], "Explore service|Zobacz usługę|Leistung ansehen|Про послугу")}</div>`;
}
function groups() {
  const columns = areas
    .map(
      ([slug, label, brief, ids]) =>
        `<div class="category" id="read-${slug}"><div class="categoryName">${blueprint(ids[0])}<h2>${t(label)}</h2></div>${ids.map((id) => `<a class="offer" href="#${id}" data-service="${id}"><span>${t(serviceById(id)[2])}</span>${icon("right")}</a>`).join("")}</div>`,
    )
    .join("");
  return `<div class="catalog"><div class="categories">${columns}</div><aside class="plan"></aside></div>`;
}
function setupCatalogue(part) {
  const panel = el(".plan");
  if (!panel) return;
  const links = [...main.querySelectorAll("[data-service]")];
  const initial = areas.find((g) => g[0] === part)?.[3][0] || "xr";
  let selected = "";
  function show(id) {
    if (id === selected) return;
    selected = id;
    links.forEach((a) =>
      a.classList.toggle("previewing", a.dataset.service === id),
    );
    switchPlan(panel, id);
  }
  for (const a of links) {
    a.onfocus = () => show(a.dataset.service);
    a.onpointerenter = (e) => {
      if (e.pointerType === "mouse" && !panel.contains(document.activeElement))
        show(a.dataset.service);
    };
  }
  const last = history.state?.focus?.slice(1);
  show(serviceById(last) ? last : initial);
}
function jobClosing() {
  return (
    '<section class="between"><div><h2>' +
    t(
      "Hiring a developer?|Szukasz programisty?|Auf der Suche nach einem Entwickler?|Шукаєте розробника?",
    ) +
    "</h2><p>Unity · C# · OpenXR · Meta Quest</p></div>" +
    btn("#contact/jobs", jobsLabel) +
    "</section>"
  );
}
function specialties(){
  const slides = [
    ["XR development|Aplikacje XR|XR-Entwicklung|Розробка XR",
     "& simulations|i symulacje|& Simulationen|та симуляції",
     "I’m Sebastian. I build VR and mixed reality experiences for Meta Quest in Unity.|Jestem Sebastian. Tworzę w Unity aplikacje VR i MR na Meta Quest.|Ich bin Sebastian und entwickle VR- und Mixed-Reality-Anwendungen für Meta Quest mit Unity.|Я Себастьян. Створюю в Unity застосунки VR і змішаної реальності для Meta Quest."],
    ["Web development|Strony WWW|Webentwicklung|Веброзробка",
     "& graphic design|i grafika|& Grafikdesign|та графіка",
     "I create websites, brand identities and graphics for print and digital media.|Tworzę strony internetowe, logo, identyfikacje wizualne i materiały do druku.|Ich erstelle Websites und gestalte Logos, Markenauftritte und Drucksachen.|Створюю сайти, логотипи, фірмовий стиль та графіку для друку й інтернету."],
    ["PC builds & repairs|Budowa i serwis PC|PC-Bau & Service|Збірка й ремонт ПК",
     "& 3D printing|i druk 3D|& 3D-Druck|та 3D-друк",
     "I build custom PCs, diagnose and repair faults, and 3D print parts and prototypes.|Składam, modernizuję i naprawiam komputery. Drukuję w 3D części i prototypy.|Ich baue und repariere PCs und fertige Bauteile und Prototypen im 3D-Druck.|Збираю, модернізую та ремонтую комп’ютери. Друкую деталі й прототипи на 3D-принтері."]
  ].map(row=>row.map(t));
  const state=i=>' aria-hidden="'+!!i+'"';
  return '<div class="specialties"><h1>'+slides.map(([a,b],i)=>
    '<span class="headline"'+state(i)+'>'+a+' <em>'+b+'</em></span>').join('')+
    '</h1><div class="summaries">'+slides.map(([, ,copy],i)=>'<p'+state(i)+'>'+copy+'</p>').join('')+
    '</div></div><div class="slideControls">'+slides.map(([a,b],i)=>
    '<button aria-label="'+a+' '+b+'" aria-pressed="'+!i+'"><i></i></button>').join('')+
    '<button class="slidePause"></button></div>';
}
function rotateSpecialties(hero){
  const area=hero.querySelector('.specialties');
  const controls=hero.querySelector('.slideControls');
  const buttons=[...controls.querySelectorAll('button')], toggle=buttons.pop();
  const titles=area.querySelectorAll('.headline'), lines=area.querySelectorAll('p');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let index=0, progress, hovering=false, reading=false, shown=false, frozen=paused||reduce.matches;
  const events=new AbortController();
  const on=(node,event,handler)=>node.addEventListener(event,handler,{signal:events.signal});
  function sync(){
    controls.classList.toggle("held",frozen);
    toggle.innerHTML=icon(frozen?'play':'pause');
    toggle.setAttribute('aria-label',t(frozen?'Resume slides|Wznów slajdy|Fortsetzen|Продовжити':'Pause slides|Wstrzymaj slajdy|Anhalten|Призупинити'));
    const hold=frozen||hovering||reading||document.hidden||!shown||modalOpen;
    if(hold) progress.pause();
    else if(progress.playState!=='running') progress.play();
  }
  function show(n){
    if(progress){progress.onfinish=null;progress.cancel()}
    index=n;
    buttons.forEach((b,i)=>{
      b.setAttribute('aria-pressed',String(i===n));
      titles[i].setAttribute('aria-hidden',String(i!==n));
      lines[i].setAttribute('aria-hidden',String(i!==n));
    });
    progress=buttons[n].firstChild.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:n===0?8000:6000,fill:'both'});
    progress.onfinish=()=>show((index+1)%buttons.length);
    sync();
  }
  buttons.forEach((b,i)=>b.onclick=()=>{frozen=true;show(i)});
  toggle.onclick=()=>{frozen=!frozen;sync()};
  on(controls,'keydown',event=>{
    if(!['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const next=(index+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
    buttons[next].click();
    buttons[next].focus({preventScroll:true});
  });
  on(area,'pointerenter',e=>{if(e.pointerType==='mouse'){hovering=true;sync()}});
  on(area,'pointerleave',()=>{hovering=false;sync()});
  on(area,'pointerdown',()=>{reading=true;sync()});
  for(const event of ['pointerup','pointercancel']) on(window,event,()=>{if(reading){reading=false;sync()}});
  on(document,'visibilitychange',sync);
  on(document,'scenevisibility',sync);
  on(reduce,'change',()=>{frozen=reduce.matches||paused;sync()});
  const watch=new IntersectionObserver(([entry])=>{shown=entry.isIntersecting;sync()});
  show(0);
  watch.observe(area);
  return {motion(){frozen=paused||reduce.matches;sync()},destroy(){watch.disconnect();events.abort();progress.onfinish=null;progress.cancel()}};
}
function hero() {
  return (
    '<section class="hero"><div class="scenery"><div class="sky"></div><canvas></canvas><div class="shade"></div></div><button class="orb" aria-label="' +
    t(
      "Hold to light, drag to rotate|Przytrzymaj, aby rozświetlić. Przeciągnij, aby obrócić|Zum Leuchten halten, zum Drehen ziehen|Утримуйте для підсвічування, тягніть для обертання",
    ) +
    '"><img src="mark.png" alt=""></button><div class="copy">' +
    mark(
      "Independent studio  /  EU & UK|Niezależne studio  /  UE i UK|Unabhängiges Studio  /  EU & UK|Незалежна студія  /  ЄС і Велика Британія",
    ) +
    specialties() +
    '<div class="actions">' +
    btn("#portfolio", portfolioLink) +
    btn(
      "#services",
      "Browse services|Zobacz usługi|Leistungen|Усі послуги",
      true,
    ) +
    '</div></div><div class="between"><a class="teaser" href="#presence"><img src="' +
    (assets["cafe.webp"] || "teaser.webp") +
    '" alt=""><div><small>' +
    t(tag) +
    "</small>PresenceLab</div>" +
    icon("right") +
    "</a>" +
    anchor(
      "https://youtu.be/Wj0YmTxDG6o",
      icon("play") + t("Video|Film|Video|Відео"),
      "videoLink",
      false,
    ) +
    '</div><div class="controls"><button id="cinema"  aria-pressed="false" aria-label="' +
    t("Cinema mode|Tryb kinowy|Kinomodus|Кінорежим") +
    '"><svg viewBox="0 0 24 24"><path d="M3 9V4h6M15 4h6v5M3 15v5h6M15 20h6v-5"/></svg></button><button id="motion"  title="' +
    toggleLabel() +
    '" aria-label="' +
    toggleLabel() +
    '">' +
    icon(paused ? "play" : "pause") +
    "</button></div></section>"
  );
}
const shot = () =>
  '<a class="shot" href="https://youtu.be/Wj0YmTxDG6o" target="_blank" rel="noopener"><img src="' +
  (assets["cafe.webp"] || "cafe.webp") +
  '" alt="PresenceLab · Meta Quest"><b>' +
  icon("play") +
  " " +
  t(
    "Watch presentation|Zobacz prezentację|Präsentation ansehen|Переглянути презентацію",
  ) +
  "</b></a>";
const feature = () =>
  '<section class="spotlight"><div>' +
  mark(
    "MSc research / Distinction|Praca magisterska / Distinction|Masterarbeit / Distinction|Магістерська робота / Distinction",
  ) +
  "<h2>PresenceLab</h2><p>" +
  t(
    "What makes a conversation with a virtual character feel personal? I built a VR café to explore that question with five participants.|Co sprawia, że rozmowa z wirtualną postacią wydaje się osobista? Stworzyłem kawiarnię VR i zbadałem to z udziałem pięciu osób.|Wann fühlt sich ein Gespräch mit einer virtuellen Figur persönlich an? Dazu habe ich ein VR-Café entwickelt und mit fünf Personen getestet.|Коли розмова з віртуальним персонажем стає особистою? Я створив VR-кав’ярню й дослідив це питання з п’ятьма учасниками.",
  ) +
  "</p>" +
  '<div class="projectLinks">' +
  anchor("#presence", caseLabel) +
  anchor("#journal", titles.journal) +
  "</div></div>" +
  shot() +
  "</section>";
const closing = () =>
  '<section class="between"><div><h2>' +
  t(
    "Have a project in mind?|Masz pomysł na projekt?|Eine Idee für ein Projekt?|Маєте ідею проєкту?",
  ) +
  "</h2><p>" +
  t(
    "A rough idea is enough to start. I speak English and Polish.|Na początek wystarczy zarys pomysłu. Mówię po polsku i angielsku.|Eine erste Idee reicht. Ich spreche Englisch und Polnisch.|Для початку достатньо ідеї. Я розмовляю англійською та польською.",
  ) +
  "</p></div>" +
  btn("#contact", getIn) +
  "</section>";
const home = () =>
  hero() +
  '<section class="offering"><div class="between"><h2>' +
  t(titles.services) +
  "</h2>" +
  anchor("#services", allServices) +
  "</div>" +
  groupIntro() +
  "</section>" +
  closing();
const catalogue = () =>
  '<section class="offering">' +
  mark("StarSky Works / " + t(titles.services)) +
  "<h1>" +
  t("What do you need?|Czego potrzebujesz?|Was brauchst du?|Що вам потрібно?") +
  "</h1>" +
  groups() +
  "</section>" +
  closing();
let youtubeReady;
let modalOpen = false;
new MutationObserver(() => {
  const open = !!document.querySelector("dialog[open]");
  if (open !== modalOpen) {
    modalOpen = open;
    document.dispatchEvent(new Event("scenevisibility"));
  }
}).observe(document.body,{childList:true});
function openInfo() {
  const panel = document.createElement("dialog");
  panel.className = "dataInfo";
  panel.setAttribute("aria-labelledby","dataTitle");
  const lines = [
    "This site is hosted on GitHub Pages. Theme, language and enquiry drafts are stored in this browser tab. Clear draft removes the current brief.|Stronę udostępnia GitHub Pages. Motyw, język i szkice zapytań są zapisywane w tej karcie. Opcja Wyczyść szkic usuwa bieżące zapytanie.|GitHub Pages hostet diese Website. Design, Sprache und Entwürfe werden in diesem Tab gespeichert. Entwurf löschen entfernt die aktuelle Anfrage.|Сайт працює на GitHub Pages. Тема, мова й чернетки зберігаються у цій вкладці. Очистити чернетку видаляє поточний запит.",
    "Cloudflare Turnstile checks the form for spam. When you send, Cloudflare and Resend process your message and email address so I can reply via Proton Mail. Please avoid sensitive details.|Cloudflare Turnstile chroni formularz przed spamem. Przy wysyłce Cloudflare i Resend przetwarzają wiadomość i adres e-mail, żebym mógł odpowiedzieć z Proton Mail. Pomiń dane wrażliwe.|Cloudflare Turnstile schützt vor Spam. Beim Senden verarbeiten Cloudflare und Resend Nachricht und E-Mail-Adresse, damit ich über Proton Mail antworten kann. Bitte keine sensiblen Daten senden.|Cloudflare Turnstile захищає форму від спаму. Під час надсилання Cloudflare і Resend обробляють повідомлення та адресу для відповіді через Proton Mail. Не надсилайте конфіденційні дані.",
    "Umami measures page visits and actions such as video plays. Form contents are excluded. YouTube loads when you select Play video. WhatsApp receives your draft when you choose WhatsApp.|Umami mierzy odwiedziny i działania, np. odtworzenia filmów. Treści formularzy są pomijane. YouTube ładuje się po wybraniu odtwarzania. Wybierając WhatsApp, przekazujesz mu szkic.|Umami misst Aufrufe und Aktionen wie Videostarts ohne Formularinhalte. YouTube lädt erst beim Abspielen. Bei Auswahl von WhatsApp erhält WhatsApp den Entwurf.|Umami вимірює відвідування та дії без вмісту форми. YouTube завантажується після вибору відтворення. Якщо вибрати WhatsApp, сервіс отримає чернетку."
  ];
  panel.innerHTML = '<h2 id="dataTitle">' + t("Privacy|Prywatność|Datenschutz|Приватність") + '</h2>' +
    lines.map(line => "<p>" + t(line) + "</p>").join("") +
    '<p>Sebastian Sitarski · <a href="mailto:' + email + '">' + email + '</a></p><button class="btn">' + t("Close|Zamknij|Schliessen|Закрити") + '</button>';
  document.body.append(panel);
  panel.querySelector("button").onclick = () => panel.close();
  panel.onclose = () => panel.remove();
  panel.showModal();
}
function showFilm(link) {
  const film = document.createElement("dialog");
  film.className = "film";
  const label = t("Watch on YouTube|Zobacz na YouTube|Auf YouTube ansehen|Дивитися на YouTube");
  film.setAttribute("aria-label", label);
  film.innerHTML = '<div><a target="_blank" rel="noopener"></a><button type="button" class="erase"></button></div><section><p></p><button class="btn" type="button"></button></section>';
  const outside = film.querySelector("a"), close = film.querySelector("button");
  const area = film.querySelector("section"), play = area.querySelector("button");
  outside.href = link.href;
  outside.textContent = label;
  close.textContent = t("Close|Zamknij|Schliessen|Закрити");
  area.querySelector("p").textContent = t("Playing this video connects to YouTube.|Odtworzenie filmu połączy Cię z YouTube.|Beim Abspielen wird eine Verbindung zu YouTube hergestellt.|Відтворення відео встановить з’єднання з YouTube.");
  play.textContent = t("Play video|Odtwórz film|Video abspielen|Відтворити відео");
  document.body.append(film);
  let player, counted = false;
  const exit = () => film.close();
  close.onclick = exit;
  film.onclick = e => { if (e.target === film) exit(); };
  window.addEventListener("popstate", exit);
  film.onclose = () => {
    window.removeEventListener("popstate", exit);
    player?.destroy();
    film.remove();
    if (link.isConnected) link.focus({preventScroll:true});
  };
  film.showModal();
  play.focus();
  play.onclick = () => {
    track("video_requested", {page:current});
    const frame = document.createElement("iframe");
    frame.title = label;
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.src = "https://www.youtube-nocookie.com/embed" + link.pathname +
      "?autoplay=1&playsinline=1&enablejsapi=1&origin=" + encodeURIComponent(location.origin);
    area.replaceChildren(frame);
    close.focus();
    if (!youtubeReady) youtubeReady = new Promise(resolve => {
      if (window.YT?.Player) return resolve();
      window.onYouTubeIframeAPIReady = resolve;
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.onerror = () => { youtubeReady = null; script.remove(); };
      document.head.append(script);
    });
    youtubeReady.then(() => {
      if (!film.open) return;
      player = new window.YT.Player(frame,{ events:{onStateChange(e){
        if (!counted && e.data === 1) {
          counted = true;
          track("video_played", {page:current, video:link.pathname.slice(1)});
        }
      }}});
    });
  };
}
function form(d, jobs = false) {
  const optional = t("optional|opcjonalnie|optional|необов’язково");
  return (
    '<form novalidate aria-labelledby="messageTitle">' +
    choices(d) +
    '<label id="messageTitle" for="message">' +
    t(
      d
        ? d[6]
        : jobs
          ? "Role, team and working arrangements|Stanowisko, zespół i tryb pracy|Position, Team und Arbeitsmodell|Посада, команда та формат роботи"
          : "Your message|Twoja wiadomość|Deine Nachricht|Ваше повідомлення",
    ) +
    '</label><textarea rows="4" id="message" maxlength="1200" required></textarea>' +
    (d
      ? '<label for="extra">' +
        t(d[7]) +
        " (" +
        optional +
        ')</label><input id="extra" maxlength="190">'
      : "") +
    '<div id="delivery" hidden><label for="reply">' +
    t("Your email for a reply|Twój e-mail do odpowiedzi|E-Mail für die Antwort|Електронна адреса для відповіді") +
    '</label><input id="reply" type="email" autocomplete="email" maxlength="254"></div>' +
    briefFields(d, jobs) +
    '<div id="challenge" hidden></div><div class="channels"><button class="btn" id="send" type="submit" hidden disabled>' +
    t("Send|Wyślij|Senden|Надіслати") + icon("right") +
    '</button><button type="button" class="btn" id="mail">' +
    t("Open email app|Otwórz pocztę|E-Mail-App öffnen|Відкрити пошту") + icon("ext") + "</button>" +
    (jobs
      ? ""
      : '<button type="button" class="btn secondary" id="wa">' +
        chatIcon +
        "WhatsApp</button>") +
    '</div><button type="button" class="erase" id="direct" hidden>' +
    t("Retry verification|Ponów weryfikację|Erneut überprüfen|Повторити перевірку") + "</button>" +
    '<p role="status" class="note"></p><div class="utilities"><button type="button" class="erase" id="copy">' +
    t("Copy message|Kopiuj treść|Text kopieren|Копіювати") +
    '</button><button type="button" class="erase" id="clear" hidden>' +
    t("Clear draft|Wyczyść szkic|Entwurf löschen|Очистити чернетку") +
    '</button></div><p class="note">' +
    anchor("mailto:" + email, email, "inline", false) +
    "</p></form>"
  );
}
const numberWA = "447957431224";
const production = ["starskyworks.com","www.starskyworks.com"].includes(location.hostname);
// Keep GitHub Pages usable until the separate contact Worker is configured.
const workerOrigin = "https://starsky-enquiries.sebolsita.workers.dev";
const contactOrigin = location.origin === "https://starskyworks.com" ? workerOrigin : "";
const optionsReady = production
  ? Promise.resolve({umami:"fb9603ac-1993-4f3f-9d8d-41be54218f84"})
  : location.protocol === "https:" || location.hostname === "localhost"
    ? fetch("/api/config", { signal: AbortSignal.timeout(4500) })
        .then((r) => (r.ok ? r.json() : {}))
        .catch(() => ({}))
    : Promise.resolve({});
let deliveryOptions, challengeReady;
function formOptions() {
  if (!contactOrigin) return optionsReady;
  return deliveryOptions ||= fetch(contactOrigin + "/api/config", {
    signal: AbortSignal.timeout(4500), credentials:"omit", referrerPolicy:"no-referrer"
  }).then(r => r.ok ? r.json() : {}).catch(() => {
    deliveryOptions = null;
    return {};
  });
}
let analytics = false,
  widget;
const pendingEvents = [];
const allowMetrics = navigator.doNotTrack !== "1" && navigator.globalPrivacyControl !== true;
function track(name, data = {}) {
  if (!allowMetrics) return;
  const payload = { lang: langs[lang], ...data };
  if (analytics)
    try {
      if (name === "view")
        window.umami.track((props) => ({ ...props, url: routes[data.page] || "/" + data.page }));
      else window.umami.track(name, payload);
    } catch {}
  else if (pendingEvents.length < 32) pendingEvents.push([name, payload]);
}
optionsReady.then((config) => {
  if (!/^[a-f0-9-]{36}$/i.test(config?.umami) || !allowMetrics)
    return;
  const script = document.createElement("script");
  script.src = "https://cloud.umami.is/script.js";
  script.referrerPolicy = "no-referrer";
  script.dataset.websiteId = config.umami;
  script.dataset.autoTrack = "false";
  script.dataset.excludeSearch = "true";
  script.dataset.excludeHash = "true";
  script.onload = () => {
    analytics = true;
    for (const [name, data] of pendingEvents.splice(0)) track(name, data);
  };
  document.head.append(script);
});
document.addEventListener("click", (event) => {
  if (event.target.closest("[data-zoom]")) track("gallery_opened", {page:current});
  const filterButton = event.target.closest("[data-f]");
  if (filterButton) track("portfolio_filtered", {category:Number(filterButton.dataset.f)});
  const link = event.target.closest("a");
  if (link?.hostname === "youtu.be" || link?.hostname === "www.youtube.com") {
    track("video_link", {page:current});
    if (link.hostname === "youtu.be" && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && !event.defaultPrevented && /^\/[a-zA-Z0-9_-]{11}$/.test(link.pathname) && window.HTMLDialogElement) {
      event.preventDefault();
      showFilm(link);
    }
  }
  if (link && assets["cv.pdf"] && link.href === new URL(assets["cv.pdf"],document.baseURI).href) track("cv_open");
  if (link?.hostname === "github.com") track("github_link");
  if (link?.protocol === "mailto:") track("email_link");
  if (link?.hostname === "www.linkedin.com") track("linkedin_link");
  if (event.target.closest("#motion"))
    track("motion_toggle", { enabled: !paused });
});
const chatIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M4 17a10 10 0 1 1 3 3L2 22z"/><path d="M9 7l1 3-1 1q1 3 4 4l1-1 3 1q0 3-3 2-6-2-7-8 0-2 2-2z"/></svg>';
function briefFields(d, jobs) {
  if (jobs) return "";
  const field = (id, label, hint) =>
    '<label for="' +
    id +
    '">' +
    t(label) +
    '</label><input id="' +
    id +
    '" maxlength="120" placeholder="' +
    t(hint) +
    '">';
  return (
    '<details class="scope"><summary>' +
    t(
      d?.[0] === "build"
        ? "Timing or file links|Termin lub linki do plików|Zeitplan oder Dateilinks|Термін або посилання"
        : "Budget, timing or links|Budżet, termin lub linki|Budget, Termin oder Links|Бюджет, термін або посилання",
    ) +
    "</summary>" +
    (d?.[0] === "build"
      ? ""
      : field(
          "budget",
          "Budget|Budżet|Budget|Бюджет",
          "e.g. €500 or £500|np. 500 € lub 500 zł|z. B. 500 €|напр. 500 €",
        )) +
    field(
      "deadline",
      "Preferred timing|Termin realizacji|Wunschtermin|Бажаний термін",
      "Flexible|Do ustalenia|Flexibel|За домовленістю",
    ) +
    field(
      "reference",
      "Link to files or examples|Link do plików lub przykładów|Link zu Dateien oder Beispielen|Посилання на файли або приклади",
      "https://",
    ) +
    '<p class="note">' + t("Share a file link above or attach files in your email app.|Wklej link do plików lub dodaj załączniki w aplikacji pocztowej.|Dateilink einfügen oder Dateien in der E-Mail-App anhängen.|Вставте посилання на файли або додайте їх у поштовій програмі.") + "</p></details>"
  );
}
function setupForm(key) {
  const f = el("form");
  if (!f) return;
  const get = (id) => f.querySelector("#" + id);
  const m = get("message"),
    status = f.querySelector("[role=status]"),
    clear = get("clear");
  const d = services.find((x) => x[0] === key);
  const title =
    key === "jobs"
      ? "Sebastian Sitarski / " + t(jobsLabel)
      : "StarSky Works / " + t(d ? d[2] : projectLabel);
  const fields = [
    "message",
    "extra",
    "budget",
    "deadline",
    "reference",
    "reply",
  ];
  const savedKey = "brief-" + key;
  let previous = drafts[key],
    started = false,
    busy = false,
    deliveryId;
  if (!previous)
    try {
      previous = JSON.parse(stored(savedKey, "null"));
    } catch {}
  if (Array.isArray(previous))
    fields.forEach((id, i) => {
      if (get(id)) get(id).value = previous[i] || "";
    });
  const opts = [...f.querySelectorAll("[data-opt]")];
  const checked = () =>
    opts.filter((o) => o.getAttribute("aria-pressed") === "true");
  for (const opt of opts) {
    opt.setAttribute(
      "aria-pressed",
      !!previous?.[6]?.includes(opt.dataset.opt),
    );
    opt.onclick = () => {
      opt.setAttribute(
        "aria-pressed",
        opt.getAttribute("aria-pressed") !== "true",
      );
      if (!started) {
        track("contact_started", { topic: key });
        started = true;
      }
      save();
    };
  }
  const scope = f.querySelector(".scope");
  if (
    scope &&
    scope.querySelector("input") &&
    [...scope.querySelectorAll("input")].some((n) => n.value)
  )
    scope.open = true;
  const jump = el(".briefLink");
  if (jump)
    jump.onclick = () => {
      m.focus({ preventScroll: true });
      f.scrollIntoView({
        block: "start",
        behavior: paused ? "instant" : "smooth",
      });
    };
  function save() {
    const values = fields.map((id) => get(id)?.value || "");
    clear.hidden = !values.some(Boolean) && !checked().length;
    values.push(checked().map((o) => o.dataset.opt));
    drafts[key] = values;
    remember(savedKey, JSON.stringify(values));
    status.textContent = retry.hidden ? "" : unavailable;
    m.setCustomValidity("");
    deliveryId = null;
    remember(savedKey + "-id", "");
  }
  clear.hidden = !checked().length && !fields.some((id) => get(id)?.value);
  function erase() {
    f.reset();
    opts.forEach((o) => o.setAttribute("aria-pressed", "false"));
    save();
    delete drafts[key];
    try {
      sessionStorage.removeItem("ss-" + savedKey);
    } catch {}
  }
  clear.onclick = () => {
    erase();
    m.focus();
  };
  f.oninput = (e) => {
    if (!fields.includes(e.target.id)) return;
    if (!started) {
      track("contact_started", { topic: key });
      started = true;
    }
    save();
  };
  function valid() {
    if (!m.value.trim())
      m.setCustomValidity(
        t(
          "Enter your message|Wpisz wiadomość|Bitte Nachricht eingeben|Введіть повідомлення",
        ),
      );
    return m.reportValidity();
  }
  const body = () =>
    [
      checked()
        .map((o) => o.textContent)
        .join(", "),
      m.value.trim(),
      ...fields.slice(1, -1).map((id) => {
        const value = get(id)?.value.trim();
        return value
          ? (id === "extra" ? t(d[7]) : get(id).labels[0].textContent) +
              ": " +
              value
          : "";
      }),
    ]
      .filter(Boolean)
      .join("\n\n");
  const message = () => title + "\n\n" + body();
  function draft() {
    if (!valid()) return;
    track("email_draft", { topic: key });
    location.href =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(title) +
      "&body=" +
      encodeURIComponent(body());
  }
  get("mail").onclick = draft;
  if (get("wa"))
    get("wa").onclick = () => {
      if (!d && !body()) {
        track("whatsapp_open", { topic: key });
        window.open(
          "https://wa.me/" + numberWA,
          "_blank",
          "noopener,noreferrer",
        );
        return;
      }
      if (!valid()) return;
      track("whatsapp_open", { topic: key });
      window.open(
        "https://wa.me/" + numberWA + "?text=" + encodeURIComponent(message()),
        "_blank",
        "noopener,noreferrer",
      );
    };
  get("copy").onclick = async () => {
    if (!valid()) return;
    try {
      await navigator.clipboard.writeText(message());
      status.textContent = t("Copied|Skopiowano|Kopiert|Скопійовано");
    } catch {
      status.textContent = message();
    }
  };
  const errorText = t(
    "Could not confirm sending. Your draft is saved. Try your email app.|Brak potwierdzenia wysyłki. Szkic zapisany. Spróbuj w aplikacji pocztowej.|Versand nicht bestätigt. Entwurf gespeichert. Bitte E-Mail-App nutzen.|Надсилання не підтверджено. Чернетку збережено. Спробуйте пошту.",
  );
  let token = "";
  const send = get("send"), challenge = get("challenge"), retry = get("direct");
  const mail = get("mail"), utilities = f.querySelector(".utilities");
  const unavailable = t("Verification unavailable. Retry or use another contact option.|Weryfikacja niedostępna. Spróbuj ponownie lub wybierz inną formę kontaktu.|Prüfung nicht verfügbar. Erneut versuchen oder einen anderen Kontaktweg wählen.|Перевірка недоступна. Спробуйте ще раз або виберіть інший спосіб зв’язку.");
  function disableSend() {
    token = "";
    send.disabled = true;
  }
  function failed() {
    if (!f.isConnected) return;
    disableSend();
    retry.hidden = false;
    status.textContent = unavailable;
  }
  function enableDirect(config) {
    if (!config?.turnstile || !f.isConnected || !crypto.randomUUID) return;
    get("delivery").hidden = send.hidden = challenge.hidden = false;
    mail.className = "erase";
    utilities.prepend(mail);
    retry.hidden = true;
    const mount = () => {
      if (!f.isConnected) return;
      try {
        if (widget != null) window.turnstile.remove(widget);
        widget = window.turnstile.render(challenge, {
          sitekey: config.turnstile, action: "enquiry", language: langs[lang],
          size: challenge.clientWidth < 300 ? "compact" : "flexible", theme: day ? "light" : "dark",
          callback(value) {
            token = value;
            send.disabled = busy;
            retry.hidden = true;
            if (status.textContent === unavailable) status.textContent = "";
          },
          "expired-callback": failed, "error-callback": failed, "timeout-callback": failed
        });
      } catch { failed(); }
    };
    retry.onclick = () => enableDirect(config);
    if (window.turnstile) return mount();
    if (!challengeReady) challengeReady = new Promise((resolve,reject) => {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.onload = resolve;
      script.onerror = () => { script.remove(); challengeReady = null; reject(); };
      document.head.append(script);
    });
    challengeReady.then(mount,failed);
  }
  formOptions().then(enableDirect);
  f.onsubmit = async (e) => {
    e.preventDefault();
    if (busy || !valid()) return;
    if (get("delivery").hidden) {
      draft();
      return;
    }
    const reply = get("reply");
    reply.required = true;
    if (!reply.reportValidity() || !token) return;
    if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(reply.value.trim())) {
      reply.setCustomValidity(t("Check your email address.|Sprawdź adres e-mail.|Prüfe deine E-Mail-Adresse.|Перевірте адресу електронної пошти."));
      reply.reportValidity();
      reply.setCustomValidity("");
      return;
    }
    deliveryId ||= stored(savedKey + "-id", "") || crypto.randomUUID();
    remember(savedKey + "-id", deliveryId);
    busy = true;
    const lock = [...f.querySelectorAll("button,input,textarea")].filter(
      (x) => !x.disabled,
    );
    lock.forEach((x) => (x.disabled = true));
    status.textContent = t("Sending…|Wysyłanie…|Wird gesendet…|Надсилання…");
    try {
      const response = await fetch(contactOrigin + "/api/contact", {
        referrerPolicy: "no-referrer", credentials: "omit",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: key,
          reply: reply.value.trim(),
          body: body(),
          token,
          id: deliveryId,
        }),
        signal: AbortSignal.timeout(22000),
      });
      if (response.status === 429) {
        status.textContent = t("Too many requests. Wait a minute before trying again.|Za dużo zapytań. Spróbuj ponownie za minutę.|Zu viele Anfragen. Bitte in einer Minute erneut versuchen.|Забагато запитів. Спробуйте ще раз за хвилину.");
        track("contact_limited", {topic:key});
        return;
      }
      if (!response.ok || !(await response.json()).ok) throw Error();
      track("contact_submitted", { topic: key });
      if (!f.isConnected) {
        if (stored(savedKey + "-id", "") === deliveryId) {
          delete drafts[key];
          remember(savedKey, "null");
          remember(savedKey + "-id", "");
        }
        return;
      }
      erase();
      if (widget != null) window.turnstile.remove(widget);
      widget = null;
      f.removeAttribute("aria-labelledby");
      f.innerHTML = '<div class="receipt" tabindex="-1" role="status"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><path d="M13 24l8 8 15-17"/></svg><h2>' +
        t("Message sent|Wiadomość wysłana|Nachricht gesendet|Повідомлення надіслано") +
        '</h2><p>' + t("Thanks for getting in touch. I’ll reply by email.|Dzięki za kontakt. Odpowiem e-mailem.|Danke für die Nachricht. Ich antworte per E-Mail.|Дякую за звернення. Відповім електронною поштою.") +
        '</p><button class="btn secondary" type="button">' + t("New message|Nowa wiadomość|Neue Nachricht|Нове повідомлення") + '</button></div>';
      const dock = el(".quoteDock");
      if (dock) dock.style.display = "none";
      if (jump) jump.onclick = () => f.firstElementChild.focus();
      f.firstElementChild.focus();
      f.querySelector("button").onclick = () => {
        if (dock) dock.style.display = "";
        f.outerHTML = form(d, key === "jobs");
        setupForm(key);
        el("#message").focus();
      };
    } catch {
      track("contact_failed", {topic:key});
      status.textContent = errorText;
    } finally {
      busy = false;
      token = "";
      lock.forEach((x) => (x.disabled = false));
      send.disabled = true;
      if (f.isConnected && widget != null) window.turnstile.reset(widget);
    }
  };
}
function service(d) {
  const related = projects.find((p) => p[0] === d[1]);
  let example = related
    ? '<div class="stack">' +
      row("#" + related[0], related[1], t(related[3]) + " · " + t(related[4])) +
      "</div>"
    : "";
  if (d[0] === "xr")
    example = example.replace(
      "</a></div>",
      "</a>" +
        row(
          "#csar",
          "CSAR Training Machine",
          t(projects.find((p) => p[0] === "csar")[4]),
        ) +
        "</div>",
    );
  if (d[0] === "design")
    example =
      '<div class="stack">' +
      row(
        "#portfolio/branding",
        visualTitle,
        identities
          .slice(0, 3)
          .map((x) => x[1])
          .join(" · "),
      ) +
      "</div>";
  return (
    '<section class="service split"><div>' +
    anchor("#services", icon("back") + t(allServices), "back", false) +
    mark(t(titles.services)) +
    "<h1>" +
    t(d[2]) +
    '</h1><p class="lead">' +
    t(d[4]) +
    "</p>" +
    example +
    "<ul>" +
    t(d[5])
      .split(";")
      .map((l) => "<li>" + l + "</li>")
      .join("") +
    "</ul>" +
    serviceHelp(d[0]) +
    '<button class="btn briefLink" type="button">' +
    t("Request a quote|Zapytaj o wycenę|Angebot anfragen|Запит на оцінку") +
    icon("right") +
    "</button></div>" +
    '<div class="brief"><p class="lead">' +
    t(
      "Send a short brief. I’ll review the scope and suggest a first step before we agree on a quote.|Opisz krótko swój pomysł. Przejrzę zakres prac i zaproponuję pierwszy krok przed ustaleniem ceny.|Beschreibe kurz dein Vorhaben. Ich prüfe den Umfang und schlage vor dem Angebot einen ersten Schritt vor.|Коротко опишіть задум. Я перегляну обсяг робіт і запропоную перший крок перед узгодженням ціни.",
    ) +
    "</p>" +
    form(d) +
    "</div>" +
    "</section>"
  );
}
function portfolio() {
  const filters = [
    "All|Wszystkie|Alle|Усі",
    "Unity / XR",
    "Web",
    "Hardware / 3D|Sprzęt / 3D|Hardware / 3D|Обладнання / 3D",
    "Branding|Branding|Branding|Брендинг",
  ];
  return (
    "<section>" +
    mark("Sebastian Sitarski / " + t(titles.portfolio)) +
    '<h1>Software Developer</h1><p class="lead">Unity · C# · OpenXR · Meta Quest</p><div class="actions">' +
    btn(
      "#about",
      "Experience & education|Doświadczenie i edukacja|Erfahrung & Ausbildung|Досвід та освіта",
    ) +
    cv() +
    anchor(github, "GitHub") +
    '<button id="dataInfo">' + t("Privacy|Prywatność|Datenschutz|Приватність") + '</button>' +
    "</div></section>" +
    feature() +
    '<section class="workIndex"><div class="between"><h2>' +
    t("Project archive|Archiwum projektów|Projektarchiv|Архів проєктів") +
    "</h2>" +
    anchor(
      "#archive",
      "Full archive|Pełne archiwum|Gesamtes Archiv|Увесь архів",
    ) +
    '</div><div class="pills">' +
    filters
      .map((l, i) => '<button data-f="' + i + '">' + t(l) + "</button>")
      .join("") +
    '</div><div class="tiles">' +
    projects
      .slice(1)
      .map(
        (p) =>
          '<a href="#' +
          p[0] +
          '" data-group="' +
          { XR: 1, Web: 2, Hardware: 3 }[p[2]] +
          '" class="tile">' +
          '<div class="entry">' +
          mark(
            t(
              {
                csar: "Swansea / Team|Swansea / Projekt grupowy|Swansea / Team|Swansea / Команда",
                tesla:
                  "Imersifi / Internship|Imersifi / Praktyki|Imersifi / Praktikum|Imersifi / Стажування",
              }[p[0]] || p[3],
            ),
          ) +
          "<h3>" +
          p[1] +
          "</h3></div><p>" +
          t(p[4]) +
          '</p><div class="textlink">' +
          t(caseLabel) +
          icon("right") +
          "</div></a>",
      )
      .join("") +
    "</div></section>" +
    jobClosing()
  );
}
function project(p) {
  const parent =
      services.find((d) => d[1] === p[0]) ||
      (["tesla", "csar"].includes(p[0]) ? services[0] : null),
    from = history.state?.from,
    returnService = parent && from === parent[0];
  const previous = returnService
    ? parent[0]
    : ["home", "about", "archive"].includes(from)
      ? from
      : "portfolio";
  const back = anchor(
    "#" + previous,
    icon("back") + t(returnService ? parent[2] : titles[previous]),
    "back",
    false,
  );
  return (
    '<section class="projectCover">' +
    back +
    mark(p[3]) +
    "<h1>" +
    p[1] +
    '</h1><p class="lead">' +
    t(details[p[0]][1]) +
    "</p><b>" +
    details[p[0]][0] +
    '</b><div class="teslaDiagram">' +
    blueprint("xr") +
    "<div>" +
    t("Scan the room|Skanowanie pokoju|Raum scannen|Сканування кімнати") +
    " / " +
    t("Place the car|Ustawienie auta|Auto platzieren|Розташування авто") +
    " / " +
    t(
      "Test doors and lights|Test drzwi i świateł|Türen und Licht testen|Перевірка дверей і світла",
    ) +
    '</div></div></section><section class="compact">' +
    row("#archive/placement", "Imersifi / " + t(titles.archive)) +
    row("#xr", services[0][2]) +
    "</section>"
  );
}
function about() {
  return profile();
}
function contact() {
  const jobs = pageKey() === "contact/jobs";
  const choice = (active, href, label) =>
    '<a class="intent" ' +
    (active ? 'aria-current="page" ' : "") +
    'href="' +
    href +
    '">' +
    t(label) +
    "</a>";
  const brief = jobs
    ? "For a developer role, send the job description or a link to the vacancy. I work in English and Polish.|Jeśli szukasz programisty, prześlij opis stanowiska lub link do oferty. Pracuję po polsku i angielsku.|Für eine Entwicklerstelle schick mir die Stellenbeschreibung oder einen Link. Ich arbeite auf Englisch und Polnisch.|Якщо ви шукаєте розробника, надішліть опис посади або посилання на вакансію. Я працюю англійською та польською."
    : "Tell me what you’d like to make, or start a chat on WhatsApp.|Opisz swój pomysł lub rozpocznij rozmowę na WhatsAppie.|Beschreib dein Vorhaben oder starte einen Chat auf WhatsApp.|Опишіть свій задум або почніть розмову у WhatsApp.";
  return (
    '<section class="service split"><div>' +
    mark(
      jobs
        ? "Sebastian Sitarski / Software Developer"
        : "StarSky Works / EU & UK",
    ) +
    "<h1>" +
    t(getIn) +
    '</h1><div class="intents">' +
    choice(!jobs, "#contact", projectLabel) +
    choice(jobs, "#contact/jobs", jobsLabel) +
    "</div><p>" +
    t(brief) +
    "</p>" +
    (jobs
      ? '<div class="actions">' + cv() + anchor(linkedin, "LinkedIn") + "</div>"
      : "") +
    "</div>" +
    form(null, jobs) +
    "</section>"
  );
}
// Drive the original WebGL landscape from the active hero. Pause offscreen and cap frame rate.
let stop = () => {},
  redraw = () => {};
function scene() {
  const hero = el(".hero"),
    sky = el(".sky"),
    orb = el(".orb"),
    pause = el("#motion");
  const rotation = rotateSpecialties(hero);
  pause.title = toggleLabel();
  pause.setAttribute("aria-label", pause.title);
  pause.innerHTML = icon(paused ? "play" : "pause");
  let width,
    height,
    bx,
    by,
    radius,
    x = 0,
    y = 0,
    dx = 0,
    dy = 0,
    frame = 0,
    last = 0,
    nextFrame = 0,
    rate = 0,
    activeUntil = 0,
    clock = 0,
    visible = true,
    active = true;
  // Absolute time keeps lighting independent of resize, input and frame rate.
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function fade(initial) {
    let a = initial,
      b = initial,
      start = 0,
      duration = 1;
    return {
      value(now) {
        const u = Math.max(0, Math.min(1, (now - start) / duration));
        return a + (b - a) * u * u * (3 - 2 * u);
      },
      to(next, ms) {
        if (next === b) return;
        const now = performance.now();
        a = this.value(now);
        b = next;
        start = now;
        duration = reduced.matches ? 90 : ms;
      },
      busy(now) {
        return now < start + duration;
      },
    };
  }
  const skyMix = fade(day ? 0 : 1),
    illumination = fade(0);
  let fadeFrame = 0,
    releaseLight = 0,
    rippleStart = -10;
  function refreshLight() {
    cancelAnimationFrame(fadeFrame);
    if (!active || document.hidden || !visible) return;
    draw();
    const now = performance.now();
    if (paused && (skyMix.busy(now) || illumination.busy(now)))
      fadeFrame = requestAnimationFrame(refreshLight);
  }
  let mouse = false,
    inertia = 0,
    sample = 0;
  let engine = null,
    autoAngle = 0,
    resumeAt = 1.8,
    spin = 0,
    lift = 0,
    grab = null,
    dragged = false,
    pressed = false;
  function size() {
    width = hero.clientWidth;
    const stacked =
      width <= 760 &&
      !matchMedia("(max-height:540px) and (orientation:landscape)").matches;
    if (stacked && !document.body.classList.contains("cinema")) {
      const top = el("header nav").getBoundingClientRect().bottom;
      const end = hero.querySelector(".copy").offsetTop;
      const gap = end - top;
      orb.style.width =
        Math.max(80, Math.min(width * 0.34, gap * 0.59, 176)) + "px";
      orb.style.top = top + gap * 0.49 + "px";
    } else {
      orb.style.removeProperty("width");
      orb.style.removeProperty("top");
    }
    height = document.body.classList.contains("cinema")
      ? hero.clientHeight
      : stacked
        ? Math.round(
            Math.max(
              orb.offsetTop + orb.offsetHeight * 0.76,
              hero.querySelector(".copy").offsetTop * 1.075,
            ),
          )
        : hero.clientHeight;
    hero.style.setProperty("--scene-height", height + "px");
    bx = orb.offsetLeft;
    by = orb.offsetTop;
    radius = orb.offsetWidth / 2;
    if (engine) engine.canvas.style.height = height + "px";
    draw();
  }
  const monitor = new URLSearchParams(location.search).get("debug")==="1"
    ? document.createElement("pre") : null;
  let reportAt = 0;
  if (monitor) {
    monitor.id = "sceneStats";
    monitor.setAttribute("aria-hidden","true");
    monitor.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:5000;pointer-events:none;background:#031121e8;color:#fff;border:1px solid #fff4;border-radius:12px;padding:12px;margin:0;font:12px/1.5 monospace;white-space:pre";
    document.body.append(monitor);
  }
  function report(now,force=false) {
    if (!monitor || (!force && now < reportAt)) return;
    reportAt = now + 350;
    if (!engine) {
      monitor.textContent = "StarSky / WebGL inactive";
      return;
    }
    const s = engine.diagnostics();
    const stopped = paused || !visible || document.hidden || modalOpen;
    const timing = stopped ? "Paused" : !s.mean ? "Measuring..." :
      (1000/s.mean).toFixed(1)+" / "+s.goal+" FPS  "+s.mean.toFixed(1)+" ms";
    monitor.textContent = [
      "StarSky / "+s.name+"   S AA "+s.aa+"x",timing,
      "Render    "+s.width+"x"+s.height,
      "Textures  "+s.texture,
      "Late frames  "+s.misses,
    ].join("\n");
  }
  function draw(dt = 0, target = 0, intervalMs = 0) {
    if (!active) return;
    // Use the original camera response and cap the excursion on wide monitors.
    const desk = width > 760;
    const reach = Math.min(width, height * 1.78, 1800);
    px = paused ? 0 : dx * reach * (desk ? 0.031 : 0.024);
    py = paused ? 0 : dy * height * (desk ? 0.018 : 0.012);
    const now = performance.now();
    blend = skyMix.value(now);
    if (enabled)
      mixScene(
        {
          sx: Math.min(1, width / height / 1.77577),
          left: Math.max(0, 1 - width / height / 1.77577) * 0.6,
        },
        clock,
        0.45 + 0.25 * Math.sin(clock * 0.31),
        0.55,
      );
    const progress =
      !engine || paused || document.body.classList.contains("cinema")
        ? 0
        : Math.max(0, Math.min(1, scrollY / hero.clientHeight));
    // Scroll the landscape more slowly than the foreground. Keep the hit area on the sphere.
    const offset =
      width > 760
        ? Math.min(height * 0.21, progress * hero.clientHeight * 0.23)
        : 0;
    const focal = Math.max(width, height) * 1.12;
    const yaw = Math.atan2(px * 0.46, focal);
    const pitch = Math.atan2(-py * 0.46, focal);
    const zoom = paused ? 1 : 1.028;
    const camera =
      "perspective(" +
      focal +
      "px) translateZ(" +
      focal +
      "px) rotateY(" +
      yaw +
      "rad) rotateX(" +
      pitch +
      "rad) translateZ(" +
      -focal +
      "px) scale(" +
      zoom +
      ")";
    const plane = engine ? engine.canvas : sky;
    const motion = paused ? "none" : "translateY(" + offset + "px) " + camera;
    if (plane.style.transform !== motion) plane.style.transform = motion;
    // Project the sphere centre through the same camera as the glass hit target.
    const fx = bx - px * 0.1;
    const fy = by + Math.sin(clock * 0.59) * height * 0.005 - py * 0.1 - offset;
    const u = fx - width * 0.5,
      v = fy - height * 0.5;
    const z = Math.sin(pitch) * v - focal * Math.cos(pitch);
    const factor = focal / (Math.sin(yaw) * u - Math.cos(yaw) * z);
    const ax =
      (Math.cos(yaw) * u + Math.sin(yaw) * z) * factor + width * 0.5 - bx;
    const ay =
      (Math.cos(pitch) * v + focal * Math.sin(pitch)) * factor +
      height * 0.5 -
      by +
      offset;
    if (!engine)
      orb.querySelector("img").style.transform =
        "perspective(350px) rotateY(" + spin + "rad) rotateX(" + lift + "rad)";
    orb.style.transform =
      "translate(calc(-50% + " + ax + "px),calc(-50% + " + ay + "px))";
    if (engine) {
      const ready = engine.paint(
        width,
        height,
        devicePixelRatio,
        width * 0.5 + u / zoom,
        height * 0.5 + v / zoom,
        radius / zoom,
        px / width,
        py / height,
        clock,
        dt,
        spin + autoAngle + px * 0.0045,
        lift + py * 0.009,
        illumination.value(now),
        progress,
        blend,
        paused ? 10 : clock - rippleStart,
        target,
        intervalMs,
      );
      hero.classList.toggle("rendered", ready);
      report(now, !target && paused);
    }
  }
  function tick(now) {
    if (!active) return;
    if (modalOpen) return;
    const idle =
      !grab &&
      !pressed &&
      Math.abs(x - dx) + Math.abs(y - dy) < 0.002 &&
      !inertia &&
      !spin &&
      !lift &&
      !skyMix.busy(now) &&
      !illumination.busy(now);
    if (!idle) activeUntil = now+650;
    const wanted = idle && (visibleRatio < .4 || navigator.connection?.saveData) ?
      12 : now < activeUntil && !navigator.connection?.saveData ? 60 : 30;
    const period = 1000/wanted;
    if (wanted !== rate) {
      rate = wanted;
      nextFrame = Math.min(nextFrame,last+period);
    }
    // Carry fractional deadlines over on 75, 120 and 144 Hz displays.
    if (now+.65 >= nextFrame) {
      const elapsed = now-last;
      const dt = Math.min(.1,elapsed/1000);
      nextFrame = now-nextFrame >= period ? now+period : nextFrame+period;
      last = now;
      clock += dt;
      // Fixed time constants keep the same response across frame rates.
      const follow = 1 - Math.exp(-dt * (mouse ? 4.5 : 3.6));
      dx += (x - dx) * follow;
      dy += (y - dy) * follow;
      // Critically damped spring along the shortest arc to the front.
      if (!grab && (spin || lift || inertia)) {
        const a = Math.atan2(Math.sin(spin), Math.cos(spin));
        const decay = Math.exp(-5.6 * dt);
        const speed = inertia + 5.6 * a;
        spin = (a + speed * dt) * decay;
        inertia = (inertia - 5.6 * speed * dt) * decay;
        lift *= decay;
        if (Math.abs(spin) + Math.abs(lift) + Math.abs(inertia) < 0.001)
          spin = lift = inertia = 0;
      }
      // Ease into a 54 second orbit. Move faster edge-on to keep the mark readable.
      if (engine && !grab && !pressed && !reduced.matches && clock > resumeAt) {
        const ramp = Math.min(1, (clock - resumeAt) / 1.3);
        const speed = (1 - 0.12 * Math.cos(2 * autoAngle)) / Math.sqrt(0.9856);
        autoAngle = (autoAngle + dt * ramp * speed * Math.PI / 27) % (2 * Math.PI);
      }
      draw(dt, rate, elapsed);
    }
    frame = requestAnimationFrame(tick);
  }
  function start() {
    cancelAnimationFrame(frame);
    engine?.suspend();
    rate = 0;
    reportAt = 0;
    if (engine && monitor && (paused || !visible || document.hidden || modalOpen)) report(performance.now(),true);
    if (modalOpen) return;
    if (!paused && visible && !document.hidden && active) {
      last = performance.now();
      nextFrame = last+1000/60;
      frame = requestAnimationFrame(tick);
    } else refreshLight();
  }
  hero.onpointermove = (e) => {
    if (e.pointerType === "mouse" && !grab) {
      if (paused) return;
      mouse = true;
      const bounds = hero.getBoundingClientRect();
      x = ((e.clientX - bounds.left) / bounds.width - 0.5) * 1.0;
      y = ((e.clientY - bounds.top) / bounds.height - 0.5) * 1.0;
    }
  };
  hero.onpointerleave = () => (x = y = 0);
  let hovering = false, pressedAt = 0;
  function hoverOrb(e) {
    if (e.pointerType !== "mouse") return;
    hovering = e.type === "pointerenter";
    updateLight();
  }
  orb.onpointerenter = orb.onpointerleave = hoverOrb;
  function hold(value) {
    pressed = value;
    if (value) {
      pressedAt = performance.now();
      rippleStart = clock;
    }
    updateLight();
  }
  function updateLight() {
    const value = hovering || pressed;
    clearTimeout(releaseLight);
    orb.classList.toggle("lit", value);
    if (value) {
      illumination.to(1, 370);
      refreshLight();
    } else {
      // Finish the attack on a quick tap, without latching the light.
      const wait = reduced.matches
        ? 0
        : Math.max(0, 235 - (performance.now() - pressedAt));
      releaseLight = setTimeout(() => {
        illumination.to(0, 680);
        refreshLight();
      }, wait);
    }
  }
  function release(e) {
    if (e && e.pointerId !== grab?.id) return;
    if (!grab && !pressed) return;
    if (!e || e.type !== "pointerup" || e.timeStamp - sample > 80) inertia = 0;
    if (grab && dragged) {
      spin += autoAngle;
      autoAngle = 0;
      resumeAt = clock + 2.2;
    }
    grab = null;
    if (paused || document.hidden) spin = lift = inertia = 0;
    hold(false);
  }
  orb.onpointerdown = (e) => {
    if (grab || !e.isPrimary || e.button !== 0) return;
    inertia = 0;
    sample = e.timeStamp;
    grab = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      spin,
      lift,
      touch: e.pointerType === "touch",
    };
    dragged = false;
    orb.setPointerCapture(e.pointerId);
    hold(true);
  };
  orb.onpointermove = (e) => {
    if (!grab || grab.id !== e.pointerId) return;
    const u = e.clientX - grab.x,
      v = e.clientY - grab.y;
    if (!dragged && Math.max(Math.abs(u), Math.abs(v)) < 7) return;
    if (!dragged && grab.touch && Math.abs(u) <= Math.abs(v) * 1.25)
      return release();
    dragged = true;
    const next = grab.spin + u * 0.012;
    inertia = Math.max(
      -2,
      Math.min(2, ((next - spin) * 1000) / Math.max(8, e.timeStamp - sample)),
    );
    sample = e.timeStamp;
    spin = next;
    if (!grab.touch) lift = Math.max(-1, Math.min(1, grab.lift + v * 0.01));
    if (paused) draw();
  };
  orb.onpointercancel = orb.onpointerup = orb.onlostpointercapture = release;
  const cancelHold = () => {
    hovering = false;
    if (grab || pressed) release();
    else updateLight();
  };
  window.addEventListener("blur", cancelHold);
  orb.onblur = () => release();
  orb.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!e.repeat) hold(true);
    } else if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      spin += e.key === "ArrowLeft" ? -0.38 : 0.38;
      draw();
    }
  };
  orb.onkeyup = (e) => {
    if (!grab && [" ", "Enter", "ArrowLeft", "ArrowRight"].includes(e.key)) {
      if (paused) spin = lift = inertia = 0;
      hold(false);
    }
  };
  pause.onclick = () => {
    paused = !paused;
    rotation.motion();
    if (paused) {
      autoAngle = spin = lift = inertia = dx = dy = x = y = 0;
      resumeAt = clock + 1.8;
      release();
    }
    root.classList.toggle("still", paused);
    if (paused) {
      entrance?.disconnect();
      main
        .querySelectorAll(".waiting")
        .forEach((n) => n.classList.remove("waiting"));
    }
    remember("motion", paused ? "off" : "on");
    pause.title = toggleLabel();
    pause.setAttribute("aria-label", pause.title);
    pause.innerHTML = icon(paused ? "play" : "pause");
    menu.open = false;
    menu.querySelector("summary").focus({ preventScroll: true });
    start();
  };
  let neutral = null;
  function resetTilt() {
    neutral = null;
    x = y = 0;
    release();
  }
  screen.orientation?.addEventListener("change", resetTilt);
  function tilt(e) {
    if (
      paused ||
      document.hidden ||
      !Number.isFinite(e.beta) ||
      !Number.isFinite(e.gamma)
    )
      return;
    mouse = false;
    if (!neutral) neutral = [e.gamma, e.beta];
    const clamp = (v) => Math.max(-1, Math.min(1, v / 22));
    x = clamp(e.gamma - neutral[0]);
    y = clamp(e.beta - neutral[1]);
    if (finger === null && !document.hidden) {
      const offset = Math.round(x * 8);
      if (main._lastTilt !== offset) {
        main._lastTilt = offset;
        main.style.setProperty("--glass-light", offset + "%");
      }
    }
  }
  const orientation = () => window.addEventListener("deviceorientation", tilt);
  if (matchMedia("(pointer:coarse)").matches && window.isSecureContext) {
    if (window.DeviceOrientationEvent?.requestPermission) {
      const ask = document.createElement("button");
      ask.title = t(
        "Enable tilt|Włącz żyroskop|Neigung aktivieren|Увімкнути нахил",
      );
      ask.setAttribute("aria-label", ask.title);
      ask.innerHTML = icon("pc");
      pause.before(ask);
      ask.onclick = async () => {
        try {
          if (
            (await DeviceOrientationEvent.requestPermission()) === "granted"
          ) {
            orientation();
            ask.remove();
          } else ask.disabled = true;
        } catch {
          ask.disabled = true;
        }
      };
    } else orientation();
  }
  // Original positional ambience. Do not start an audio context until requested.
  const sound = document.createElement("button");
  const soundLabel = t(
    "Ambient sound|Dźwięki otoczenia|Umgebungsgeräusche|Звуки природи",
  );
  sound.title = soundLabel;
  sound.setAttribute("aria-label", soundLabel);
  sound.setAttribute("aria-pressed", "false");
  sound.innerHTML =
    '<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6m3-9q6 6 0 12"/></svg>';
  el("#cinema").before(sound);
  let audio,
    gain,
    px = 0,
    py = 0,
    blend = 0;
  let enabled = false,
    revision = 0,
    muteTimer,
    lastMix = -1;
  const beds = [];
  function buildSound() {
    audio = new AudioContext();
    gain = audio.createGain();
    gain.gain.value = 0;
    gain.connect(audio.destination);
    // Two point sources and a diffuse pair of independent wind channels.
    for (const [name, low, high, x, z] of [
      ["falls", 155, 3200, -1, -2],
      ["lake", 75, 930, 0.5, -1],
      ["windL", 90, 420, -1, -1],
      ["windR", 100, 510, 1, -1],
    ]) {
      const source = audio.createBufferSource();
      const buffer = audio.createBuffer(
        1,
        audio.sampleRate * (4 + beds.length),
        audio.sampleRate,
      );
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = 2 * Math.random() - 1;
      source.buffer = buffer;
      source.loop = true;
      const hp = audio.createBiquadFilter(),
        lp = audio.createBiquadFilter(),
        level = audio.createGain();
      hp.type = "highpass";
      hp.frequency.value = low;
      lp.type = "lowpass";
      lp.frequency.value = high;
      hp.Q.value = lp.Q.value = 0.55;
      level.gain.value = 0;
      const point = audio.createPanner();
      point.panningModel = name.startsWith("wind") ? "equalpower" : "HRTF";
      point.distanceModel = "inverse";
      point.rolloffFactor = 0.42;
      point.setPosition(x, name === "lake" ? -0.48 : 0, z);
      source
        .connect(hp)
        .connect(lp)
        .connect(level)
        .connect(point)
        .connect(gain);
      source.start();
      beds.push({ level, lp, point });
    }
  }
  function mixScene(view, wind, gust, exposure) {
    if (!enabled || !audio || beds.length !== 4 || document.hidden) return;
    const now = audio.currentTime;
    if (now - lastMix < 0.055 && !paused) return;
    lastMix = now;
    const [falls, lake, left, right] = beds;
    const follow = (param, target) => param.setTargetAtTime(target, now, 0.16);
    const azimuth = (u, depth) =>
      Math.max(
        -1.65,
        Math.min(
          1.65,
          2 * ((u - view.left) / view.sx - 0.5) + (depth * px) / innerWidth,
        ),
      );
    const fx = azimuth(0.3465, 0.65),
      lx = azimuth(0.765, 0.48);
    const position = (p, x, y, z) => {
      if (p.positionX) {
        follow(p.positionX, x);
        follow(p.positionY, y);
        follow(p.positionZ, z);
      } else p.setPosition(x, y, z);
    };
    position(falls.point, fx * 1.65, -0.18 - py / innerHeight, -1.85);
    position(lake.point, lx, -0.55 - py / innerHeight, -1.1);
    follow(falls.level.gain, (0.145 - 0.035 * Math.max(0, Math.abs(fx) - 1)) * (1 - 0.36 * blend));
    follow(falls.lp.frequency, 3200 - 780 * Math.abs(fx) - 620 * blend);
    follow(
      lake.level.gain,
      0.105 + 0.055 * gust + 0.022 * Math.sin(wind * 1.05) + 0.025 * blend,
    );
    follow(lake.lp.frequency, 720 + 480 * gust - 180 * blend);
    const air = (0.055 + 0.115 * gust) * (1 - 0.19 * blend);
    const sweep = 0.24 * Math.sin(0.37 * wind);
    follow(left.level.gain, air * (1 - sweep));
    follow(right.level.gain, air * (1 + sweep));
    follow(left.lp.frequency, 330 + 540 * gust - 90 * blend);
    follow(right.lp.frequency, 380 + 490 * gust - 105 * blend);
  }
  async function syncSound() {
    const token = ++revision;
    clearTimeout(muteTimer);
    sound.setAttribute("aria-pressed", String(enabled));
    try {
      if (!enabled || document.hidden) {
        if (!audio) return;
        gain.gain.setTargetAtTime(0, audio.currentTime, 0.065);
        if (document.hidden) await audio.suspend();
        else
          muteTimer = setTimeout(() => {
            if (token === revision) audio.suspend().catch(() => {});
          }, 420);
        return;
      }
      if (!audio) buildSound();
      await audio.resume();
      if (token !== revision) return;
      lastMix = -1;
      mixScene({ sx: 1, left: 0 }, 0, 0.4, 0.55);
      gain.gain.setTargetAtTime(0.42, audio.currentTime, 0.34);
      sound.title = t("Mute ambience|Wycisz otoczenie|Ton aus|Вимкнути звук");
    } catch {
      if (token !== revision) return;
      enabled = false;
      sound.setAttribute("aria-pressed", "false");
      sound.title = t(
        "Audio unavailable|Dźwięk niedostępny|Ton nicht verfügbar|Звук недоступний",
      );
      if (audio) audio.close().catch(() => {});
      audio = null;
      beds.length = 0;
    }
  }

  sound.onclick = () => {
    enabled = !enabled;
    sound.title = soundLabel;
    syncSound();
  };
  const onVisibility = () => {
    if (document.hidden) cancelHold();
    if (enabled) syncSound();
  };
  document.addEventListener("visibilitychange", onVisibility);
  const resize = new ResizeObserver(size);
  resize.observe(hero);
  resize.observe(el("header"));
  let visibleRatio = 1;
  const observer = new IntersectionObserver((entries) => {
    const entry = entries[entries.length-1];
    visibleRatio = entry.intersectionRatio;
    visible = entry.isIntersecting;
    if (
      visible &&
      !engine &&
      hero.classList.contains("booting") &&
      !document.hidden
    )
      queueMicrotask(ensureScene);
    if (!visible) {
      x = y = dx = dy = spin = lift = inertia = autoAngle = 0;
      resumeAt = clock + 1.8;
      cancelHold();
    }
    start();
  }, {threshold:[0,0.4]});
  observer.observe(hero);
  window.addEventListener("resize", size);
  document.addEventListener("visibilitychange", start);
  document.addEventListener("scenevisibility", start);
  const cinema = el("#cinema");
  const controls = el(".controls");
  const menu = document.createElement("details");
  menu.id = "sceneMenu";
  menu.innerHTML =
    '<summary aria-label="' +
    t(
      "Scene settings|Ustawienia sceny|Szeneneinstellungen|Налаштування сцени",
    ) +
    '"><svg viewBox="0 0 24 24"><path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/></svg></summary>';
  menu.append(controls);
  el(".tools").append(menu);
  const outside = (e) => {
    if (!menu.contains(e.target)) menu.open = false;
  };
  const closeMenu = () => {
    menu.open = false;
  };
  window.addEventListener("scroll", closeMenu, { passive: true });
  document.addEventListener("pointerdown", outside);
  document.addEventListener("focusin", outside);
  const leave = document.createElement("button");
  leave.className = "leave";
  leave.textContent =
    t("Exit cinema|Zamknij kino|Kino verlassen|Вийти з кінорежиму") + " ×";
  leave.onclick = () => toggle();
  hero.append(leave);

  let savedScroll = 0;
  function toggle() {
    if (!document.body.classList.contains("cinema")) savedScroll = scrollY;
    const on = document.body.classList.toggle("cinema");
    cinema.setAttribute("aria-pressed", String(on));
    document
      .querySelectorAll(
        "header,.hero .copy,.teaser,main>section:not(.hero),footer",
      )
      .forEach((n) => (n.inert = on));
    if (on) {
      scrollTo(0, 0);
      x = y = 0;
    } else scrollTo(0, savedScroll);
    size();
    menu.open = false;
    (on ? leave : menu.querySelector("summary")).focus({ preventScroll: true });
  }
  cinema.onclick = toggle;
  const esc = (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
      return;
    }
    if (e.key === "Escape" && document.body.classList.contains("cinema"))
      toggle();
  };
  document.addEventListener("keydown", esc);
  size();
  start();
  redraw = () => {
    skyMix.to(day ? 0 : 1, 1550);
    refreshLight();
  };
  if (history.state?.cinema) {
    toggle();
    history.replaceState({ ...history.state, cinema: false }, "");
  }
  hero.classList.add("booting");
  // Paint navigation and the still fallback before starting mobile GPU work.
  let bootFrame = 0;
  let startedScene = false;
  function ensureScene() {
    if (active && visible && !document.hidden && !startedScene) attachScene();
  }
  document.addEventListener("visibilitychange", ensureScene);
  const attachScene = () => {
    if (startedScene) return;
    startedScene = true;
    return getRenderer().then((result) => {
      hero.classList.remove("booting");
      if (!active) return;
      if (!result) return report(performance.now(),true);
      result.suspend();
      engine = result;
      resumeAt = clock + 1.8;
      orb.style.opacity = "";
      hero.querySelector("canvas").replaceWith(engine.canvas);
      engine.canvas.onwebglcontextlost = () => {
        hero.classList.remove("rendered");
        engine = null;
        report(performance.now(),true);
        landscapeEngine = null;
      };
      size();
    });
  };
  if (compactView()) {
    bootFrame = requestAnimationFrame(() => {
      if (active)
        bootFrame = requestAnimationFrame(() => {
          ensureScene();
        });
    });
  } else ensureScene();
  stop = () => {
    document.removeEventListener("visibilitychange", ensureScene);
    cancelAnimationFrame(bootFrame);
    rotation.destroy();
    monitor?.remove();
    if (engine) engine.canvas.onwebglcontextlost = null;
    document.removeEventListener("pointerdown", outside);
    document.removeEventListener("focusin", outside);
    window.removeEventListener("scroll", closeMenu);
    menu.remove();
    active = false;
    cancelAnimationFrame(fadeFrame);
    clearTimeout(releaseLight);
    ++revision;
    clearTimeout(muteTimer);
    document.removeEventListener("visibilitychange", onVisibility);
    if (audio) audio.close().catch(() => {});
    document.removeEventListener("keydown", esc);
    el("header").inert = false;
    el("footer").inert = false;
    main.style.removeProperty("--glass-light");
    main._lastTilt = null;
    window.removeEventListener("deviceorientation", tilt);
    observer.disconnect();
    resize.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", size);
    window.removeEventListener("blur", cancelHold);
    screen.orientation?.removeEventListener("change", resetTilt);
    document.removeEventListener("visibilitychange", start);
    document.removeEventListener("scenevisibility", start);
    redraw = () => {};
  };
}
// Keep each history entry's list filter and scroll position independent.
history.scrollRestoration = "manual";
window.addEventListener("pagehide", () => {
  history.replaceState(
    {
      ...history.state,
      scroll: scrollY,
      filter: current === "portfolio" ? filter : undefined,
    },
    "",
  );
});
let current = "",
  filter = 0;
function applyFilter(i) {
  filter = i;
  remember("portfolioFilter", String(i));
  document.querySelectorAll("[data-f]").forEach((b) => {
    let on = Number(b.dataset.f) === i;
    b.classList.toggle("chosen", on);
    b.setAttribute("aria-pressed", String(on));
    b.onclick = () => {
      const next = Number(b.dataset.f);
      history.replaceState(
        { ...history.state, filter: next },
        "",
        pageUrl(
          next === 4
            ? "portfolio/branding"
            : next === 3
              ? "portfolio/hardware"
              : "portfolio",
        ),
      );
      applyFilter(next);
    };
  });
  document
    .querySelectorAll("[data-group]")
    .forEach((a) => (a.hidden = i > 0 && Number(a.dataset.group) !== i));
}
titles.archive = "All projects|Wszystkie projekty|Alle Projekte|Усі проєкти";
titles.journal =
  "Research journal|Dziennik badawczy|Forschungsjournal|Журнал дослідження";
function localisedBook(k) {
  const source = document.createElement("template");
  source.innerHTML = books[k];
  const content = source.content;
  if (k === "journal")
    content
      .querySelectorAll("aside")
      .forEach((node) => node.setAttribute("role", "note"));
  const translate = (v) =>
    strings[v.trim().replace(/\s+/g, " ")]?.[lang - 1] || v.trim();
  if (lang) {
    const walk = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const n = walk.currentNode;
      if (n.data.trim())
        n.data = n.data.replace(n.data.trim(), () => translate(n.data));
    }
    for (const a of ["alt", "aria-label", "title"])
      content
        .querySelectorAll("[" + a + "]")
        .forEach((n) => n.setAttribute(a, translate(n.getAttribute(a))));
  }
  content
    .querySelectorAll("img")
    .forEach(
      (n) => (n.src = assets[n.getAttribute("src")] || n.getAttribute("src")),
    );
  content.querySelectorAll("[data-zoom]").forEach((n) => {
    const image = n.querySelector("img");
    n.href = image.src;
    // Keep originals for the viewer. Portable builds may use embedded images.
    if (hosted && /(^|\/)PresenceLab_slide_0[5-8]\.png$/.test(image.src)) {
      image.src = image.src.replace(/\.png$/, ".webp");
      image.decoding = "async";
    }
  });
  return source.innerHTML;
}
function bookView(k) {
  const from = history.state?.from || "portfolio";
  const prior = services.find((d) => d[0] === from);
  const name =
    prior?.[2] ||
    titles[from] ||
    projects.find((p) => p[0] === from)?.[1] ||
    titles.portfolio;
  const back = anchor("#" + from, icon("back") + t(name), "back", false);
  const parent =
    services.find((d) => d[1] === k) || (k === "csar" ? services[0] : null);
  const tail = prior
    ? anchor("#" + from, icon("back") + t(prior[2]), "back", false)
    : parent
      ? row("#" + parent[0], parent[2], parent[3])
      : "";
  return (
    '<section class="book"><div class="bookbar">' +
    back +
    (from === "portfolio" ? "" : anchor("#portfolio", titles.portfolio)) +
    '</div><div class="reading">' +
    (["csar", "vii", "basketball"].includes(k)
      ? '<div class="studyArt">' +
        art({ csar: 4, vii: 2, basketball: 3 }[k]) +
        "</div>"
      : "") +
    localisedBook(k) +
    "</div>" +
    tail +
    "</section>"
  );
}
// The hosted homepage can display without fetching long project articles.
const articleRoutes = new Set([
  "portfolio",
  "archive",
  "presence",
  "journal",
  "starsky",
  "csar",
  "vii",
  "basketball",
]);
let articleRequest;
function loadArticles() {
  if (typeof books !== "undefined") return Promise.resolve();
  if (!articleRequest)
    articleRequest = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "/library.js";
      script.onload = () => resolve();
      script.onerror = () => {
        articleRequest = null;
        script.remove();
        reject(new Error("Project content unavailable"));
      };
      document.head.append(script);
    });
  return articleRequest;
}
function warmArticles(e) {
  const link = e.target.closest?.("a[data-route]");
  if (
    link &&
    articleRoutes.has(link.dataset.route.split("/")[0]) &&
    !navigator.connection?.saveData
  )
    loadArticles().catch(() => {});
}
if (typeof books === "undefined") {
  for (const event of ["pointerover", "focusin", "pointerdown"])
    document.addEventListener(event, warmArticles, { passive: true });
}
// Only show progress on a slow article fetch. Ignore abandoned navigations.
let renderRevision = 0, progressTimer;
function clearProgress() {
  clearTimeout(progressTimer);
  document.getElementById("articleProgress")?.remove();
}
function render(same = false) {
  clearProgress();
  const revision = ++renderRevision;
  if (
    typeof books === "undefined" &&
    articleRoutes.has(pageKey().split("/")[0])
  ) {
    main.setAttribute("aria-busy", "true");
    progressTimer = setTimeout(() => {
      if (revision !== renderRevision) return;
      const status = document.createElement("div");
      status.id = "articleProgress";
      status.setAttribute("role", "status");
      status.textContent = t("Loading projects…|Ładowanie projektów…|Projekte werden geladen…|Завантаження проєктів…");
      document.body.append(status);
    }, 240);
    loadArticles().then(
      () => {
        if (revision === renderRevision) render(same);
      },
      () => {
        if (revision === renderRevision) {
          clearProgress();
          main.removeAttribute("aria-busy");
          const retry = document.createElement("button");
          retry.className = "btn retryLoad";
          retry.textContent = t(
            "Retry loading projects|Załaduj projekty ponownie|Projekte erneut laden|Завантажити проєкти знову",
          );
          retry.onclick = () => {
            retry.remove();
            render(same);
          };
          main.querySelector(".retryLoad")?.remove();
          main.prepend(retry);
          retry.focus();
        }
      },
    );
    return;
  }
  main.removeAttribute("aria-busy");
  unshine();
  const scroll = same ? scrollY : history.state?.scroll || 0;
  if (!same && window.scrollY && !scroll) scrollTo(0, 0);
  stop();
  stop = () => {};
  let [k, part] = pageKey().split("/");
  if (!k) k = "home";
  if (k === "simulations") k = "xr";
  if (k === "work") k = "portfolio";
  if (k === "contact" && !part && location.search) {
    const id = new URLSearchParams(location.search).get("service");
    const serviceId =
      id === "pc-build" ? "build" : id === "pc-service" ? "repair" : id;
    if (
      serviceId === "simulations" ||
      services.some((x) => x[0] === serviceId)
    ) {
      k = serviceId === "simulations" ? "xr" : serviceId;
      history.replaceState(history.state, "", pageUrl(k));
    }
  }
  const reading = typeof books !== "undefined" && Object.hasOwn(books, k);
  const d = services.find((x) => x[0] === k),
    p = projects.find((x) => x[0] === k);
  if (!reading && !d && !p && !Object.hasOwn(titles, k)) k = "home";
  root.lang = langs[lang];
  root.classList.toggle("still", paused);
  document.body.className = k;
  if (typeof day === "boolean") root.classList.toggle("day", day);
  current = k;
  chrome(d ? "services" : p || reading ? "portfolio" : k);
  if (widget != null) {
    window.turnstile.remove(widget);
    widget = null;
  }
  const useSnapshot =
    main.hasAttribute("data-snapshot") && k === "home" && !lang;
  main.removeAttribute("data-snapshot");
  if (useSnapshot && !main.querySelector(".specialties")) {
    main.querySelector(".copy p").remove();
    main.querySelector(".copy h1").outerHTML = specialties();
  }
  if (!useSnapshot)
    main.innerHTML = reading
      ? bookView(k)
      : d
        ? service(d)
        : p
          ? project(p)
          : { home, services: catalogue, about, contact, portfolio }[k]();
  document.title = (d ? t(d[2]) : p ? p[1] : t(titles[k])) + " | StarSky Works";
  upgradeStudy(k);
  if (p) projectGuide(k);
  main
    .querySelectorAll(".reading img:not([fetchpriority]),.collection img")
    .forEach((image) => {
      if (!image.closest(".opening59")) image.loading = "lazy";
      image.decoding = "async";
    });
  if (k === "home") scene();
  if (k === "portfolio")
    applyFilter(
      same
        ? filter
        : (history.state?.filter ??
            (part === "branding"
              ? 4
              : part === "hardware"
                ? 3
                : Number(stored("portfolioFilter", "0")))),
    );
  if (!same) {
    track("view", {
      page: k === "contact" && part === "jobs" ? "contact/jobs" : k,
    });
    if (d) track("service_viewed", { topic: k });
    if (p || k === "presence") track("project_opened", { project: k });
  }
  setupForm(k === "contact" && part === "jobs" ? "jobs" : k);
  if (k === "services") setupCatalogue(part);
  extras(k, d);
  compose(k);

  requestAnimationFrame(updateEdges);

  if (!same) main.focus({ preventScroll: true });
  scrollTo(0, scroll);
  if (part && !same && history.state?.scroll == null) {
    const target = document.getElementById("read-" + part);
    if (target) {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      const destination = ["branding", "hardware"].includes(part)
        ? el(".workIndex .pills")
        : target;
      destination.scrollIntoView(
        k === "services" && innerWidth >= 900
          ? { block: "nearest" }
          : { block: "start" },
      );
    }
  }
  if (history.state?.focus && !same)
    Array.from(main.querySelectorAll("a"))
      .find(
        (n) =>
          n.getAttribute("href") === history.state.focus ||
          n.dataset.route === history.state.focus.slice(1),
      )
      ?.focus({ preventScroll: true });
}
document.addEventListener("click", (e) => {
  const zoom = e.target.closest("[data-zoom]");
  if (zoom) {
    e.preventDefault();
    viewer(zoom);
    return;
  }
  const a = e.target.closest('a[href^="#"],a[data-route]');
  if (a?.classList.contains("skip")) return;
  if (
    !a ||
    e.defaultPrevented ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey
  )
    return;
  e.preventDefault();
  const k = a.dataset.route || a.hash.slice(1);
  if (k === pageKey() && !a.classList.contains("back")) {
    if (k.includes("/") && k !== "contact/jobs") {
      document.getElementById("read-" + k.split("/")[1])?.scrollIntoView();
      return;
    }
    scrollTo(0, 0);
    return;
  }
  if (
    a.classList.contains("back") &&
    history.state?.from === k &&
    history.length > 1
  ) {
    history.go(-(history.state?.depth || 1));
    return;
  }
  history.replaceState(
    { ...history.state, filter, focus: "#" + k, scroll: scrollY },
    "",
  );
  history.pushState(
    {
      from:
        k.split("/")[0] === current
          ? history.state?.from || "portfolio"
          : current,
      depth: k.split("/")[0] === current ? (history.state?.depth || 1) + 1 : 1,
      cinema: !!a.dataset.cinema,
    },
    "",
    pageUrl(k),
  );
  navigate();
});
onpopstate = () => {
  document.querySelector(".viewer")?.close();
  navigate();
};
if (location.protocol === "file:")
  root.style.setProperty("--lake", "url(" + assets["landscape.webp"] + ")");
let entrance,
  cloudPending = false;
function compose(k) {
  // Match a single surface between list and detail, in either direction.
  main.querySelectorAll(".tiles a.tile,.catalog .offer").forEach((a) => {
    a.style.viewTransitionName =
      "open-" + (a.dataset.route || a.hash.slice(1)).replace("/", "-");
  });
  const detail =
    el(".book .intro,.projectCover") ||
    (el(".brief") && el(".service>div:first-child"));
  if (detail) detail.style.viewTransitionName = "open-" + k;
  const still = el(
    ".spotlight .shot img,.presence .opening59 img,.hero .teaser img",
  );
  if (still) still.style.viewTransitionName = "film-still";

  entrance?.disconnect();
  alignTabs();
  revealPanels();
  meta(k);
  wireLinks();
  watchArt();
  if (!paused && !el(".skyVeil") && !cloudPending) {
    cloudPending = true;
    const show = () => {
      cloudPending = false;
      skyVeil();
    };
    if (window.requestIdleCallback)
      requestIdleCallback(show, { timeout: 1800 });
    else setTimeout(show, 450);
  }
}
function alignTabs() {
  const nav = el("header nav"),
    active = nav.querySelector(".active");
  const previous = nav.querySelector("i");
  if (active) {
    const indicator = previous || document.createElement("i");
    if (!previous) nav.append(indicator);
    const align = (a) => {
      indicator.style.width = a.offsetWidth + "px";
      indicator.style.transform = "translateX(" + a.offsetLeft + "px)";
    };
    align(active);
    nav.onpointerleave = () => align(active);
    nav
      .querySelectorAll("a")
      .forEach((a) => (a.onpointerenter = () => align(a)));
    const fit = () => {
      if (active.matches(".active") && active.isConnected) align(active);
    };
    window.onresize = fit;
    document.fonts.ready.then(fit);
  } else {
    previous?.remove();
    nav.onpointerleave = null;
    nav.querySelectorAll("a").forEach((a) => (a.onpointerenter = null));
    window.onresize = null;
  }
}
function revealPanels() {
  if (paused || compactView()) return;
  entrance = new IntersectionObserver(
    (items) =>
      items.forEach((item) => {
        if (item.isIntersecting) {
          item.target.classList.remove("waiting");
          entrance.unobserve(item.target);
        }
      }),
    { rootMargin: "0px 0px 90px" },
  );
  for (const node of main.querySelectorAll(
    ".category,.areaLink,.tiles .tile,.spotlight,.brief",
  )) {
    if (
      !history.state?.scroll &&
      node.getBoundingClientRect().top > innerHeight + 30
    ) {
      node.classList.add("waiting");
      entrance.observe(node);
    }
  }
}
function compactView() {
  return innerWidth <= 900 || matchMedia("(pointer:coarse)").matches;
}
let pendingTransition;
function navigate() {
  if (compactView()) {
    render();
    if (!paused && current !== "home" && !history.state?.scroll) {
      const first = main.firstElementChild;
      if (first)
        first.animate(
          [
            { opacity: 0.78, transform: "translateY(4px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 165, easing: "ease-out" },
        );
    }
    return;
  }
  if (paused || !document.startViewTransition || document.hidden)
    return render();
  pendingTransition?.skipTransition();
  const transition = document.startViewTransition(() => render());
  pendingTransition = transition;
  transition.ready.catch(() => {});
  transition.finished.finally(() => {
    if (pendingTransition === transition) pendingTransition = null;
  });
}
// Track native touch scrolling without cancelling browser gestures.
let sheen = null,
  paintFrame = 0,
  finger = null;
function unshine() {
  if (!sheen) return;
  sheen.classList.remove("shining");
  sheen.style.removeProperty("--sweep");
  sheen = null;
}
function reflect(x, y) {
  if (paused) return;
  const hit = document
    .elementFromPoint(x, y)
    ?.closest(".areaLink,.tiles a.tile,.category,.plan,.about .tile");
  if (hit !== sheen) unshine();
  if (!hit) return;
  sheen = hit;
  const rect = hit.getBoundingClientRect();
  const u = Math.max(0, Math.min(1, (x - rect.left) / rect.width));
  const v = Math.max(0, Math.min(1, (y - rect.top) / rect.height));
  // A broad tilted reflection travels only part of the panel width.
  const phase = Math.sin((u - 0.5) * 2.3) * 0.74 + (v - 0.5) * 0.24;
  hit.style.setProperty("--sweep", (phase * 29).toFixed(2) + "%");
  hit.classList.add("shining");
}
function scheduleShine(x, y) {
  cancelAnimationFrame(paintFrame);
  paintFrame = requestAnimationFrame(() => reflect(x, y));
}
document.addEventListener(
  "pointermove",
  (e) => {
    if (e.pointerType !== "touch") scheduleShine(e.clientX, e.clientY);
  },
  { passive: true },
);
function touchLight(e) {
  finger = e.touches.length === 1 ? e.touches[0] : null;
  if (finger) scheduleShine(finger.clientX, finger.clientY);
  else {
    cancelAnimationFrame(paintFrame);
    unshine();
  }
}
for (const type of ["touchstart", "touchmove", "touchend", "touchcancel"])
  document.addEventListener(type, touchLight, { passive: true });
function updateEdges() {
  root.classList.toggle("scrolled", scrollY > 3);
  root.classList.toggle(
    "moreBelow",
    scrollY + innerHeight < document.documentElement.scrollHeight - 4,
  );
  if (finger) scheduleShine(finger.clientX, finger.clientY);
  else unshine();
}
const headerSize = new ResizeObserver(() => {
  root.style.setProperty("--bar", el("header").offsetHeight + "px");
});
headerSize.observe(el("header"));
window.addEventListener("scroll", updateEdges, { passive: true });
window.addEventListener("resize", updateEdges);
window.addEventListener("blur", unshine);
document.addEventListener("pointerout", (e) => {
  if (!e.relatedTarget) unshine();
});
render();
// Parametric line studies distinguish categories without inventing project imagery.
function art(n) {
  let shapes = "";
  const add = (node, i) =>
    (shapes += node.replace(
      "/>",
      (i === 0
        ? ' class="accent"'
        : ' opacity="' + (0.25 + 0.55 * Math.abs(Math.sin(i * 0.22))) + '"') +
        "/>",
    ));
  for (let i = 32; i >= 0; i--) {
    const a = i / 32;
    if (n === 0)
      add(
        '<ellipse cx="200" cy="60" rx="106" ry="43" transform="rotate(' +
          (-23 + i * 1.6) +
          ' 200 60)"/>',
        i,
      );
    if (n === 1)
      add(
        '<path d="M-20 ' +
          (100 - a * 65) +
          "C95 " +
          (100 - a * 180) +
          " 160 " +
          (10 + a * 200) +
          " 245 " +
          (50 + a * 20) +
          "S360 " +
          (20 + a * 140) +
          " 420 " +
          (22 + a * 34) +
          '"/>',
        i,
      );
    if (n === 2)
      add(
        '<path transform="translate(' +
          (-45 + a * 90) +
          " " +
          (a * 8 - 4) +
          ')" d="M200 6l77 36v39l-77 36-77-36V42Z M123 42l77 36 77-36M200 78v39"/>',
        i,
      );
    if (n === 3)
      add(
        '<circle cx="' +
          (155 + i * 3) +
          '" cy="60" r="' +
          (17 + Math.sin(a * 3.14) * 34) +
          '"/>',
        i,
      );
    if (n === 4)
      add(
        '<rect width="146" height="76" rx="14" x="' +
          (80 + i * 3) +
          '" y="22" transform="rotate(' +
          (i - 16) +
          ' 200 60)"/>',
        i,
      );
    if (n === 5)
      add(
        '<path d="M-10 ' +
          (60 + i * 2) +
          "Q110 " +
          (60 + i * 2) +
          " 177 " +
          (4 + i * 3.5) +
          "T420 " +
          (80 - i * 3) +
          '"/>',
        i,
      );
  }
  return (
    '<svg class="art" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 120" aria-hidden="true">' +
    shapes +
    "</svg>"
  );
}
