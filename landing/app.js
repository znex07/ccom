const STORAGE_KEY = "kurokiiro_studio_session_v1";

/* ============================================================================
   1. MingCute-Inspired Rounded Geometric Icon Registry
   ============================================================================ */
const MINGCUTE_PATHS = {
  sparkles: `<path d="M12 2.5l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9L12 2.5z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M19 16.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" fill="currentColor"/>`,
  book: `<path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v15H7a2.5 2.5 0 0 0-2.5 2.5V5.5z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M4.5 18.5A2.5 2.5 0 0 1 7 16h12.5v4.5H7a2.5 2.5 0 0 1-2.5-2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>`,
  tv: `<rect x="3" y="6" width="18" height="13" rx="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8.5 3l3.5 3 3.5-3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  user: `<circle cx="12" cy="8.5" r="3.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M5 19.5c0-3 3.1-5 7-5s7 2 7 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>`,
  lock: `<rect x="5" y="10.5" width="14" height="10" rx="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>`,
  mail: `<rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M4.5 7l7.5 5.5L19.5 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  check: `<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8.5 12.2l2.4 2.4 4.8-5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  heart: `<path d="M12 20s-7.5-4.7-7.5-10.2A4.3 4.3 0 0 1 12 6.8a4.3 4.3 0 0 1 7.5 3c0 5.5-7.5 10.2-7.5 10.2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>`,
  download: `<path d="M12 4v11m0 0l-4-4m4 4l4-4M4.5 19.5h15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  shield: `<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6L12 3z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M9.2 12l2 2 3.8-3.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  chat: `<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8A2.5 2.5 0 0 1 17.5 17H9l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5v-8z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>`,
  coin: `<circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 7.5v9m2.3-7.2c-.5-.5-1.3-.8-2.3-.8-1.3 0-2.3.7-2.3 1.7 0 2.1 4.6 1.2 4.6 3.5 0 1-.9 1.8-2.3 1.8-1.1 0-2-.3-2.5-.9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>`,
  close: `<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
  arrowRight: `<path d="M5 12h14m0 0l-5-5m5 5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  wallet: `<rect x="3" y="6" width="18" height="13" rx="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M15.5 12.5h5.5v3h-5.5a1.5 1.5 0 0 1 0-3z" stroke="currentColor" stroke-width="1.8" fill="none"/>`,
  star: `<path d="M12 3l2.6 5.4 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.2l6-.8L12 3z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>`,
  logout: `<path d="M10 4.5H6.5A2.5 2.5 0 0 0 4 7v10a2.5 2.5 0 0 0 2.5 2.5H10M15 8l4.5 4-4.5 4M9 12h10.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  eye: `<path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="2.8" stroke="currentColor" stroke-width="2" fill="none"/>`,
  coffee: `<path d="M4.5 9h11.5v5.5A5.5 5.5 0 0 1 10.5 20h-.5A5.5 5.5 0 0 1 4.5 14.5V9z" stroke="currentColor" stroke-width="2" fill="none"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2M7.5 4.5v2M11 4v2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>`
};

function renderMingCute(name, className = "") {
  const inner = MINGCUTE_PATHS[name] || MINGCUTE_PATHS.sparkles;
  return `<svg class="mingcute-icon ${className}" viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;
}

function hydrateMingCuteSlots(root = document) {
  root.querySelectorAll(".mc-slot[data-mc]").forEach((el) => {
    el.innerHTML = renderMingCute(el.dataset.mc);
  });
}

/* ============================================================================
   2. React-Kawaii SVG Character Engine (elizabetdev/react-kwaii style)
   ============================================================================ */
function renderKawaiiFace(mood = "happy", cx = 50, cy = 54) {
  const cheekL = `<ellipse cx="${cx - 17}" cy="${cy + 5}" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.68"/>`;
  const cheekR = `<ellipse cx="${cx + 17}" cy="${cy + 5}" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.68"/>`;

  let eyes = "";
  let mouth = "";

  switch (mood) {
    case "blissful":
      eyes = `
        <path d="M${cx - 14} ${cy - 2} q4 -5 8 0" stroke="#141419" stroke-width="2.6" stroke-linecap="round" fill="none"/>
        <path d="M${cx + 6} ${cy - 2} q4 -5 8 0" stroke="#141419" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
      mouth = `<path d="M${cx - 6} ${cy + 5} q6 6 12 0" stroke="#141419" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
      break;
    case "lovestruck":
      eyes = `
        <path d="M${cx - 11} ${cy - 2} c-2 -3.5 -6 -1.5 -5 2 c1 2.5 5 5 5 5 s4 -2.5 5 -5 c1 -3.5 -3 -5.5 -5 -2z" fill="#e11d48"/>
        <path d="M${cx + 11} ${cy - 2} c-2 -3.5 -6 -1.5 -5 2 c1 2.5 5 5 5 5 s4 -2.5 5 -5 c1 -3.5 -3 -5.5 -5 -2z" fill="#e11d48"/>`;
      mouth = `<path d="M${cx - 5} ${cy + 7} q5 5.5 10 0" stroke="#141419" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
      break;
    case "excited":
      eyes = `
        <circle cx="${cx - 10}" cy="${cy - 3}" r="3.4" fill="#141419"/>
        <circle cx="${cx + 10}" cy="${cy - 3}" r="3.4" fill="#141419"/>
        <circle cx="${cx - 11}" cy="${cy - 4}" r="1.2" fill="#fff"/>
        <circle cx="${cx + 9}" cy="${cy - 4}" r="1.2" fill="#fff"/>`;
      mouth = `<path d="M${cx - 7} ${cy + 4} h14 a7 7 0 0 1 -14 0z" fill="#141419"/>`;
      break;
    case "shocked":
      eyes = `
        <circle cx="${cx - 10}" cy="${cy - 3}" r="3.5" fill="#141419"/>
        <circle cx="${cx + 10}" cy="${cy - 3}" r="3.5" fill="#141419"/>`;
      mouth = `<ellipse cx="${cx}" cy="${cy + 7}" rx="4" ry="5" fill="#141419"/>`;
      break;
    case "sad":
      eyes = `
        <circle cx="${cx - 10}" cy="${cy - 2}" r="2.8" fill="#141419"/>
        <circle cx="${cx + 10}" cy="${cy - 2}" r="2.8" fill="#141419"/>`;
      mouth = `<path d="M${cx - 6} ${cy + 9} q6 -5 12 0" stroke="#141419" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
      break;
    default: // happy
      eyes = `
        <circle cx="${cx - 10}" cy="${cy - 3}" r="3" fill="#141419"/>
        <circle cx="${cx + 10}" cy="${cy - 3}" r="3" fill="#141419"/>
        <circle cx="${cx - 11}" cy="${cy - 4}" r="1" fill="#fff"/>
        <circle cx="${cx + 9}" cy="${cy - 4}" r="1" fill="#fff"/>`;
      mouth = `<path d="M${cx - 6} ${cy + 4} q6 6 12 0" stroke="#141419" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
      break;
  }

  return `${cheekL}${cheekR}${eyes}${mouth}`;
}

function renderKawaii(character = "cat", { size = 96, mood = "happy", color = "#f3d36b" } = {}) {
  let body = "";
  let face = renderKawaiiFace(mood, 50, 56);

  switch (character) {
    case "planet":
      body = `
        <ellipse cx="50" cy="56" rx="44" ry="13" transform="rotate(-16 50 56)" fill="none" stroke="#fbe59a" stroke-width="5" opacity="0.75"/>
        <circle cx="50" cy="54" r="30" fill="${color}" stroke="#141419" stroke-width="2.5"/>`;
      face = renderKawaiiFace(mood, 50, 54);
      break;
    case "ghost":
      body = `
        <path d="M22 52c0-18 12.5-31 28-31s28 13 28 31v31l-9-6-9.5 6-9.5-6-9.5 6-9.5-6-9 6V52z" fill="${color}" stroke="#141419" stroke-width="2.5" stroke-linejoin="round"/>`;
      face = renderKawaiiFace(mood, 50, 52);
      break;
    case "iceCream":
      body = `
        <path d="M32 54l18 36 18-36z" fill="#d99b52" stroke="#141419" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M26 52c0-16 10.5-29 24-29s24 13 24 29c0 4-3.5 7-8 7H34c-4.5 0-8-3-8-7z" fill="${color}" stroke="#141419" stroke-width="2.5"/>`;
      face = renderKawaiiFace(mood, 50, 45);
      break;
    case "backpack":
      body = `
        <path d="M36 24a14 14 0 0 1 28 0" fill="none" stroke="#fbe59a" stroke-width="5" stroke-linecap="round"/>
        <rect x="24" y="26" width="52" height="56" rx="18" fill="${color}" stroke="#141419" stroke-width="2.5"/>
        <rect x="33" y="62" width="34" height="14" rx="6" fill="#141419" opacity="0.16"/>`;
      face = renderKawaiiFace(mood, 50, 46);
      break;
    case "mug":
      body = `
        <path d="M72 44h8a8 8 0 0 1 0 16h-8" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/>
        <rect x="22" y="34" width="52" height="46" rx="12" fill="${color}" stroke="#141419" stroke-width="2.5"/>
        <path d="M38 22q3-6 0-11M52 20q3-6 0-11" stroke="#fbe59a" stroke-width="2.5" stroke-linecap="round" fill="none"/>`;
      face = renderKawaiiFace(mood, 48, 56);
      break;
    case "creditCard":
      body = `
        <rect x="14" y="28" width="72" height="48" rx="11" fill="${color}" stroke="#141419" stroke-width="2.5"/>
        <rect x="14" y="38" width="72" height="8" fill="#141419" opacity="0.22"/>`;
      face = renderKawaiiFace(mood, 50, 58);
      break;
    case "speechBubble":
      body = `
        <path d="M18 32a14 14 0 0 1 14-14h36a14 14 0 0 1 14 14v28a14 14 0 0 1-14 14H42l-14 11V74A14 14 0 0 1 18 60V32z" fill="${color}" stroke="#141419" stroke-width="2.5" stroke-linejoin="round"/>`;
      face = renderKawaiiFace(mood, 50, 46);
      break;
    default: // cat
      body = `
        <path d="M24 44L20 18l19 13h22L80 18l-4 26c3 5 4 11 4 17 0 16-13.5 27-30 27S20 77 20 61c0-6 1-12 4-17z" fill="${color}" stroke="#141419" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M26 37l-2-11 10 7z" fill="#fb7185" opacity="0.55"/>
        <path d="M74 37l2-11-10 7z" fill="#fb7185" opacity="0.55"/>`;
      face = renderKawaiiFace(mood, 50, 58);
      break;
  }

  return `<svg class="kawaii-svg" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">${body}${face}</svg>`;
}

/* ============================================================================
   3. Original Studio Data (Series & Human-Friendly Perks)
   ============================================================================ */
const SERIES_DATA = {
  lantern: {
    id: "lantern",
    title: "Neon Lantern Drifter",
    genre: "CYBER-NOIR",
    schedule: "Fridays · Vertical Webtoon + 3-min Anime OP",
    synopsis: "A nocturnal courier riding a yellow-lit monorail delivers forgotten memories across a rain-soaked megacity.",
    swatches: ["#09090b", "#f3d36b", "#4f46e5", "#fb7185"],
    kawaii: "cat",
    ep1: [
      { sfx: "WHOOOSH!", note: "Panel 1 · Rain over Platform 09", line: "Sora: \"Last train leaves in ninety seconds. Better keep the lantern dry.\"" },
      { sfx: "BZZT—", note: "Panel 2 · Neon billboard flicker", line: "Radio: \"Package #404 is waking up inside your satchel.\"" },
      { sfx: "CLINK!", note: "Panel 3 · Subtle yellow visor glow", line: "Sora: \"Hang tight, little star. Nobody steals memories on my shift.\"" }
    ],
    ep2: [
      { sfx: "FWOOM!", note: "Early Access Ep. 2 · Rooftop chase", line: "Sora leaps between glowing yellow crane arms above the flooded expressway." },
      { sfx: "TING!", note: "Early Access Ep. 2 · Hidden vault door", line: "\"You made it before sunrise!\" whispers the hologram cat at the gate." }
    ]
  },
  bento: {
    id: "bento",
    title: "Starlight Bento Club",
    genre: "COZY SLICE-OF-LIFE",
    schedule: "Sundays · Full-Color Manga Strip",
    synopsis: "Four art-school roommates open a midnight rooftop bento stand for tired animators and stray spirits.",
    swatches: ["#14141a", "#f3d36b", "#4ade80", "#f472b6"],
    kawaii: "mug",
    ep1: [
      { sfx: "SIZZLE~", note: "Panel 1 · Tamagoyaki at 1:00 AM", line: "Hana: \"Extra fluffy yellow omelette for anyone pulling an all-nighter!\"" },
      { sfx: "DING!", note: "Panel 2 · Rooftop bell rings", line: "A sleepy studio intern arrives holding three crumpled storyboards." },
      { sfx: "MUNCH!", note: "Panel 3 · Warm broth & lantern light", line: "Hana: \"Rule one of the club: eat first, worry about deadlines tomorrow.\"" }
    ],
    ep2: [
      { sfx: "POOF!", note: "Early Access Ep. 2 · Secret recipe card", line: "Mina discovers Grandma's handwritten midnight ramen doodle inside the rice tin." },
      { sfx: "CHEERS!", note: "Early Access Ep. 2 · Rooftop festival", line: "Paper lanterns light up the black skyline in warm honey-gold." }
    ]
  },
  kitsune: {
    id: "kitsune",
    title: "Clockwork Kitsune",
    genre: "MYTHIC FANTASY",
    schedule: "Wednesdays · Webtoon + Keyframe Reels",
    synopsis: "A brass-tailed fox spirit repairs broken pocket watches that hold entire centuries of lost seasons.",
    swatches: ["#0d0d12", "#e4c155", "#38bdf8", "#f97316"],
    kawaii: "planet",
    ep1: [
      { sfx: "TICK-TOCK", note: "Panel 1 · Under the amber moon", line: "Ren: \"Every cracked spring tells a story its owner was too shy to say.\"" },
      { sfx: "SHING!", note: "Panel 2 · Golden gear unfurls", line: "Nine brass fox-tails spin into a glowing halo behind the workbench." },
      { sfx: "CHIME~", note: "Panel 3 · Time resumes", line: "Ren: \"Ready for one more winter, traveler?\"" }
    ],
    ep2: [
      { sfx: "KRAK!", note: "Early Access Ep. 2 · The Frozen Belltower", line: "Ren slips into the stopped minute between 11:59 and midnight." },
      { sfx: "GLOW!", note: "Early Access Ep. 2 · Astral compass", line: "A tiny constellation maps the next hidden workshop." }
    ]
  },
  convenience: {
    id: "convenience",
    title: "Midnight Convenience Ghost",
    genre: "SUPERNATURAL COMEDY",
    schedule: "Fridays · 4-Panel + Voice Shorts",
    synopsis: "A polite convenience-store ghost helps night-shift clerks organize snacks and dodge weird customers.",
    swatches: ["#111116", "#f3d36b", "#a78bfa", "#e2e8f0"],
    kawaii: "ghost",
    ep1: [
      { sfx: "BEEP!", note: "Panel 1 · Automatic doors at 2:14 AM", line: "Clerk Taro: \"Why did the banana milk stack itself into a pyramid again?\"" },
      { sfx: "WOBBLE~", note: "Panel 2 · Poltergeist apron", line: "Ghost Pochi: \"Symmetry boosts morale, boss!\"" },
      { sfx: "GIGGLE!", note: "Panel 3 · Free sticker bonus", line: "Pochi slips a tiny yellow star sticker onto Taro's coffee cup." }
    ],
    ep2: [
      { sfx: "ZAP!", note: "Early Access Ep. 2 · Ice cream freezer portal", line: "A rival ghost from the arcade across the street challenges Pochi to a claw-machine duel." },
      { sfx: "VICTORY!", note: "Early Access Ep. 2 · Plushie haul", line: "Pochi wins three golden cat plushies for the counter." }
    ]
  }
};

const PERKS_DATA = [
  {
    tag: "NO COIN MATH",
    mc: "coin",
    kawaii: "creditCard",
    mood: "blissful",
    title: "Zero confusing token packs",
    desc: "Never buy 470 'gold coins' just to read 3 episodes. Pay $0.99 once a month and every story on the island opens up."
  },
  {
    tag: "7 DAYS EARLY",
    mc: "sparkles",
    kawaii: "planet",
    mood: "excited",
    title: "Read new chapters a week early",
    desc: "Skip the wait when a huge cliffhanger drops. Club members unlock next Friday's webtoon episodes right away."
  },
  {
    tag: "PURE FOCUS",
    mc: "eye",
    kawaii: "ghost",
    mood: "happy",
    title: "Zero pop-ups or banner ads",
    desc: "Emotional anime moments shouldn't be interrupted by flashing banners. Enjoy pure black & subtle-yellow reading comfort."
  },
  {
    tag: "SKETCHBOOKS",
    mc: "tv",
    kawaii: "iceCream",
    mood: "lovestruck",
    title: "Animator drafts & story votes",
    desc: "Peek at messy rough panels, anime keyframe tests, and vote on character outfits for upcoming bonus chapters."
  },
  {
    tag: "OFFLINE POCKET",
    mc: "download",
    kawaii: "backpack",
    mood: "happy",
    title: "Save episodes & wallpapers",
    desc: "Download chapters for flights or subway commutes, plus grab matching black-and-yellow phone lockscreens."
  },
  {
    tag: "CHILL CANCEL",
    mc: "shield",
    kawaii: "mug",
    mood: "blissful",
    title: "Cancel in two taps anytime",
    desc: "No hidden lock-ins or guilt-trip surveys. Stay because you love our stories—leave whenever you want."
  }
];

const HERO_MOODS = [
  { mood: "happy", line: "\"Psst! Everything is dark-mode friendly and $0.99 unlocks all early chapters plus our rough anime storyboards!\"" },
  { mood: "excited", line: "\"Whoa! New episodes drop every Friday—and zero coin packs to calculate!\"" },
  { mood: "lovestruck", line: "\"Thank you for supporting indie manga & anime artists! Every 99 cents fuels late-night drawing!\"" },
  { mood: "blissful", line: "\"Grab some warm tea, tap Google Pay when you're ready, and enjoy cozy midnight scrolling.\"" }
];

/* ============================================================================
   4. Application State & Persistence Helpers
   ============================================================================ */
const state = {
  user: null,
  activeSeries: "lantern",
  activeEpisode: 1,
  heroMoodIdx: 0,
  selectedAvatar: "cat",
  pendingCheckoutAfterAuth: false,
  gpayClient: null
};

function loadSavedSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      state.user = JSON.parse(raw);
    }
  } catch {
    state.user = null;
  }
}

function saveSession(user) {
  state.user = user;
  if (user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function showToast(message, icon = "sparkles") {
  const stack = document.getElementById("toast-stack");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span class="mc-slot">${renderMingCute(icon)}</span><span>${message}</span>`;
  stack.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 4200);
}

/* ============================================================================
   5. Renderers (Hero, Series, Perks, Header, Checkout)
   ============================================================================ */
function renderHeroMascots() {
  const isMember = Boolean(state.user?.is_member);
  const moodObj = isMember
    ? { mood: "lovestruck", line: `"Welcome to the Club, @${state.user.handle}! All early episodes and studio sketchbooks are unlocked for you."` }
    : HERO_MOODS[state.heroMoodIdx % HERO_MOODS.length];

  document.getElementById("brand-kawaii-slot").innerHTML = renderKawaii("cat", { size: 30, mood: isMember ? "lovestruck" : "happy" });
  document.getElementById("hero-planet-slot").innerHTML = renderKawaii("planet", { size: 78, mood: isMember ? "excited" : "blissful", color: "#e4c155" });
  document.getElementById("hero-cat-slot").innerHTML = renderKawaii("cat", { size: 122, mood: moodObj.mood, color: "#f3d36b" });
  document.getElementById("hero-ghost-slot").innerHTML = renderKawaii("ghost", { size: 74, mood: "happy", color: "#fef3c7" });
  document.getElementById("hero-dialogue-text").textContent = moodObj.line;
}

function renderPerks() {
  const grid = document.getElementById("perks-grid");
  grid.innerHTML = PERKS_DATA.map((p, idx) => `
    <article class="perk-card island-card" data-perk-idx="${idx}">
      <div class="perk-head">
        <span class="perk-icon-pill">
          <span class="mc-slot">${renderMingCute(p.mc)}</span>
          <span>${p.tag}</span>
        </span>
        <span class="perk-kawaii-wrap">${renderKawaii(p.kawaii, { size: 52, mood: p.mood })}</span>
      </div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
    </article>
  `).join("");

  grid.querySelectorAll(".perk-card").forEach((card) => {
    const idx = Number(card.dataset.perkIdx);
    const perk = PERKS_DATA[idx];
    const wrap = card.querySelector(".perk-kawaii-wrap");
    card.addEventListener("mouseenter", () => {
      wrap.innerHTML = renderKawaii(perk.kawaii, { size: 52, mood: "lovestruck" });
    });
    card.addEventListener("mouseleave", () => {
      wrap.innerHTML = renderKawaii(perk.kawaii, { size: 52, mood: perk.mood });
    });
  });
}

function renderSeriesSelector() {
  const grid = document.getElementById("series-selector-grid");
  grid.innerHTML = Object.values(SERIES_DATA).map((s) => `
    <button type="button" class="series-card-btn ${s.id === state.activeSeries ? "active" : ""}" data-series="${s.id}">
      <div class="series-card-top">
        <span class="series-card-genre">${s.genre}</span>
        ${renderKawaii(s.kawaii, { size: 38, mood: s.id === state.activeSeries ? "excited" : "happy" })}
      </div>
      <div class="series-card-title">${s.title}</div>
      <div class="series-card-sub">${s.schedule}</div>
    </button>
  `).join("");

  grid.querySelectorAll(".series-card-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeSeries = btn.dataset.series;
      renderSeriesSelector();
      renderReader();
    });
  });
}

function renderReader() {
  const s = SERIES_DATA[state.activeSeries];
  const isMember = Boolean(state.user?.is_member);

  document.getElementById("reader-genre-pill").textContent = s.genre;
  document.getElementById("reader-series-title").textContent = s.title;
  document.getElementById("reader-schedule").textContent = s.schedule;
  document.getElementById("reader-synopsis").textContent = s.synopsis;
  document.getElementById("reader-swatches").innerHTML = s.swatches
    .map((hex) => `<span class="swatch" style="background:${hex}" title="${hex}"></span>`)
    .join("");
  document.getElementById("reader-kawaii-slot").innerHTML = renderKawaii(s.kawaii, { size: 54, mood: isMember ? "lovestruck" : "blissful" });

  document.getElementById("ep-tab-1").classList.toggle("active", state.activeEpisode === 1);
  document.getElementById("ep-tab-2").classList.toggle("active", state.activeEpisode === 2);
  document.getElementById("ep-2-label").textContent = isMember
    ? "Ep. 2 · Unlocked Early Access"
    : "Ep. 2 · $0.99 Early Access";

  const strip = document.getElementById("vertical-strip-frame");
  if (state.activeEpisode === 2 && !isMember) {
    strip.innerHTML = `
      <div class="panel-locked-gate">
        ${renderKawaii("speechBubble", { size: 78, mood: "excited" })}
        <h4>Early Access Episode 2 is waiting for you!</h4>
        <p>Join the Studio Club for <strong>$0.99</strong> via Google Pay to read next week's chapter right now—no coin math required.</p>
        <button type="button" class="island-btn island-btn-yellow" id="btn-unlock-from-reader">
          <span class="mc-slot">${renderMingCute("wallet")}</span>
          <span>Unlock for $0.99 with Google Pay</span>
        </button>
      </div>
    `;
    document.getElementById("btn-unlock-from-reader").addEventListener("click", startGooglePayCheckout);
    return;
  }

  const panels = state.activeEpisode === 1 ? s.ep1 : s.ep2;
  strip.innerHTML = panels.map((p, i) => `
    <div class="webtoon-panel">
      <span class="panel-number">${s.title.toUpperCase()} · EPISODE ${state.activeEpisode} · PANEL 0${i + 1}</span>
      <div class="panel-art-box">
        <div>
          <span class="panel-sfx">${p.sfx}</span>
          <div style="font-size:0.8rem;color:var(--text-muted);margin-top:0.2rem">${p.note}</div>
        </div>
        ${renderKawaii(s.kawaii, { size: 48, mood: i % 2 === 0 ? "excited" : "happy" })}
      </div>
      <p class="panel-dialogue">${p.line}</p>
    </div>
  `).join("");
}

function renderAuthUI() {
  const headerSlot = document.getElementById("header-auth-slot");
  const accountBox = document.getElementById("checkout-account-box");
  const checkoutKawaii = document.getElementById("checkout-kawaii-slot");
  const gpayArea = document.getElementById("gpay-checkout-area");
  const activeCard = document.getElementById("member-active-card");
  const receiptText = document.getElementById("member-receipt-text");
  const sidebarUserCard = document.getElementById("sidebar-user-card");

  document.body.classList.toggle("is-logged-in", Boolean(state.user));

  if (state.user) {
    const badgeText = state.user.is_member ? "STUDIO CLUB · $0.99 ACTIVE" : "FREE READER PASS";
    headerSlot.innerHTML = `
      <div class="profile-menu-wrap">
        <button type="button" class="profile-menu-trigger" id="btn-profile-menu" aria-expanded="false" aria-haspopup="true">
          <span class="member-pill-avatar">${renderKawaii(state.user.avatar || "cat", { size: 26, mood: state.user.is_member ? "lovestruck" : "happy" })}</span>
          <span class="member-pill-info">
            <span class="member-pill-handle">@${state.user.handle}</span>
            <span class="member-pill-status">${badgeText}</span>
          </span>
          <span class="profile-menu-chevron">▾</span>
        </button>
        <div class="profile-dropdown hidden" id="profile-dropdown" role="menu">
          <div class="profile-dropdown-header">
            <strong>@${state.user.handle}</strong>
            <span>${state.user.email}</span>
          </div>
          <button type="button" class="profile-dropdown-item" id="menu-customize-avatar" role="menuitem">
            <span>✨</span><span>Customize Avatar</span>
          </button>
          <button type="button" class="profile-dropdown-item" id="menu-open-settings" role="menuitem">
            <span>⚙️</span><span>Profile Settings</span>
          </button>
          <button type="button" class="profile-dropdown-item" id="menu-studio-club" role="menuitem">
            <span>⭐</span><span>${state.user.is_member ? "Studio Club Pass" : "Join Studio Club ($0.99)"}</span>
          </button>
          <div class="profile-dropdown-divider"></div>
          <button type="button" class="profile-dropdown-item danger" id="btn-logout" role="menuitem">
            <span>🚪</span><span>Log Out</span>
          </button>
        </div>
      </div>
    `;

    const profileBtn = document.getElementById("btn-profile-menu");
    const profileDropdown = document.getElementById("profile-dropdown");
    profileBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = !profileDropdown.classList.contains("hidden");
      profileDropdown.classList.toggle("hidden", isOpen);
      profileBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    document.getElementById("menu-customize-avatar").addEventListener("click", () => {
      profileDropdown.classList.add("hidden");
      activateHubTab("avatar");
      document.getElementById("community-hub")?.scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("menu-open-settings").addEventListener("click", () => {
      profileDropdown.classList.add("hidden");
      openSettingsModal();
    });

    document.getElementById("menu-studio-club").addEventListener("click", () => {
      profileDropdown.classList.add("hidden");
      const clubSection = document.getElementById("join-club");
      clubSection?.classList.add("show-section");
      clubSection?.scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("btn-logout").addEventListener("click", handleLogout);

    if (sidebarUserCard) {
      sidebarUserCard.innerHTML = `
        ${renderKawaii(state.user.avatar || "cat", { size: 36, mood: state.user.is_member ? "lovestruck" : "happy" })}
        <div>
          <strong style="display:block;font-size:0.9rem">@${state.user.handle}</strong>
          <span style="font-size:0.74rem;color:var(--text-muted)">${badgeText}</span>
        </div>
      `;
    }

    accountBox.innerHTML = `
      <div style="display:flex;align-items:center;gap:0.65rem">
        ${renderKawaii(state.user.avatar || "cat", { size: 34, mood: state.user.is_member ? "lovestruck" : "happy" })}
        <div>
          <strong>Signed in as @${state.user.handle}</strong>
          <div style="font-size:0.78rem;color:var(--text-muted)">${state.user.email} · ${state.user.favorite_genre || "Reader"}</div>
        </div>
      </div>
      <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--yellow-subtle)">
        ${state.user.is_member ? "ACTIVE PASS" : "READY FOR $0.99 PASS"}
      </span>
    `;

    if (state.user.is_member) {
      checkoutKawaii.innerHTML = renderKawaii("creditCard", { size: 78, mood: "lovestruck" });
      gpayArea.classList.add("hidden");
      activeCard.classList.remove("hidden");
      receiptText.textContent = `Paid $0.99 via Google Pay (${state.user.card_network || "VISA"} •••• ${state.user.card_last4 || "4242"}). Early access Episode 2 is unlocked!`;
    } else {
      checkoutKawaii.innerHTML = renderKawaii("creditCard", { size: 78, mood: "happy" });
      gpayArea.classList.remove("hidden");
      activeCard.classList.add("hidden");
    }
  } else {
    if (sidebarUserCard) sidebarUserCard.innerHTML = "";
    document.getElementById("originals")?.classList.remove("show-section");
    document.getElementById("join-club")?.classList.remove("show-section");
    headerSlot.innerHTML = `
      <button type="button" class="island-btn island-btn-ghost" id="btn-open-login">
        <span class="mc-slot">${renderMingCute("user")}</span>
        <span>Log In</span>
      </button>
      <button type="button" class="island-btn island-btn-secondary" id="btn-open-register">
        <span>Sign Up</span>
      </button>
      <a href="#join-club" class="island-btn island-btn-yellow" id="btn-header-join">
        <span class="mc-slot">${renderMingCute("star")}</span>
        <span>$0.99 Join</span>
      </a>
    `;
    document.getElementById("btn-open-login").addEventListener("click", () => openAuthModal("login"));
    document.getElementById("btn-open-register").addEventListener("click", () => openAuthModal("register"));

    accountBox.innerHTML = `
      <div>
        <strong>New here or returning reader?</strong>
        <div style="font-size:0.8rem;color:var(--text-muted)">Create a free reader pass or log in to link your $0.99 Google Pay pass.</div>
      </div>
      <div style="display:flex;gap:0.5rem">
        <button type="button" class="island-btn island-btn-ghost" id="btn-inline-login">Log In</button>
        <button type="button" class="island-btn island-btn-secondary" id="btn-inline-register">Sign Up</button>
      </div>
    `;
    document.getElementById("btn-inline-login").addEventListener("click", () => openAuthModal("login"));
    document.getElementById("btn-inline-register").addEventListener("click", () => openAuthModal("register"));

    checkoutKawaii.innerHTML = renderKawaii("creditCard", { size: 78, mood: "blissful" });
    gpayArea.classList.remove("hidden");
    activeCard.classList.add("hidden");
  }

  renderHeroMascots();
  renderSeriesSelector();
  renderReader();
}

/* ============================================================================
   6. Login & Registration Flow
   ============================================================================ */
function openAuthModal(tab = "login", notice = "") {
  const modal = document.getElementById("auth-modal");
  modal.classList.remove("hidden");
  switchAuthTab(tab);

  const alertEl = document.getElementById("auth-alert");
  if (notice) {
    alertEl.textContent = notice;
    alertEl.className = "form-alert info";
    alertEl.classList.remove("hidden");
  } else {
    alertEl.classList.add("hidden");
  }
}

function closeAuthModal() {
  document.getElementById("auth-modal").classList.add("hidden");
}

function switchAuthTab(tab) {
  const isLogin = tab === "login";
  document.getElementById("tab-login").classList.toggle("active", isLogin);
  document.getElementById("tab-register").classList.toggle("active", !isLogin);
  document.getElementById("login-form").classList.toggle("hidden", !isLogin);
  document.getElementById("register-form").classList.toggle("hidden", isLogin);
  document.getElementById("auth-kawaii-slot").innerHTML = renderKawaii(isLogin ? "cat" : "planet", {
    size: 56,
    mood: isLogin ? "happy" : "excited"
  });
}

function renderAvatarPicker() {
  const picker = document.getElementById("avatar-picker");
  const options = ["cat", "ghost", "planet", "iceCream"];
  picker.innerHTML = options.map((av) => `
    <button type="button" class="avatar-choice ${state.selectedAvatar === av ? "selected" : ""}" data-avatar="${av}">
      ${renderKawaii(av, { size: 42, mood: state.selectedAvatar === av ? "excited" : "happy" })}
      <span>${av}</span>
    </button>
  `).join("");

  picker.querySelectorAll(".avatar-choice").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedAvatar = btn.dataset.avatar;
      renderAvatarPicker();
    });
  });
}

function setAuthAlert(message, type = "error") {
  const el = document.getElementById("auth-alert");
  el.textContent = message;
  el.className = `form-alert ${type}`;
  el.classList.remove("hidden");
}

async function handleRegisterSubmit(e) {
  e.preventDefault();
  const handle = document.getElementById("reg-handle").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const password = document.getElementById("reg-password").value;
  const favorite_genre = document.getElementById("reg-genre").value;

  const payload = { handle, email, password, avatar: state.selectedAvatar, favorite_genre };

  let userData = null;
  try {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const body = await res.json();
    if (!res.ok) {
      setAuthAlert(body.detail || "Could not create account.");
      document.getElementById("auth-kawaii-slot").innerHTML = renderKawaii("planet", { size: 56, mood: "shocked" });
      return;
    }
    userData = body.user;
  } catch {
    // Static-file offline fallback
    userData = {
      handle,
      email,
      avatar: state.selectedAvatar,
      favorite_genre,
      is_member: false,
      token: `local_${Date.now()}`
    };
  }

  saveSession(userData);
  closeAuthModal();
  renderAuthUI();
  showToast(`Welcome to KuroKiiro Island, @${userData.handle}!`, "sparkles");

  if (state.pendingCheckoutAfterAuth) {
    state.pendingCheckoutAfterAuth = false;
    startGooglePayCheckout();
  } else {
    redirectToFeed();
  }
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;

  let userData = null;
  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const body = await res.json();
    if (!res.ok) {
      setAuthAlert(body.detail || "Invalid email or password.");
      document.getElementById("auth-kawaii-slot").innerHTML = renderKawaii("cat", { size: 56, mood: "sad" });
      return;
    }
    userData = body.user;
  } catch {
    // Static-file offline fallback
    userData = {
      handle: email.split("@")[0],
      email,
      avatar: "cat",
      favorite_genre: "Cyber-Noir",
      is_member: false,
      token: `local_${Date.now()}`
    };
  }

  saveSession(userData);
  closeAuthModal();
  renderAuthUI();
  showToast(`Welcome back, @${userData.handle}!`, "user");

  if (state.pendingCheckoutAfterAuth && !userData.is_member) {
    state.pendingCheckoutAfterAuth = false;
    startGooglePayCheckout();
  } else {
    redirectToFeed();
  }
}

function handleLogout() {
  saveSession(null);
  state.activeEpisode = 1;
  renderAuthUI();
  showToast("Signed out safely. See you next scroll!", "logout");
}

/* ============================================================================
   7. Google Pay $0.99 Integration (API + Interactive Sheet Fallback)
   ============================================================================ */
function buildGooglePayRequest() {
  return {
    apiVersion: 2,
    apiVersionMinor: 0,
    allowedPaymentMethods: [
      {
        type: "CARD",
        parameters: {
          allowedAuthMethods: ["PAN_ONLY", "CRYPTOGRAM_3DS"],
          allowedCardNetworks: ["VISA", "MASTERCARD"]
        },
        tokenizationSpecification: {
          type: "PAYMENT_GATEWAY",
          parameters: {
            gateway: "example",
            gatewayMerchantId: "kurokiiroStudioTestMerchant"
          }
        }
      }
    ],
    merchantInfo: {
      merchantId: "12345678901234567890",
      merchantName: "KuroKiiro Webtoon Studio"
    },
    transactionInfo: {
      totalPriceStatus: "FINAL",
      totalPriceLabel: "Studio Club ($0.99/mo)",
      totalPrice: "0.99",
      currencyCode: "USD",
      countryCode: "US"
    }
  };
}

function initGooglePay() {
  const container = document.getElementById("gpay-button-container");
  const fallbackBtn = document.getElementById("btn-gpay-fallback");

  const tryInit = () => {
    if (!window.google?.payments?.api?.PaymentsClient) return false;
    try {
      const client = new google.payments.api.PaymentsClient({ environment: "TEST" });
      state.gpayClient = client;
      client.isReadyToPay({
        apiVersion: 2,
        apiVersionMinor: 0,
        allowedPaymentMethods: buildGooglePayRequest().allowedPaymentMethods
      }).then((res) => {
        if (res.result) {
          const btn = client.createButton({
            buttonColor: "black",
            buttonType: "subscribe",
            buttonRadius: 999,
            onClick: startGooglePayCheckout
          });
          container.innerHTML = "";
          container.appendChild(btn);
          fallbackBtn.classList.add("hidden");
        }
      }).catch(() => {});
      return true;
    } catch {
      return false;
    }
  };

  if (!tryInit()) {
    setTimeout(tryInit, 1200);
  }
}

function startGooglePayCheckout() {
  if (!state.user) {
    state.pendingCheckoutAfterAuth = true;
    openAuthModal("register", "Create your free reader pass first so we can link your $0.99 Google Pay membership!");
    return;
  }

  if (state.user.is_member) {
    showToast("Your $0.99 Studio Club membership is already active!", "check");
    return;
  }

  if (state.gpayClient) {
    state.gpayClient.loadPaymentData(buildGooglePayRequest())
      .then((paymentData) => {
        const info = paymentData.paymentMethodData?.info || {};
        completeGooglePayActivation({
          payment_token: paymentData.paymentMethodData?.tokenizationData?.token || `gpay_${Date.now()}`,
          card_network: info.cardNetwork || "VISA",
          card_last4: info.cardDetails || "4242"
        });
      })
      .catch((err) => {
        if (err && err.statusCode === "CANCELED") return;
        openGooglePaySheet();
      });
  } else {
    openGooglePaySheet();
  }
}

function openGooglePaySheet() {
  document.getElementById("gpay-modal").classList.remove("hidden");
}

function closeGooglePaySheet() {
  document.getElementById("gpay-modal").classList.add("hidden");
}

async function completeGooglePayActivation({ payment_token, card_network, card_last4 }) {
  let updatedUser = {
    ...state.user,
    is_member: true,
    card_network,
    card_last4
  };

  try {
    const res = await fetch("/api/membership/google-pay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: state.user.email,
        payment_token,
        card_network,
        card_last4,
        amount: "0.99",
        currency: "USD"
      })
    });
    if (res.ok) {
      const body = await res.json();
      updatedUser = { ...updatedUser, ...body.user };
    }
  } catch {
    // Static-file offline fallback
  }

  saveSession(updatedUser);
  closeGooglePaySheet();
  state.activeEpisode = 2;
  renderAuthUI();
  showToast("Google Pay $0.99 confirmed! Early Access Episode 2 is unlocked.", "check");
}

/* ============================================================================
   8. Initialization & Event Listeners
   ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  loadSavedSession();
  hydrateMingCuteSlots();
  renderPerks();
  renderAvatarPicker();
  renderAuthUI();
  initGooglePay();

  document.getElementById("btn-cycle-mood").addEventListener("click", () => {
    state.heroMoodIdx = (state.heroMoodIdx + 1) % HERO_MOODS.length;
    renderHeroMascots();
  });

  document.getElementById("hero-cat-slot").addEventListener("click", () => {
    state.heroMoodIdx = (state.heroMoodIdx + 1) % HERO_MOODS.length;
    renderHeroMascots();
  });

  document.getElementById("hero-join-btn").addEventListener("click", startGooglePayCheckout);
  document.getElementById("btn-gpay-fallback").addEventListener("click", startGooglePayCheckout);

  document.getElementById("ep-tab-1").addEventListener("click", () => {
    state.activeEpisode = 1;
    renderReader();
  });
  document.getElementById("ep-tab-2").addEventListener("click", () => {
    state.activeEpisode = 2;
    renderReader();
  });

  document.getElementById("btn-close-auth").addEventListener("click", closeAuthModal);
  document.getElementById("tab-login").addEventListener("click", () => switchAuthTab("login"));
  document.getElementById("tab-register").addEventListener("click", () => switchAuthTab("register"));
  document.getElementById("login-form").addEventListener("submit", handleLoginSubmit);
  document.getElementById("register-form").addEventListener("submit", handleRegisterSubmit);

  document.getElementById("btn-demo-fill").addEventListener("click", () => {
    document.getElementById("login-email").value = "mochi@kurokiiro.studio";
    document.getElementById("login-password").value = "island099";
  });

  document.getElementById("btn-close-gpay").addEventListener("click", closeGooglePaySheet);
  document.querySelectorAll('input[name="gpay-card"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      document.querySelectorAll(".gpay-card-option").forEach((opt) => opt.classList.remove("selected"));
      radio.closest(".gpay-card-option").classList.add("selected");
    });
  });

  document.getElementById("btn-confirm-gpay").addEventListener("click", () => {
    const selected = document.querySelector('input[name="gpay-card"]:checked')?.value || "VISA:4242";
    const [card_network, card_last4] = selected.split(":");
    completeGooglePayActivation({
      payment_token: `gpay_test_${Date.now()}`,
      card_network,
      card_last4
    });
  });
});


/* ============================================================================
   9. Community Hub: Cute Avatar Engine, Google Login, Feed, Anime List & Friends
   ============================================================================ */
function getDefaultAvatarConfig() {
  return {
    base: "cat",
    eyes: "sparkle",
    mouth: "happy",
    accessory: "none",
    bgColor: "#fef3c7",
    bodyColor: "#f3d36b",
  };
}

function renderCuteAvatarSVG(config = {}, size = 48) {
  const cfg = { ...getDefaultAvatarConfig(), ...(config || {}) };
  const body = cfg.bodyColor || "#f3d36b";
  const bg = cfg.bgColor || "#fef3c7";

  let ears = "";
  if (cfg.base === "cat") {
    ears = `<polygon points="24,38 30,14 44,30" fill="${body}" stroke="#141419" stroke-width="3" stroke-linejoin="round"/>
            <polygon points="76,38 70,14 56,30" fill="${body}" stroke="#141419" stroke-width="3" stroke-linejoin="round"/>`;
  } else if (cfg.base === "bunny") {
    ears = `<ellipse cx="36" cy="22" rx="7" ry="18" fill="${body}" stroke="#141419" stroke-width="3"/>
            <ellipse cx="64" cy="22" rx="7" ry="18" fill="${body}" stroke="#141419" stroke-width="3"/>`;
  } else if (cfg.base === "bear") {
    ears = `<circle cx="28" cy="28" r="10" fill="${body}" stroke="#141419" stroke-width="3"/>
            <circle cx="72" cy="28" r="10" fill="${body}" stroke="#141419" stroke-width="3"/>`;
  }

  let head = `<circle cx="50" cy="54" r="28" fill="${body}" stroke="#141419" stroke-width="3"/>`;
  if (cfg.base === "ghost") {
    head = `<path d="M24 56 C24 30, 76 30, 76 56 L76 82 L66 75 L58 82 L50 75 L42 82 L34 75 L24 82 Z" fill="${body}" stroke="#141419" stroke-width="3" stroke-linejoin="round"/>`;
  } else if (cfg.base === "planet") {
    head = `<circle cx="50" cy="54" r="26" fill="${body}" stroke="#141419" stroke-width="3"/>
            <ellipse cx="50" cy="58" rx="38" ry="8" fill="none" stroke="#141419" stroke-width="2.5" transform="rotate(-14 50 58)"/>`;
  }

  const cheeks = `<ellipse cx="34" cy="60" rx="4.5" ry="2.5" fill="#fb7185" opacity="0.7"/>
                  <ellipse cx="66" cy="60" rx="4.5" ry="2.5" fill="#fb7185" opacity="0.7"/>`;

  let eyes = `<circle cx="40" cy="52" r="3.2" fill="#141419"/><circle cx="60" cy="52" r="3.2" fill="#141419"/>
              <circle cx="39" cy="51" r="1.1" fill="#fff"/><circle cx="59" cy="51" r="1.1" fill="#fff"/>`;
  if (cfg.eyes === "blissful") {
    eyes = `<path d="M35 53 q5 -5 10 0" stroke="#141419" stroke-width="2.6" stroke-linecap="round" fill="none"/>
            <path d="M55 53 q5 -5 10 0" stroke="#141419" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
  } else if (cfg.eyes === "lovestruck") {
    eyes = `<path d="M40 52 c-2 -3.5 -6 -1.5 -5 2 c1 2.5 5 5 5 5 s4 -2.5 5 -5 c1 -3.5 -3 -5.5 -5 -2z" fill="#e11d48"/>
            <path d="M60 52 c-2 -3.5 -6 -1.5 -5 2 c1 2.5 5 5 5 5 s4 -2.5 5 -5 c1 -3.5 -3 -5.5 -5 -2z" fill="#e11d48"/>`;
  } else if (cfg.eyes === "wink") {
    eyes = `<circle cx="40" cy="52" r="3.2" fill="#141419"/><circle cx="39" cy="51" r="1.1" fill="#fff"/>
            <path d="M55 53 q5 -5 10 0" stroke="#141419" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
  }

  let mouth = `<path d="M44 61 q6 6 12 0" stroke="#141419" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  if (cfg.mouth === "cat") {
    mouth = `<path d="M43 61 q3.5 4 7 0 q3.5 4 7 0" stroke="#141419" stroke-width="2.2" stroke-linecap="round" fill="none"/>`;
  } else if (cfg.mouth === "excited") {
    mouth = `<path d="M43 59 h14 a7 7 0 0 1 -14 0z" fill="#141419"/>`;
  } else if (cfg.mouth === "shocked") {
    mouth = `<ellipse cx="50" cy="62" rx="4" ry="5" fill="#141419"/>`;
  }

  let accessory = "";
  if (cfg.accessory === "bow") {
    accessory = `<polygon points="62,28 74,22 72,34" fill="#fb7185" stroke="#141419" stroke-width="2"/>
                 <polygon points="62,28 50,22 52,34" fill="#fb7185" stroke="#141419" stroke-width="2"/>
                 <circle cx="62" cy="28" r="3" fill="#fda4af" stroke="#141419" stroke-width="1.5"/>`;
  } else if (cfg.accessory === "star") {
    accessory = `<polygon points="68,20 70,26 76,26 71,30 73,36 68,32 63,36 65,30 60,26 66,26" fill="#fde047" stroke="#141419" stroke-width="1.8"/>`;
  } else if (cfg.accessory === "glasses") {
    accessory = `<circle cx="40" cy="52" r="8" fill="none" stroke="#141419" stroke-width="2.2"/>
                 <circle cx="60" cy="52" r="8" fill="none" stroke="#141419" stroke-width="2.2"/>
                 <line x1="48" y1="52" x2="52" y2="52" stroke="#141419" stroke-width="2.2"/>`;
  } else if (cfg.accessory === "halo") {
    accessory = `<ellipse cx="50" cy="18" rx="16" ry="4.5" fill="none" stroke="#fde047" stroke-width="3"/>`;
  }

  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" style="background:${bg};border-radius:16px;display:block;" aria-hidden="true">
    ${ears}${head}${cheeks}${eyes}${mouth}${accessory}
  </svg>`;
}

function getAuthHeaders() {
  const token = state?.user?.token;
  return token ? { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } : { "Content-Type": "application/json" };
}

let currentFeedFilter = "all";

function initCommunityHub() {
  // Tab switching
  document.querySelectorAll(".hub-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".hub-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.dataset.hubTab;
      document.querySelectorAll(".hub-panel").forEach((p) => p.classList.add("hidden"));
      const panel = document.getElementById(`hub-panel-${target}`);
      if (panel) panel.classList.remove("hidden");

      if (target === "anime") {
        loadAnimeList();
        loadNotepad();
      } else if (target === "friends") {
        searchFriends("");
      }
    });
  });

  // Google Sign-In button
  const googleBtn = document.getElementById("btn-google-login");
  if (googleBtn) {
    googleBtn.addEventListener("click", async () => {
      try {
        const res = await fetch("/api/auth/google", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            demo_email: "sora.tanaka@gmail.com",
            demo_name: "sora_tanaka",
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.detail || "Google login failed");
        if (typeof setSessionUser === "function") {
          setSessionUser(data.user);
        } else {
          state.user = data.user;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.user));
        }
        document.getElementById("auth-modal")?.classList.add("hidden");
        showToast?.("Signed in with Google!", "success");
        refreshCommunityUI();
        redirectToFeed();
      } catch (err) {
        showToast?.(err.message, "error");
      }
    });
  }

  // Story feed filter
  document.querySelectorAll(".feed-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".feed-filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFeedFilter = btn.dataset.feedFilter || "all";
      loadStoryFeed();
    });
  });

  // Story post form
  const postForm = document.getElementById("story-post-form");
  const imageFileInput = document.getElementById("story-post-image-file");
  if (imageFileInput) {
    imageFileInput.addEventListener("change", async () => {
      const file = imageFileInput.files?.[0];
      if (!file || !state?.user?.token) return;
      const fd = new FormData();
      fd.append("file", file);
      try {
        const res = await fetch("/api/upload_image", {
          method: "POST",
          headers: { Authorization: `Bearer ${state.user.token}` },
          body: fd,
        });
        const data = await res.json();
        if (res.ok && data.image_url) {
          document.getElementById("story-post-image-url").value = data.image_url;
          showToast?.("Image uploaded!", "sparkles");
        }
      } catch {
        showToast?.("Image upload failed.", "error");
      }
    });
  }

  if (postForm) {
    postForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!state?.user?.token) {
        showToast?.("Please sign in first to post a story.", "error");
        return;
      }
      const content = document.getElementById("story-post-input").value.trim();
      const mood = document.getElementById("story-post-mood").value;
      const anime_tag = document.getElementById("story-post-tag").value.trim();
      const sticker = document.getElementById("story-post-sticker")?.value || "";
      const image_url = document.getElementById("story-post-image-url")?.value.trim() || "";
      if (!content) return;
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ content, mood, anime_tag, sticker: sticker || null, image_url: image_url || null }),
      });
      if (res.ok) {
        document.getElementById("story-post-input").value = "";
        document.getElementById("story-post-tag").value = "";
        if (document.getElementById("story-post-sticker")) document.getElementById("story-post-sticker").value = "";
        if (document.getElementById("story-post-image-url")) document.getElementById("story-post-image-url").value = "";
        loadStoryFeed();
      }
    });
  }

  // Avatar studio live preview & save
  const avFields = ["av-base", "av-eyes", "av-mouth", "av-accessory", "av-body-color", "av-bg-color"];
  const readAvatarForm = () => ({
    base: document.getElementById("av-base")?.value || "cat",
    eyes: document.getElementById("av-eyes")?.value || "sparkle",
    mouth: document.getElementById("av-mouth")?.value || "happy",
    accessory: document.getElementById("av-accessory")?.value || "none",
    bodyColor: document.getElementById("av-body-color")?.value || "#f3d36b",
    bgColor: document.getElementById("av-bg-color")?.value || "#fef3c7",
  });
  const updateAvatarPreview = () => {
    const slot = document.getElementById("avatar-live-preview");
    if (slot) slot.innerHTML = renderCuteAvatarSVG(readAvatarForm(), 160);
  };
  avFields.forEach((id) => {
    document.getElementById(id)?.addEventListener("input", updateAvatarPreview);
    document.getElementById(id)?.addEventListener("change", updateAvatarPreview);
  });
  updateAvatarPreview();

  document.getElementById("btn-save-avatar")?.addEventListener("click", async () => {
    if (!state?.user?.token) {
      showToast?.("Please sign in to save your cute avatar.", "error");
      return;
    }
    const cfg = readAvatarForm();
    const res = await fetch("/api/profile/avatar", {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(cfg),
    });
    const data = await res.json();
    if (res.ok) {
      state.user = data.user;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data.user));
      showToast?.("Cute avatar saved!", "success");
      refreshCommunityUI();
      loadStoryFeed();
    }
  });

  // Anime List add
  document.getElementById("anime-add-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!state?.user?.token) {
      showToast?.("Please sign in to manage your anime list.", "error");
      return;
    }
    const payload = {
      title: document.getElementById("anime-title-input").value.trim(),
      status: document.getElementById("anime-status-input").value,
      episodes_watched: Number(document.getElementById("anime-eps-input").value || 0),
      total_episodes: Number(document.getElementById("anime-total-input").value || 12),
      score: Number(document.getElementById("anime-score-input").value || 8),
    };
    const res = await fetch("/api/anime-list", {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      document.getElementById("anime-title-input").value = "";
      loadAnimeList();
    }
  });

  // Notepad save
  document.getElementById("btn-save-notepad")?.addEventListener("click", async () => {
    if (!state?.user?.token) {
      showToast?.("Please sign in to save your notepad.", "error");
      return;
    }
    const content = document.getElementById("kawaii-notepad").value;
    const res = await fetch("/api/notepad", {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify({ content }),
    });
    if (res.ok) showToast?.("Notepad saved!", "success");
  });

  // Friend search
  document.getElementById("friend-search-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("friend-search-input").value.trim();
    searchFriends(q);
  });

  refreshCommunityUI();
  loadStoryFeed();
}

function refreshCommunityUI() {
  const composerAvatar = document.getElementById("composer-avatar-slot");
  const composerHint = document.getElementById("composer-user-hint");
  const cfg = state?.user?.avatar_config || getDefaultAvatarConfig();
  if (composerAvatar) composerAvatar.innerHTML = renderCuteAvatarSVG(cfg, 44);
  if (composerHint) {
    composerHint.textContent = state?.user
      ? `Posting as @${state.user.handle}`
      : "Sign in to post a story to the island feed";
  }
}

async function loadStoryFeed() {
  const list = document.getElementById("story-feed-list");
  if (!list) return;
  try {
    const res = await fetch(`/api/posts?filter=${encodeURIComponent(currentFeedFilter)}`, {
      headers: state?.user?.token ? { Authorization: `Bearer ${state.user.token}` } : {},
    });
    const data = await res.json();
    const posts = data.posts || [];
    if (!posts.length) {
      list.innerHTML = `<div class="hub-card"><p class="muted-text">No stories here yet. Be the first to share what's on your mind!</p></div>`;
      return;
    }
    const myEmail = state?.user?.email;
    list.innerHTML = posts
      .map((p) => {
        const liked = myEmail && (p.likes || []).includes(myEmail);
        const bookmarked = myEmail && (p.bookmarks || []).includes(myEmail);
        const comments = p.comments || [];
        return `<article class="story-card">
          <div class="story-card-top">
            <div class="story-author">
              ${renderCuteAvatarSVG(p.author_avatar_config, 40)}
              <div>
                <button type="button" class="story-author-btn" data-view-profile="${p.author_handle}" style="background:none;border:none;color:inherit;font-weight:800;cursor:pointer;padding:0">@${p.author_handle}</button>
                <span class="story-meta"> · ${p.mood || "happy"}</span>
              </div>
            </div>
            <div style="display:flex;gap:0.35rem;align-items:center">
              ${p.sticker ? `<span class="story-sticker-badge">${p.sticker}</span>` : ""}
              ${p.anime_tag ? `<span class="story-tag">#${p.anime_tag}</span>` : ""}
            </div>
          </div>
          <p class="story-content">${p.content}</p>
          ${p.image_url ? `<img src="${p.image_url}" alt="Story attachment" class="story-image" loading="lazy" />` : ""}
          <div style="display:flex;gap:0.5rem;align-items:center;margin-top:0.6rem">
            <button type="button" class="story-like-btn ${liked ? "liked" : ""}" data-like-post="${p.id}">
              ♥ <span>${(p.likes || []).length}</span>
            </button>
            <button type="button" class="story-like-btn" data-toggle-comments="${p.id}">
              💬 <span>${comments.length}</span>
            </button>
            <button type="button" class="story-like-btn ${bookmarked ? "liked" : ""}" data-bookmark-post="${p.id}">
              🔖 <span>${bookmarked ? "Saved" : "Save"}</span>
            </button>
          </div>
          <div class="story-comments-box hidden" id="comments-box-${p.id}">
            <div class="comments-list">
              ${comments.map((c) => `<div class="comment-item"><strong>@${c.author_handle}:</strong> ${c.content}</div>`).join("")}
            </div>
            <form class="comment-form" data-comment-form="${p.id}">
              <input type="text" placeholder="Write a kawaii reply..." maxlength="300" required />
              <button type="submit" class="island-btn island-btn-ghost">Send</button>
            </form>
          </div>
        </article>`;
      })
      .join("");

    list.querySelectorAll("[data-like-post]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!state?.user?.token) {
          showToast?.("Sign in to like posts.", "error");
          return;
        }
        const postId = btn.dataset.likePost;
        const r = await fetch(`/api/posts/${postId}/like`, { method: "POST", headers: getAuthHeaders() });
        if (r.ok) loadStoryFeed();
      });
    });

    list.querySelectorAll("[data-bookmark-post]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!state?.user?.token) {
          showToast?.("Sign in to save posts.", "error");
          return;
        }
        const postId = btn.dataset.bookmarkPost;
        const r = await fetch(`/api/posts/${postId}/bookmark`, { method: "POST", headers: getAuthHeaders() });
        if (r.ok) loadStoryFeed();
      });
    });

    list.querySelectorAll("[data-toggle-comments]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = document.getElementById(`comments-box-${btn.dataset.toggleComments}`);
        box?.classList.toggle("hidden");
      });
    });

    list.querySelectorAll("[data-comment-form]").forEach((form) => {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!state?.user?.token) {
          showToast?.("Sign in to comment.", "error");
          return;
        }
        const input = form.querySelector("input");
        const content = input?.value.trim();
        if (!content) return;
        const postId = form.dataset.commentForm;
        const r = await fetch(`/api/posts/${postId}/comments`, {
          method: "POST",
          headers: getAuthHeaders(),
          body: JSON.stringify({ content }),
        });
        if (r.ok) loadStoryFeed();
      });
    });

    list.querySelectorAll("[data-view-profile]").forEach((btn) => {
      btn.addEventListener("click", () => openPublicProfile(btn.dataset.viewProfile));
    });
  } catch {
    list.innerHTML = `<div class="hub-card"><p class="muted-text">Unable to load feed right now.</p></div>`;
  }
}

async function loadAnimeList() {
  const box = document.getElementById("anime-list-container");
  if (!box) return;
  if (!state?.user?.token) {
    box.innerHTML = `<p class="muted-text">Sign in to view and edit your anime list.</p>`;
    return;
  }
  const res = await fetch("/api/anime-list", { headers: getAuthHeaders() });
  const data = await res.json();
  const items = data.items || [];
  if (!items.length) {
    box.innerHTML = `<p class="muted-text">Your anime list is empty. Add your first title above!</p>`;
    return;
  }
  box.innerHTML = items
    .map(
      (item) => `<div class="anime-row">
        <div>
          <strong>${item.title}</strong>
          <span class="muted-text">${item.status} · Ep ${item.episodes_watched}/${item.total_episodes} · ★ ${item.score}/10</span>
        </div>
        <div class="anime-row-actions">
          <button type="button" class="island-btn island-btn-ghost" data-inc-ep="${item.id}" data-ep="${item.episodes_watched}">+1 Ep</button>
          <button type="button" class="island-btn island-btn-ghost" data-del-anime="${item.id}">✕</button>
        </div>
      </div>`
    )
    .join("");

  box.querySelectorAll("[data-inc-ep]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.incEp;
      const nextEp = Number(btn.dataset.ep || 0) + 1;
      await fetch(`/api/anime-list/${id}`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ episodes_watched: nextEp }),
      });
      loadAnimeList();
    });
  });

  box.querySelectorAll("[data-del-anime]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await fetch(`/api/anime-list/${btn.dataset.delAnime}`, { method: "DELETE", headers: getAuthHeaders() });
      loadAnimeList();
    });
  });
}

async function loadNotepad() {
  const pad = document.getElementById("kawaii-notepad");
  if (!pad || !state?.user?.token) return;
  const res = await fetch("/api/notepad", { headers: getAuthHeaders() });
  if (res.ok) {
    const data = await res.json();
    pad.value = data.content || "";
  }
}

async function searchFriends(q = "") {
  const box = document.getElementById("friend-results-list");
  if (!box) return;
  const res = await fetch(`/api/users/search?q=${encodeURIComponent(q)}`, {
    headers: state?.user?.token ? { Authorization: `Bearer ${state.user.token}` } : {},
  });
  const data = await res.json();
  const users = data.users || [];
  if (!users.length) {
    box.innerHTML = `<p class="muted-text">No readers found matching "${q}".</p>`;
    return;
  }
  box.innerHTML = users
    .map(
      (u) => `<div class="friend-card">
        <div class="friend-card-left">
          ${renderCuteAvatarSVG(u.avatar_config, 44)}
          <div>
            <strong>@${u.handle}</strong>
            <span class="muted-text">${u.favorite_genre} · ${u.followers_count} followers</span>
          </div>
        </div>
        <button type="button" class="island-btn ${u.is_following ? "island-btn-secondary" : "island-btn-yellow"}" data-follow-handle="${u.handle}">
          ${u.is_following ? "Following" : "Follow"}
        </button>
      </div>`
    )
    .join("");

  box.querySelectorAll("[data-follow-handle]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!state?.user?.token) {
        showToast?.("Sign in to follow friends.", "error");
        return;
      }
      const handle = btn.dataset.followHandle;
      const r = await fetch(`/api/users/${encodeURIComponent(handle)}/follow`, {
        method: "POST",
        headers: getAuthHeaders(),
      });
      if (r.ok) searchFriends(document.getElementById("friend-search-input")?.value.trim() || "");
    });
  });
}

document.addEventListener("DOMContentLoaded", initCommunityHub);

/* ============================================================================
   10. Feed Redirect, Hamburger Sidebar & Profile Settings Menu
   ============================================================================ */
function activateHubTab(tabName) {
  document.querySelectorAll(".hub-tab").forEach((t) => {
    const isTarget = t.dataset.hubTab === tabName;
    t.classList.toggle("active", isTarget);
    t.setAttribute("aria-selected", String(isTarget));
  });
  document.querySelectorAll(".hub-panel").forEach((p) => {
    p.classList.toggle("hidden", p.id !== `hub-panel-${tabName}`);
  });
  document.querySelectorAll("[data-sidebar-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.sidebarTab === tabName);
  });
}

function redirectToFeed() {
  activateHubTab("feed");
  if (typeof loadStoryFeed === "function") {
    loadStoryFeed();
  }
  const hub = document.getElementById("community-hub");
  if (hub) {
    hub.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function openSettingsModal() {
  if (!state.user) return;
  const modal = document.getElementById("settings-modal");
  const handleInput = document.getElementById("settings-handle");
  const genreSelect = document.getElementById("settings-genre");
  const statusBox = document.getElementById("settings-membership-status");

  if (handleInput) handleInput.value = state.user.handle || "";
  if (genreSelect) genreSelect.value = state.user.favorite_genre || "Cyber-Noir";
  if (statusBox) {
    statusBox.textContent = state.user.is_member
      ? `Studio Club Pass: Active ($0.99/mo via ${state.user.card_network || "Google Pay"})`
      : "Studio Club Pass: Free Reader Tier";
  }
  modal?.classList.remove("hidden");
}

function initSidebarAndSettings() {
  const hamburgerBtn = document.getElementById("btn-hamburger-menu");
  const closeSidebarBtn = document.getElementById("btn-close-sidebar");
  const sidebar = document.getElementById("island-sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");

  const setSidebarOpen = (open) => {
    sidebar?.classList.toggle("open", open);
    backdrop?.classList.toggle("hidden", !open);
    hamburgerBtn?.setAttribute("aria-expanded", String(open));
    sidebar?.setAttribute("aria-hidden", String(!open));
  };

  hamburgerBtn?.addEventListener("click", () => setSidebarOpen(true));
  closeSidebarBtn?.addEventListener("click", () => setSidebarOpen(false));
  backdrop?.addEventListener("click", () => setSidebarOpen(false));

  document.querySelectorAll("[data-sidebar-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.sidebarTab;
      setSidebarOpen(false);
      activateHubTab(tab);
      if (tab === "feed" && typeof loadStoryFeed === "function") loadStoryFeed();
      if (tab === "anime" && typeof loadAnimeList === "function") loadAnimeList();
      if (tab === "friends" && typeof loadFriendsDirectory === "function") loadFriendsDirectory();
      document.getElementById("community-hub")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll("[data-sidebar-section]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sectionId = btn.dataset.sidebarSection;
      setSidebarOpen(false);
      const section = document.getElementById(sectionId);
      section?.classList.add("show-section");
      section?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Close profile dropdown when clicking outside
  document.addEventListener("click", () => {
    const dropdown = document.getElementById("profile-dropdown");
    const trigger = document.getElementById("btn-profile-menu");
    if (dropdown && !dropdown.classList.contains("hidden")) {
      dropdown.classList.add("hidden");
      trigger?.setAttribute("aria-expanded", "false");
    }
  });

  // Settings modal close & submit
  const settingsModal = document.getElementById("settings-modal");
  document.getElementById("settings-modal-close")?.addEventListener("click", () => {
    settingsModal?.classList.add("hidden");
  });
  settingsModal?.addEventListener("click", (e) => {
    if (e.target === settingsModal) settingsModal.classList.add("hidden");
  });

  document.getElementById("settings-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!state.user) return;
    const newHandle = document.getElementById("settings-handle").value.trim();
    const newGenre = document.getElementById("settings-genre").value;
    if (newHandle) state.user.handle = newHandle;
    state.user.favorite_genre = newGenre;
    saveSession(state.user);
    renderAuthUI();
    settingsModal?.classList.add("hidden");
    showToast("Profile settings updated!", "sparkles");
  });

  if (state.user) {
    activateHubTab("feed");
  }
}

document.addEventListener("DOMContentLoaded", initSidebarAndSettings);

/* ============================================================================
   11. Pastel Theme Engine & Public Profile Modal
   ============================================================================ */
function applyTheme(themeName) {
  const theme = themeName || "sakura";
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("kurokiiro_theme", theme);
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeChoice === theme);
  });
}

async function openPublicProfile(handle) {
  const modal = document.getElementById("public-profile-modal");
  const content = document.getElementById("public-profile-content");
  if (!modal || !content) return;
  modal.classList.remove("hidden");
  content.innerHTML = `<p class="muted-text">Loading @${handle}...</p>`;
  try {
    const res = await fetch(`/api/users/${encodeURIComponent(handle)}/profile`, {
      headers: state?.user?.token ? { Authorization: `Bearer ${state.user.token}` } : {},
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || "Profile not found");
    const p = data.profile;
    content.innerHTML = `
      <div style="display:flex;align-items:center;gap:0.85rem;margin-bottom:0.85rem">
        ${renderCuteAvatarSVG(p.avatar_config, 56)}
        <div>
          <h2 id="public-profile-title" style="margin:0">@${p.handle}</h2>
          <p class="muted-text" style="margin:0.15rem 0 0">${p.favorite_genre} · ${p.followers_count} followers · ${p.posts_count} posts</p>
        </div>
      </div>
      <p style="margin-bottom:0.85rem">${p.bio}</p>
      ${state?.user && state.user.handle !== p.handle ? `<button type="button" class="island-btn island-btn-primary" id="btn-profile-follow">${p.is_following ? "Following ✓" : "+ Follow"}</button>` : ""}
    `;
    document.getElementById("btn-profile-follow")?.addEventListener("click", async () => {
      const r = await fetch(`/api/users/${encodeURIComponent(p.handle)}/follow`, {
        method: "POST",
        headers: getAuthHeaders(),
      });
      if (r.ok) openPublicProfile(p.handle);
    });
  } catch (err) {
    content.innerHTML = `<p class="muted-text">${err.message}</p>`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = state?.user?.theme || localStorage.getItem("kurokiiro_theme") || (state?.user ? "sakura" : "midnight");
  applyTheme(savedTheme);

  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const theme = btn.dataset.themeChoice;
      applyTheme(theme);
      if (state?.user?.token) {
        state.user.theme = theme;
        saveSession(state.user);
        await fetch("/api/profile/theme", {
          method: "PUT",
          headers: getAuthHeaders(),
          body: JSON.stringify({ theme }),
        }).catch(() => {});
      }
      showToast(`Theme switched to ${btn.textContent.trim()}!`, "sparkles");
    });
  });

  const pubModal = document.getElementById("public-profile-modal");
  document.getElementById("public-profile-close")?.addEventListener("click", () => pubModal?.classList.add("hidden"));
  pubModal?.addEventListener("click", (e) => {
    if (e.target === pubModal) pubModal.classList.add("hidden");
  });
});
