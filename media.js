// Optional owned images. Each record requires a relative src and an alt text.
// The build embeds local images into the portable version as well.
const gallery = {
  design: [],
  web: [],
  xr: [],
  print: [],
  build: [],
  games: [],
  repair: [],
  tesla: [],
  vii: [],
  basketball: [],
  csar: [],
  starsky: [],
};

// Each brand is a caption, never a substitute for the actual artwork.
// Add images to gallery[id] using the same src and alt format as projects.
const logoWork = "Logo design|Projekt logo|Logodesign|Дизайн логотипу";
const identities = [
  [
    "bestof",
    "BestOfElektro",
    "Brand identity package|Pakiet identyfikacji wizualnej|Markenauftritt|Комплект фірмового стилю",
  ],
  ["dan", "DanAmericanCar", logoWork],
  ["freaky", "FreakyBarber", logoWork],
  ["sfera", "SferaHost", logoWork],
  [
    "oskar",
    "Oskar Lipieński",
    "Banner and website consultation|Baner i konsultacje dotyczące strony|Banner und Webberatung|Банер і консультація щодо сайту",
  ],
];
const studies = [
  [
    "empathy",
    "Empathy",
    "I built a dialogue and text system that I later reused in CSAR Training Machine.|Stworzyłem system dialogów i tekstu, który później wykorzystałem w CSAR Training Machine.|Mein Dialog- und Textsystem kam später auch in CSAR Training Machine zum Einsatz.|Я створив систему діалогів і тексту, яку згодом використав у CSAR Training Machine.",
  ],
  [
    "aqua",
    "Swansea Aqua Centre",
    "Project notes coming soon|Opis projektu wkrótce|Projektbeschreibung folgt|Опис проєкту незабаром",
  ],
  [
    "plastic",
    "Plastic Pollution",
    "Unfinished group prototype|Niedokończony prototyp zespołowy|Unfertiger Gruppenprototyp|Незавершений груповий прототип",
  ],
];
for (const id of [...identities, ...studies]
  .map((x) => x[0])
  .concat([
    "ignacy",
    "festo",
    "my-world",
    "minigolf",
    "forest-fire",
    "railway-station",
  ]))
  gallery[id] ??= [];
