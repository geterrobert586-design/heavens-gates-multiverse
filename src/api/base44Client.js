const STORAGE_PREFIX = "heavens_gates_multiverse";

const localUser = {
  id: "local-admin-robert",
  full_name: "Robert Leon Geter II",
  email: "local-admin@heavensgates.app",
  role: "admin",
};

const trilogyBooks = [
  {
    id: "hg-book-001",
    title: "The Known Beginning",
    subtitle: "Book One of the Heavens Gates Chronicles",
    book_number: 1,
    synopsis:
      "The opening gate of the Heavens Gates Chronicles. The foundation of the saga, the characters, the world, and the first movement of the empire.",
    themes: ["origin", "street wisdom", "awakening", "legacy"],
    is_published: true,
    ebook_price: 9.99,
    ebook_format: "PDF",
    ebook_file_url: "/documents/heavens-gates-book-one-the-known-beginning.pdf",
    cover_image_url: "/images/heavens-gates-book-one-cover.png",
    created_date: new Date().toISOString(),
    updated_date: new Date().toISOString(),
  },
  {
    id: "hg-book-002",
    title: "The Heavens Rising",
    subtitle: "Book Two of the Heavens Gates Chronicles",
    book_number: 2,
    synopsis:
      "The second movement of the Heavens Gates Chronicles. The story rises, the empire expands, and the deeper forces behind the world begin to reveal themselves.",
    themes: ["rising", "empire", "conflict", "revelation"],
    is_published: true,
    ebook_price: 9.99,
    ebook_format: "PDF",
    ebook_file_url: "/documents/heavens-gates-book-two-the-heavens-rising.pdf",
    cover_image_url: "/images/heavens-gates-book-two-cover.png",
    created_date: new Date().toISOString(),
    updated_date: new Date().toISOString(),
  },
  {
    id: "hg-book-003",
    title: "Blood Frequency",
    subtitle: "Book Three of the Heavens Gates Chronicles",
    book_number: 3,
    synopsis:
      "The third movement of the Heavens Gates Chronicles. Bloodline, frequency, inheritance, and power collide as the saga moves deeper into its hidden architecture.",
    themes: ["bloodline", "frequency", "power", "inheritance"],
    is_published: true,
    ebook_price: 9.99,
    ebook_format: "PDF",
    ebook_file_url: "/documents/heavens-gates-book-three-blood-frequency.pdf",
    cover_image_url: "/images/heavens-gates-book-three-cover.png",
    created_date: new Date().toISOString(),
    updated_date: new Date().toISOString(),
  },
];

const trilogyCharacters = [
  {
    id: "char-barry-parker",
    name: "Barry Parker",
    alias: "The Architect",
    role: "protagonist",
    faction: "Parker Family / Heavens Gates Music Group",
    status: "active",
    image_url: "/images/ClayMation_HG_Characters/barry-parker-clay.png",
    bio: "Founder, strategist, protector, and system builder at the center of the Heavens Gates movement.",
    backstory:
      "Barry Parker is born in Columbia, shaped by family memory, northern roads, prison consequence, Detroit discipline, and a lifelong study of power. He does not build Heavens Gates as a vanity label. He builds it as infrastructure, ownership law, cultural protection, and a living system.",
    quote: "Own everything. License nothing you have not built.",
    skills: ["Strategy", "Ownership", "Protection", "Music Business", "Empire Building", "Systems War"],
    relationships: [
      { character_name: "Makaila Hill Parker", relation: "Partner / Strategic spine", nature: "ally" },
      { character_name: "Jamila Parker", relation: "Father / Daughter", nature: "legacy" },
      { character_name: "Lil Gangsta", relation: "Mentor / Artist", nature: "ally" },
      { character_name: "Sarah Rae", relation: "Executive / Artist", nature: "ally" },
      { character_name: "Asad Jones", relation: "Founder / Chief engineer", nature: "ally" },
      { character_name: "Slim Mac", relation: "Rival / Exploiter", nature: "antagonist" },
      { character_name: "Daniel Lemsky", relation: "Machine opposition", nature: "antagonist" },
    ],
  },
  {
    id: "char-makaila-hill-parker",
    name: "Makaila Hill Parker",
    alias: "Malaika / The Hidden Accountant-General",
    role: "ally",
    faction: "Parker Family / Heavens Gates Command Structure",
    status: "active",
    image_url: "/images/ClayMation_HG_Characters/makaila-hill-parker-clay.png",
    bio: "Barry Parker's partner, paper strategist, financial reader, and quiet power behind major moves.",
    backstory:
      "Makaila comes out of Eastover with country softness in her speech and iron underneath. She understands money trails, addresses, company structure, leverage, numbers, and silent observation. She sharpens Barry's operation with execution and repeatedly sees danger early enough to turn warning into structure.",
    quote: "If the whole body gets stronger, the umbrella gets stronger.",
    skills: ["Financial Strategy", "Paperwork", "Company Structure", "Security Vision", "Spiritual Discernment"],
    relationships: [
      { character_name: "Barry Parker", relation: "Partner / Strategic equal", nature: "ally" },
      { character_name: "Jamila Parker", relation: "Mother / Daughter", nature: "legacy" },
      { character_name: "Slim Mac", relation: "Target of investigation", nature: "antagonist" },
      { character_name: "Heavens Gates Security", relation: "Builder of the bigger army", nature: "ally" },
    ],
  },
  {
    id: "char-lil-gangsta",
    name: "Lil Gangsta",
    alias: "Leon Moyd / Street Fire",
    role: "ally",
    faction: "Heavens Gates Music Group",
    status: "active",
    image_url: "/images/ClayMation_HG_Characters/lil-gangsta-clay.png",
    bio: "Artist, raw street force, and public symbol of danger redirected into structure.",
    backstory:
      "Lil Gangsta enters the Heavens Gates world as a young man with too much fire and not enough forge. Barry recognizes both the danger and the gift in him. Under structure, Gangsta becomes more than a feared street name. He becomes proof that raw force can be redirected into music, discipline, and legacy.",
    quote: "They hearing what it could look like if we actually build.",
    skills: ["Rap", "Street Influence", "Performance", "Pressure", "Survival", "Symbolic Leadership"],
    relationships: [
      { character_name: "Barry Parker", relation: "Mentor / Protector", nature: "ally" },
      { character_name: "Asad Jones", relation: "Engineer / Technical support", nature: "ally" },
      { character_name: "Sarah Rae", relation: "Creative bond / Romantic current", nature: "ally" },
      { character_name: "Slim Mac", relation: "Former claim / Rival pressure", nature: "antagonist" },
    ],
  },
  {
    id: "char-sarah-rae",
    name: "Sarah Rae",
    alias: "The Soul",
    role: "ally",
    faction: "Heavens Gates Music Group",
    status: "active",
    image_url: "/images/ClayMation_HG_Characters/sarah-rae-clay.png",
    bio: "Vocalist and old-soul presence whose voice gives Heavens Gates emotional memory and spiritual gravity.",
    backstory:
      "Sarah Rae is overlooked by Slim Mac because her voice does not fit the cheap market pattern he knows how to sell. Barry hears the deeper thing in her immediately. She becomes proof that ancestral voice still has a place in the future and that the Heavens Gates sound is not just pressure, but memory, pain, beauty, and healing.",
    quote: "Some wounds only become clear when they become music.",
    skills: ["Vocals", "Soul Music", "Performance", "Emotional Frequency", "Spiritual Presence"],
    relationships: [
      { character_name: "Barry Parker", relation: "Executive / Artist", nature: "ally" },
      { character_name: "Lil Gangsta", relation: "Creative bond / Romantic current", nature: "ally" },
      { character_name: "Asad Jones", relation: "Sound engineer", nature: "ally" },
      { character_name: "Freek Setter", relation: "Frequency collaborator", nature: "ally" },
    ],
  },
  {
    id: "char-asad-jones",
    name: "Asad Jones",
    alias: "Asad Mansa / The Hidden Center",
    role: "ally",
    faction: "Inner Circle / Heavens Gates Engineering",
    status: "active",
    image_url: "/images/ClayMation_HG_Characters/asad-jones-clay.png",
    bio: "Chief engineer, technical builder, and hidden center of the Heavens Gates day-to-day system.",
    backstory:
      "Asad is discovered by Barry after fixing a failed soundboard when the paid man could not do it. He becomes chief audio and music engineer while still young, then grows into the nervous system of the operation. He holds rooms together, trains engineers, protects the rawness in the sound, and keeps the engine honest.",
    quote: "Being seen in the room makes people feel you there. Holding the room makes the room work whether they thinking about you or not.",
    skills: ["Audio Engineering", "Studio Systems", "Training", "Technical Order", "Sound Discipline", "Operations"],
    relationships: [
      { character_name: "Barry Parker", relation: "Founder / Trusted builder", nature: "ally" },
      { character_name: "Lil Gangsta", relation: "Engineer / Creative pairing", nature: "ally" },
      { character_name: "Sarah Rae", relation: "Sound engineer", nature: "ally" },
      { character_name: "Jamila Parker", relation: "Study subject / Future crossing", nature: "legacy" },
    ],
  },
  {
    id: "char-jamila-parker",
    name: "Jamila Parker",
    alias: "Legacy Builder",
    role: "legacy",
    faction: "Next Generation / Parker Family",
    status: "active",
    image_url: "/images/ClayMation_HG_Characters/jamila-parker-clay.png",
    bio: "Barry Parker's daughter and next-generation legacy line of the Parker family.",
    backstory:
      "By Book Three, Jamila is around eighteen or nineteen, studious, athletic, soft-looking but serious underneath. She studies systems, financial administration, and the way companies hold after applause leaves. Her attention to Asad begins through a career project, but it signals something deeper in the bloodline and the future structure of Heavens Gates.",
    quote: "Legacy is not what they leave you. It is what you are trained to carry.",
    skills: ["Administration", "Financial Systems", "Learning", "Legacy", "Future Leadership"],
    relationships: [
      { character_name: "Barry Parker", relation: "Father / Daughter", nature: "legacy" },
      { character_name: "Makaila Hill Parker", relation: "Mother / Daughter", nature: "legacy" },
      { character_name: "Asad Jones", relation: "Admiration / Future crossing", nature: "ally" },
    ],
  },
  {
    id: "char-freek-setter",
    name: "Freek Setter",
    alias: "The Frequency Setter",
    role: "ally",
    faction: "Heavens Gates Production / Inner Current",
    status: "active",
    image_url: "/images/ClayMation_HG_Characters/freek-setter-clay.png",
    bio: "Producer whose sound expands the Heavens Gates atmosphere into a wider southern spell.",
    backstory:
      "Freek Setter comes from Gadsden with a sound that bends the room before people fully know his name. His production carries low bass, hypnotic space, haunting piano, country-rooted atmosphere, and a deeper southern pulse. He becomes part of the inner current defining what Heavens Gates feels like when it enters a speaker.",
    quote: "A room is where people go. A space is what happens to them when they get there.",
    skills: ["Production", "Beatmaking", "Atmosphere", "Sound Design", "Southern Frequency"],
    relationships: [
      { character_name: "Barry Parker", relation: "Producer / Atmosphere builder", nature: "ally" },
      { character_name: "Lil Gangsta", relation: "Creative collaborator", nature: "ally" },
      { character_name: "Sarah Rae", relation: "Creative collaborator", nature: "ally" },
      { character_name: "Asad Jones", relation: "Studio collaborator", nature: "ally" },
    ],
  },
  {
  id: "char-slim-mac",
  name: "Slim Mac",
  alias: "The Crooked Door",
  role: "antagonist",
  faction: "Local Record Company / Lemsky Universal Weapon",
  status: "active",
  image_url: "/images/ClayMation_HG_Characters/slim-mac-clay.png",
  bio: "Crooked local label head who exploits artists, loses ground to Heavens Gates, and later returns as a purchased enemy.",
  backstory:
    "Slim Mac owns money, a studio, local influence, and a crooked door artists are pressured to pass through. He loves shine more than sound and makes exploitation look like opportunity. After losing artists and power to Barry's structure, he collapses, is taken down, and later returns through a larger machine that funds him as a weapon.",
  quote: "Access ain't ownership.",
  skills: [
    "Manipulation",
    "Local Influence",
    "Exploitation",
    "Street Pressure",
    "Narrative Theater",
  ],
  relationships: [
    {
      character_name: "Barry Parker",
      relation: "Rival / Structural opposite",
      nature: "antagonist",
    },
    {
      character_name: "Lil Gangsta",
      relation: "Former claim / Target",
      nature: "antagonist",
    },
    {
      character_name: "Sarah Rae",
      relation: "Former exploited artist",
      nature: "antagonist",
    },
    {
      character_name: "Hector Guzman",
      relation: "Distributor / Plug",
      nature: "antagonist",
    },
    {
      character_name: "Daniel Lemsky",
      relation: "Purchased by larger machine",
      nature: "antagonist",
    },
    {
      character_name: "Agent Rick Jefferson",
      relation: "Compromised law-side connection",
      nature: "antagonist",
    },
  ],
},
{
  id: "char-rick-jefferson",
  name: "Agent Rick Jefferson",
  alias: "The Compromised Badge",
  role: "antagonist",
  faction: "State / Narcotics Pressure",
  status: "active",
  image_url: "/images/ClayMation_HG_Characters/rick-jefferson-clay.png",
  bio: "Compromised law figure whose badge sits too close to Slim Mac and the street-business machinery around him.",
  backstory:
    "Agent Rick Jefferson represents the law-pressure lane of the Heavens Gates conflict. He is not street loud. He is official, controlled, and dangerous because paperwork, surveillance, charges, and selective attention can become weapons. Makaila begins noticing the pattern around Slim Mac and Rick Jefferson, turning suspicion into a folder and eventually into structure.",
  quote: "Some men do not need to break the law when they can bend the room around it.",
  skills: [
    "Investigation",
    "Surveillance",
    "Case Pressure",
    "Narcotics Enforcement",
    "Paperwork Leverage",
    "Quiet Corruption",
  ],
  relationships: [
    {
      character_name: "Slim Mac",
      relation: "Compromised connection",
      nature: "antagonist",
    },
    {
      character_name: "Makaila Hill Parker",
      relation: "Observed by / Investigated through pattern",
      nature: "antagonist",
    },
    {
      character_name: "Barry Parker",
      relation: "State-side pressure point",
      nature: "antagonist",
    },
    {
      character_name: "Lil Gangsta",
      relation: "Arrest-pressure atmosphere",
      nature: "antagonist",
    },
  ],
},
  {
    id: "char-daniel-lemsky",
    name: "Daniel Lemsky",
    alias: "The Machine Hand",
    role: "antagonist",
    faction: "Lemsky Universal",
    status: "active",
    image_url: "/images/ClayMation_HG_Characters/daniel-lemsky-clay.png",
    bio: "Major industry power who wants to capture the flow, narrative, and future direction of Heavens Gates.",
    backstory:
      "Daniel Lemsky studies Heavens Gates because it is independent, consistent, and building without permission. When Barry refuses his capture offer, Daniel pivots. He places Slim Mac back in motion, funds noise, surrounds the system, and turns the conflict into a larger war over culture, distribution, narrative, and control.",
    quote: "If he would not come under the structure, then the structure will come around him.",
    skills: ["Industry Control", "Narrative Capture", "Funding", "Strategic Absorption", "Boardroom Warfare"],
    relationships: [
      { character_name: "Barry Parker", relation: "Primary target", nature: "antagonist" },
      { character_name: "Benjamin Lemsky", relation: "Father / Son", nature: "neutral" },
      { character_name: "Slim Mac", relation: "Purchased enemy", nature: "antagonist" },
      { character_name: "Hector Guzman", relation: "Regional channel", nature: "antagonist" },
    ],
  },
  {
    id: "char-benjamin-lemsky",
    name: "Benjamin Lemsky",
    alias: "The Roadkeeper",
    role: "neutral",
    faction: "Dignified Distribution",
    status: "active",
    image_url: "/images/ClayMation_HG_Characters/benjamin-lemsky-clay.png",
    bio: "Distribution executive who respects Heavens Gates as architecture, not noise, while still controlling the road.",
    backstory:
      "Benjamin Lemsky builds Dignified Distribution around roads, shelves, channels, backend discipline, and retail rhythm. He is fairer than Daniel, but not innocent. His deal lets Heavens Gates keep masters and royalties, while he keeps sole distribution. He becomes a serious partner and a reminder that even a fair road owned by another man is still a vulnerability.",
    quote: "Most people got records. You got architecture.",
    skills: ["Distribution", "Retail Channels", "Backend Systems", "Regional Data", "Business Fairness"],
    relationships: [
      { character_name: "Barry Parker", relation: "Distribution partner", nature: "neutral" },
      { character_name: "Daniel Lemsky", relation: "Father / Son", nature: "antagonist" },
      { character_name: "Heavens Gates Music Group", relation: "Sole distribution channel", nature: "neutral" },
    ],
  },
  {
    id: "char-alfred-wilson",
    name: "Alfred Wilson",
    alias: "The Cage Builder",
    role: "antagonist",
    faction: "Political / Prison Economy Power",
    status: "active",
    image_url: "/images/ClayMation_HG_Characters/alfred-wilson-clay.png",
    bio: "Higher-tier power figure tied to violence, policy leverage, future prison development, and profit from social collapse.",
    backstory:
      "Alfred Wilson sits in expensive rooms where public concern and private profit meet. He understands violence as future dependency, policy leverage, prison opportunity, and system feeding. He represents a deeper tier of command beyond ordinary racial or local maps of power.",
    quote: "Publicly, we mourn. Privately, we do nothing that would stop the pattern.",
    skills: ["Policy Manipulation", "Prison Economy", "Power Mapping", "Public Concern Theater", "Long-Range Control"],
    relationships: [
      { character_name: "Barry Parker", relation: "Distant structural threat", nature: "antagonist" },
      { character_name: "Daniel Lemsky", relation: "Adjacent machine power", nature: "antagonist" },
      { character_name: "The Prison System", relation: "Profit architecture", nature: "antagonist" },
    ],
  },
  {
    id: "char-joann-parker",
    name: "JoAnn Parker",
    alias: "The Bloodline Keeper",
    role: "legacy",
    faction: "Parker Family / Blood Memory",
    status: "active",
    image_url: "/images/ClayMation_HG_Characters/joann-parker-clay.png",
    bio: "Barry Parker's mother and the one who brings the bloodline truth forward in Book Three.",
    backstory:
      "JoAnn Parker visits Barry in prison and gives him the old cloth-wrapped book connected to his father, Solomon Gray. She tells Barry he is not ordinary and names the burden, debt, blood memory, and ancestral accounting that deepens his story beyond music and business.",
    quote: "What is in it is what is already in you.",
    skills: ["Bloodline Memory", "Family Warning", "Ancestral Timing", "Spiritual Accounting"],
    relationships: [
      { character_name: "Barry Parker", relation: "Mother / Son", nature: "legacy" },
      { character_name: "Solomon Gray", relation: "Keeper of his hidden truth", nature: "legacy" },
      { character_name: "Jimmy", relation: "Ancestral connection", nature: "legacy" },
    ],
  },
  {
    id: "char-solomon-gray",
    name: "Solomon Gray",
    alias: "The Hidden Father",
    role: "legacy",
    faction: "Parker Bloodline / Blood Memory",
    status: "unknown",
    image_url: "/images/ClayMation_HG_Characters/solomon-gray-clay.png",
    bio: "Barry Parker's father, connected to blood memory, disappearance, and the hidden truth of the bloodline.",
    backstory:
      "Solomon Gray is not dead in the way Barry was told. His mystery sits under the bloodline story, and his shadow presses closer through dreams, memory, and the old book JoAnn gives Barry. He represents the hidden father-line and the unfinished truth behind Barry's awakening.",
    quote: "Some fathers disappear from sight before they disappear from blood.",
    skills: ["Blood Memory", "Hidden Knowledge", "Ancestral Signal", "Mystery"],
    relationships: [
      { character_name: "Barry Parker", relation: "Father / Son", nature: "legacy" },
      { character_name: "JoAnn Parker", relation: "Shared bloodline secret", nature: "legacy" },
      { character_name: "Jimmy", relation: "Ancestral field", nature: "legacy" },
    ],
  },
  {
    id: "char-jimmy",
    name: "Jimmy",
    alias: "The Dream Witness",
    role: "legacy",
    faction: "Ancestral Root / Blood Memory",
    status: "legacy",
    image_url: "/images/ClayMation_HG_Characters/jimmy-clay.png",
    bio: "Ancestral figure who appears in Barry's dreams as blood memory begins moving through him.",
    backstory:
      "Jimmy does not appear as a soft blessing. He appears as pressure with a pulse. In Barry's dreams he speaks from a place older than stress, teaching that memory does not only belong to the head, but to blood, burden, and what moves before language can explain it.",
    quote: "You still think memory belong to the head.",
    skills: ["Dream Warning", "Blood Memory", "Ancestral Presence", "Spiritual Pressure"],
    relationships: [
      { character_name: "Barry Parker", relation: "Ancestral messenger", nature: "legacy" },
      { character_name: "Solomon Gray", relation: "Bloodline field", nature: "legacy" },
      { character_name: "JoAnn Parker", relation: "Ancestral root", nature: "legacy" },
    ],
  },
];

function storageKey(entityName) {
  return `${STORAGE_PREFIX}:${entityName}`;
}

function seedBooksIfMissing() {
  const key = storageKey("Book");
  const current = localStorage.getItem(key);

  if (!current || current === "[]" || current === "null") {
    localStorage.setItem(key, JSON.stringify(trilogyBooks));
  }
}

function seedCharactersIfMissing() {
  const key = storageKey("Character");
  const migrationKey = storageKey("Character:canonical-map-v1");
  const current = localStorage.getItem(key);

  let records;

  try {
    records = JSON.parse(current || "[]") ?? [];
  } catch {
    return;
  }

  if (!Array.isArray(records)) return;

  if (records.length === 0) {
    localStorage.setItem(key, JSON.stringify(trilogyCharacters));
    localStorage.setItem(migrationKey, "1");
    return;
  }

  if (localStorage.getItem(migrationKey) === "1") return;

  const normalizeName = (name) =>
    typeof name === "string"
      ? name.trim().replace(/\s+/g, " ").toLowerCase()
      : "";

  const canonicalIds = new Set(
    trilogyCharacters.map((character) => character.id)
  );

  const merged = [...records];

  for (const canonical of trilogyCharacters) {
    if (merged.some((record) =>
      record?.id === canonical.id ||
      record?.canonical_id === canonical.id
    )) continue;

    const names = new Set([normalizeName(canonical.name)]);

    if (canonical.id === "char-rick-jefferson") {
      names.add("rick jefferson");
    }

    const index = merged.findIndex((record) =>
      typeof record?.id === "string" &&
      !canonicalIds.has(record.id) &&
      !record.canonical_id &&
      names.has(normalizeName(record.name))
    );

    if (index === -1) {
      merged.push(canonical);
    } else {
      merged[index] = {
        ...canonical,
        ...merged[index],
        canonical_id: canonical.id
      };
    }
  }

  localStorage.setItem(key, JSON.stringify(merged));
  localStorage.setItem(migrationKey, "1");
}

function readRecords(entityName) {
  if (entityName === "Book") {
    seedBooksIfMissing();
  }

  if (entityName === "Character") {
    seedCharactersIfMissing();
  }

  try {
    return JSON.parse(localStorage.getItem(storageKey(entityName)) || "[]");
  } catch {
    return [];
  }
}

function writeRecords(entityName, records) {
  localStorage.setItem(storageKey(entityName), JSON.stringify(records));
  return records;
}

function sortRecords(records, sortBy) {
  if (!sortBy) return records;

  const descending = sortBy.startsWith("-");
  const field = descending ? sortBy.slice(1) : sortBy;

  return [...records].sort((a, b) => {
    const av = a[field] ?? "";
    const bv = b[field] ?? "";

    if (av < bv) return descending ? 1 : -1;
    if (av > bv) return descending ? -1 : 1;
    return 0;
  });
}

function createEntity(entityName) {
  return {
    async list(sortBy) {
      const records = readRecords(entityName);
      return sortRecords(records, sortBy);
    },

    async filter(filters = {}, sortBy) {
      const records = readRecords(entityName).filter((record) => {
        return Object.entries(filters).every(([key, value]) => record[key] === value);
      });

      return sortRecords(records, sortBy);
    },

    async get(id) {
      return readRecords(entityName).find((record) => record.id === id) || null;
    },

    async create(data) {
      const records = readRecords(entityName);
      const newRecord = {
        id: data.id || `${entityName.toLowerCase()}-${Date.now()}`,
        ...data,
        created_date: data.created_date || new Date().toISOString(),
        updated_date: new Date().toISOString(),
      };

      writeRecords(entityName, [...records, newRecord]);
      return newRecord;
    },

    async update(id, data) {
      const records = readRecords(entityName);
      const updated = records.map((record) =>
        record.id === id
          ? { ...record, ...data, updated_date: new Date().toISOString() }
          : record
      );

      writeRecords(entityName, updated);
      return updated.find((record) => record.id === id) || null;
    },

    async delete(id) {
      const records = readRecords(entityName).filter((record) => record.id !== id);
      writeRecords(entityName, records);
      return { success: true };
    },
  };
}

const entityNames = [
  "Book",
  "BookPurchase",
  "CatalogItem",
  "AudienceTier",
  "Chapter",
  "Character",
  "FanTheory",
  "HD369Doctrine",
  "LoreEntry",
  "Location",
  "Beat",
  "BeatLicense",
  "AcademyCourse",
  "AcademyLesson",
  "AcademyWorksheet",
  "AcademyProgress",
  "PromoVideo",
  "ReaderNote",
  "Track",
  "TimelineEvent",
];

const entities = Object.fromEntries(entityNames.map((name) => [name, createEntity(name)]));

export const base44 = {
  auth: {
    async me() {
      return localUser;
    },

    async logout() {
      return { success: true };
    },

    redirectToLogin() {
      console.log("[localAuth] Login redirect blocked. Local standalone mode active.");
    },
  },

  entities,

  integrations: {
    Core: {
      async UploadFile({ file }) {
        return {
          file_url: URL.createObjectURL(file),
        };
      },
    },
  },

  functions: {
    async invoke(functionName, payload = {}) {
      console.log(`[localFunction] ${functionName}`, payload);

      return {
        data: {
          success: true,
          url: "#",
          checkout_url: "#",
          message: "Local standalone placeholder response.",
        },
      };
    },
  },

  agents: {
    async run(agentName, payload = {}) {
      console.log(`[localAgent] ${agentName}`, payload);

      return {
        data: {
          success: true,
          message: "Local agent placeholder response.",
        },
      };
    },
  },
};

seedBooksIfMissing();
seedCharactersIfMissing();

export default base44;