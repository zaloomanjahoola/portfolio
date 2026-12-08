/* The Cartridge Wall: shelf data, the pull interaction, and EN/FA switching. */

const SHELVES = [
  {
    id: "itch",
    shellImg: "itch",
    name: "itch.io",
    shell: "var(--itch)",
    model: { en: "Free, with donations", fa: "رایگان، با امکان حمایت مالی" },
    games: [
      { id: "kings-gambit", title: "King's Gambit", img: "kings-gambit", status: "live", genre: "puzzle",
        blurb: { en: "A chess puzzle against monsters that announce every move.",
                 fa: "پازل شطرنج در برابر هیولاهایی که هر حرکتشان را از قبل اعلام می‌کنند." } },
      { id: "bullets", title: "Bullets", img: "bullets", status: "live", genre: "puzzle",
        blurb: { en: "Every human is armed. The last one standing wins. A turn-based puzzle in 100 levels.",
                 fa: "همه مسلح‌اند و آخرین نفری که سرپا بماند برنده است. پازلی نوبتی در ۱۰۰ مرحله." } },
      { id: "buy-the-way", title: "Buy the Way", img: "buy-the-way", status: "live", genre: "simulation",
        blurb: { en: "You own the market. You sell nothing. You take 25% and decide where everyone stands in line.",
                 fa: "بازار مال شماست. چیزی نمی‌فروشید؛ ۲۵ درصد سهم می‌گیرید و تعیین می‌کنید چه کسی کجای صف بایستد." } },
      { id: "sprout", title: "Sprout & Survive", img: "sprout-and-survive", status: "demo", genre: "survival",
        blurb: { en: "A survival game with a demo you can play right in the browser.",
                 fa: "یک بازی بقا که دموی آن را می‌شود همین حالا در مرورگر بازی کرد." } },
      { id: "vengeful-god", title: "Vengeful God Strategy", img: "vengeful-god-strategy", status: "demo", genre: "strategy",
        blurb: { en: "Raise a kingdom, train knights, and defend your castle against relentless goblin waves and giant bosses. The free demo asks you to survive 10 waves.",
                 fa: "پادشاهی بساز، شوالیه تربیت کن و از قلعه‌ات در برابر موج‌های بی‌امان گابلین‌ها و غول‌های عظیم دفاع کن. در دموی رایگان باید ۱۰ موج دوام بیاوری." } },
      { id: "the-seal", title: "The Seal", img: "the-seal", status: "live", genre: "puzzle", alsoOn: "CrazyGames",
        blurb: { en: "Turn the stones until every seam agrees. Every turn costs life you cannot get back.",
                 fa: "سنگ‌ها را بچرخان تا همه‌ی درزها با هم جور شوند. هر چرخش جانی می‌گیرد که دیگر برنمی‌گردد." } },
    ],
  },
  {
    id: "crazy",
    shellImg: "crazygames",
    name: "CrazyGames",
    shell: "var(--crazy)",
    model: { en: "Free, with ads", fa: "رایگان، با تبلیغات" },
    games: [
      { id: "run-out-fast", title: "Run Out Fast", img: "run-out-fast", status: "live", genre: "racing",
        blurb: { en: "A racing game, free to play with ads on CrazyGames.",
                 fa: "یک بازی مسابقه‌ای، رایگان و با تبلیغات در CrazyGames." } },
      { id: "the-seal-cg", video: "the-seal", title: "The Seal", img: "the-seal", status: "live", genre: "puzzle", alsoOn: "itch.io",
        blurb: { en: "Turn the stones until every seam agrees. Every turn costs life you cannot get back.",
                 fa: "سنگ‌ها را بچرخان تا همه‌ی درزها با هم جور شوند. هر چرخش جانی می‌گیرد که دیگر برنمی‌گردد." } },
    ],
  },
  {
    id: "roblox-beta",
    shellImg: "roblox",
    name: "Roblox",
    shell: "var(--roblox)",
    model: { en: "In-app purchases, published with a partner publisher", fa: "پرداخت درون‌برنامه‌ای، با همکاری یک ناشر" },
    games: [
      { id: "keyboard-battles", title: "Keyboard Battles", img: "keyboard-battles", status: "beta", square: true,
        blurb: { en: "Out in beta on Roblox with in-app purchases, released with the help of a publisher.",
                 fa: "نسخه‌ی بتا روی روبلاکس با پرداخت درون‌برنامه‌ای، منتشرشده با کمک یک ناشر." } },
      { id: "garden", title: "Don't Steal My Garden", img: "dont-steal-my-garden", status: "beta", square: true,
        blurb: { en: "Out in beta on Roblox with in-app purchases, released with the help of a publisher.",
                 fa: "نسخه‌ی بتا روی روبلاکس با پرداخت درون‌برنامه‌ای، منتشرشده با کمک یک ناشر." } },
    ],
  },
  {
    id: "roblox-wip",
    shellImg: "roblox",
    name: "Roblox",
    shell: "var(--roblox)",
    model: { en: "In closed playtests, with in-app purchases", fa: "در تست بسته، با پرداخت درون‌برنامه‌ای" },
    games: ["Fruit Heist", "Dragon's Tribute", "Ride Along", "Jump n Kick", "Clean A Pet"].map((title) => ({
      id: title.toLowerCase().replace(/[^a-z]+/g, "-"),
      title,
      img: title.toLowerCase().replace(/'/g, "").replace(/[^a-z]+/g, "-"),
      status: "playtest",
      square: true,
      blurb: { en: "In development for Roblox and open to playtesters only.",
               fa: "در حال ساخت برای روبلاکس؛ فعلاً فقط برای تست‌کننده‌ها باز است." },
    })),
  },
  {
    id: "appstore",
    shellImg: "appstore",
    name: "App Store",
    shell: "var(--apple)",
    model: { en: "Patented app with in-app purchases, built with a US partner", fa: "اپ ثبت‌اختراع‌شده با پرداخت درون‌برنامه‌ای، با شریک تجاری آمریکایی" },
    games: [
      { id: "screen-time-nanny", title: "Screen Time Nanny", img: "screen-time-nanny-icon", status: "live", genre: "app", icon: true,
        fullTitle: "Screen Time Nanny: Kids Earn",
        blurb: { en: "A gamified app for parents: chore chart, rewards and screen-time limits. Patented, with in-app purchases, made with an American business partner.",
                 fa: "اپی بازی‌گونه برای والدین: جدول کارهای خانه، پاداش و محدودیت زمان صفحه. ثبت‌اختراع‌شده، با پرداخت درون‌برنامه‌ای و ساخته‌شده با یک شریک تجاری آمریکایی." } },
    ],
  },
];

const STATUS = {
  live: { en: "Live", fa: "منتشرشده" },
  demo: { en: "Demo", fa: "دمو" },
  beta: { en: "Beta", fa: "بتا" },
  playtest: { en: "Playtest", fa: "تست بسته" },
};

const GENRE = {
  puzzle: { en: "Puzzle", fa: "پازل" },
  simulation: { en: "Simulation", fa: "شبیه‌سازی" },
  survival: { en: "Survival", fa: "بقا" },
  strategy: { en: "Strategy", fa: "استراتژی" },
  racing: { en: "Racing", fa: "مسابقه‌ای" },
  app: { en: "Gamified parenting app", fa: "اپ بازی‌گونه برای والدین" },
};

const UI = {
  en: {
    "skip": "Skip to the games",
    "name": "Parsa Yahooie",
    "nav.wall": "The wall", "nav.boxes": "Big boxes", "nav.studio": "Studio", "nav.contact": "Contact",
    "role": "Game studio lead · Creative Alchemist & Salad Games",
    "pitch": "Five of us make games for every shelf: browser, Roblox, mobile, and next, Steam. I'm looking for publishers and investors who want to build with us.",
    "cta.email": "Email me", "cta.wall": "Browse the wall",
    "house.label": "Studio labels",
    "wall.title": "The wall",
    "wall.intro": "Every game we've put on a storefront, hung where it lives. Pull one out to watch it play and read the back of the box.",
    "boxes.title": "Big boxes",
    "boxes.intro": "The bigger projects. Two are headed for Steam, two were built to teach.",
    "wd.meta": "Story-mode RTS · Work in progress",
    "wd.blurb": "A story-driven strategy game of fire and darkness, told by a Naqqal before his painted canvas. Our work-in-progress masterpiece from the Book of Kings.",
    "wd.ask": "Looking for investors",
    "ptl.meta": "Story-mode survival · Premium",
    "ptl.blurb": "One Commander. One room on a ledge. Something in the dark that will not stop calling.",
    "ptl.ask": "Finished, waiting to publish on Steam",
    "sbl.title": "School but lovely",
    "sbl.meta": "Metaverse prototype · Education",
    "sbl.blurb": "A metaverse prototype for Iranian students, a Hogwarts of science. Walk the great hall into the physics lab, math studio or chemistry lab and learn by playing with the experiments.",
    "sbl.ask": "Prototype",
    "fiqh.title": "Fiqh of business",
    "fiqh.meta": "Educational game · Free",
    "fiqh.blurb": "A free game that teaches the fiqh of trade. Sit at a bazaar counter, weigh goods on the scales, check contracts against the ledger and stamp your ruling.",
    "fiqh.ask": "Free to play",
    "studio.title": "The studio",
    "receipt.title": "Studio inventory",
    "r1.q": "5", "r1.t": "Game dev veterans", "r1.d": "Different specialties. Still growing.",
    "r2.q": "2", "r2.t": "Publishers", "r2.d": "Experienced partners. Looking for more.",
    "r3.q": "14+", "r3.t": "Titles in progress", "r3.d": "Concepts, prototypes and MVPs waiting for more human work.",
    "r4.q": "12", "r4.t": "Internal tools & skills", "r4.d": "We build anything with AI.",
    "receipt.foot": "Thanks for browsing. Come say hello.",
    "wanted.title": "What I'm looking for",
    "w1.t": "Steam", "w1.d": "Help taking a run-up at Steam for our premium games.",
    "w2.t": "Investors", "w2.d": "For The White Demon, our Shahnameh story-mode RTS.",
    "w3.t": "Publishers", "w3.d": "We work with two experienced publishers. We'd like more :)",
    "contact.title": "Let's talk",
    "contact.lead": "Publishing, investment, a Steam partnership, or just a good idea. Write to me.",
    "contact.telegram": "Telegram @ParsaYahooie",
    "contact.whatsapp": "Also @ParsaYahooie on WhatsApp",
    "contact.search": "Or search my name on",
    // generated UI
    "spec.genre": "Genre", "spec.store": "Storefront", "spec.model": "Model", "spec.status": "Status", "spec.also": "Also on",
    "games": (n) => `${n} ${n === 1 ? "game" : "games"}`,
    "pull": (t) => `${t}: watch and read more`,
    "close": "Close",
    "video.soon": "Gameplay video coming soon",
    "video.label": (t) => `${t} gameplay video`,
    "langBtn": "فارسی", "langLabel": "نمایش به فارسی",
    "title": "Parsa Yahooie · Games for every shelf",
  },
  fa: {
    "skip": "رفتن به بازی‌ها",
    "name": "پارسا یاهویی",
    "nav.wall": "دیوار", "nav.boxes": "جعبه‌های بزرگ", "nav.studio": "استودیو", "nav.contact": "تماس",
    "role": "سرپرست استودیوی بازی‌سازی · Creative Alchemist و Salad Games",
    "pitch": "ما پنج نفریم و برای هر قفسه‌ای بازی می‌سازیم: مرورگر، روبلاکس، موبایل، و قدم بعدی، استیم. دنبال ناشر و سرمایه‌گذاری هستم که بخواهد با ما بسازد.",
    "cta.email": "ایمیل بزنید", "cta.wall": "دیدن دیوار",
    "house.label": "برندهای استودیو",
    "wall.title": "دیوار بازی‌ها",
    "wall.intro": "هر بازی‌ای که روی یک فروشگاه منتشر کرده‌ایم، همان‌جا که زندگی می‌کند آویزان شده. یکی را بیرون بکشید تا ویدیویش را ببینید و پشت جعبه‌اش را بخوانید.",
    "boxes.title": "جعبه‌های بزرگ",
    "boxes.intro": "پروژه‌های بزرگ‌تر. دوتا در راه استیم‌اند و دوتا برای آموزش ساخته شده‌اند.",
    "wd.meta": "استراتژی بی‌درنگ داستانی · در حال ساخت",
    "wd.blurb": "استراتژی‌ای داستان‌محور از آتش و تاریکی که نقالی پیش پرده‌ی نقاشی‌اش روایت می‌کند. شاهکار در حال ساخت ما بر پایه‌ی شاهنامه.",
    "wd.ask": "به دنبال سرمایه‌گذار",
    "ptl.meta": "بقای داستانی · پریمیوم",
    "ptl.blurb": "یک فرمانده، یک اتاق روی لبه‌ی پرتگاه، و چیزی در تاریکی که از صدا زدن دست برنمی‌دارد.",
    "ptl.ask": "تمام‌شده، در انتظار انتشار در استیم",
    "sbl.title": "مدرسه، ولی دوست‌داشتنی",
    "sbl.meta": "نمونه‌ی اولیه‌ی متاورس · آموزشی",
    "sbl.blurb": "نمونه‌ی اولیه‌ی یک متاورس برای دانش‌آموزان ایرانی؛ هاگوارتزِ علم. از تالار اصلی وارد آزمایشگاه فیزیک، استودیوی ریاضی یا آزمایشگاه شیمی شوید و با آزمایش‌ها بازی کنید و یاد بگیرید.",
    "sbl.ask": "نمونه‌ی اولیه",
    "fiqh.title": "فقه تجارت",
    "fiqh.meta": "بازی آموزشی · رایگان",
    "fiqh.blurb": "بازی‌ای رایگان برای آموزش فقه تجارت. پشت پیشخوان بازار بنشینید، کالا را با ترازو وزن کنید، سند را با دفتر احکام مقایسه کنید و حکمتان را مهر بزنید.",
    "fiqh.ask": "رایگان",
    "studio.title": "استودیو",
    "receipt.title": "موجودی استودیو",
    "r1.q": "۵", "r1.t": "کهنه‌کار بازی‌سازی", "r1.d": "با تخصص‌های مختلف. و در حال گسترش.",
    "r2.q": "۲", "r2.t": "ناشر", "r2.d": "شریک‌های باتجربه. دنبال بیشتر هستیم.",
    "r3.q": "+۱۴", "r3.t": "عنوان در حال ساخت", "r3.d": "ایده، نمونه‌ی اولیه و MVP که منتظر کار انسانی بیشترند.",
    "r4.q": "۱۲", "r4.t": "ابزار و مهارت داخلی", "r4.d": "با هوش مصنوعی هر چیزی می‌سازیم.",
    "receipt.foot": "ممنون که سر زدید. بیایید سلامی بکنیم.",
    "wanted.title": "دنبال چه هستم",
    "w1.t": "استیم", "w1.d": "کمک برای ورود بازی‌های پریمیوممان به استیم.",
    "w2.t": "سرمایه‌گذار", "w2.d": "برای «دیو سپید»، استراتژی داستانی ما بر پایه‌ی شاهنامه.",
    "w3.t": "ناشر", "w3.d": "با دو ناشر باتجربه کار می‌کنیم. باز هم دوست داریم :)",
    "contact.title": "بیایید صحبت کنیم",
    "contact.lead": "انتشار، سرمایه‌گذاری، همکاری برای استیم، یا فقط یک ایده‌ی خوب. برایم بنویسید.",
    "contact.telegram": "تلگرام ‎@ParsaYahooie",
    "contact.whatsapp": "در واتس‌اپ هم ‎@ParsaYahooie",
    "contact.search": "یا اسمم را جست‌وجو کنید در",
    "spec.genre": "ژانر", "spec.store": "فروشگاه", "spec.model": "مدل درآمد", "spec.status": "وضعیت", "spec.also": "همچنین در",
    "games": (n) => `${toFa(n)} بازی`,
    "pull": (t) => `${t}: تماشا و جزئیات بیشتر`,
    "close": "بستن",
    "video.soon": "ویدیوی گیم‌پلی به‌زودی",
    "video.label": (t) => `ویدیوی گیم‌پلی ${t}`,
    "langBtn": "English", "langLabel": "Show in English",
    "title": "پارسا یاهویی · بازی برای هر قفسه",
  },
};

function toFa(n) {
  return String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
}

let lang = "en";
const t = (key, ...args) => {
  const v = UI[lang][key] ?? UI.en[key];
  return typeof v === "function" ? v(...args) : v;
};
const pick = (obj) => (obj ? obj[lang] ?? obj.en : "");

/* ---------- Rendering ---------- */

const shelvesEl = document.querySelector("[data-shelves]");
const dialog = document.querySelector("[data-player]");
let openId = null;

// Videos: drop files into assets/video/ named <video id>.mp4 (optionally .webm too).
// The video id is the game's `video` field, or its `id` when that's missing.
const videoId = (g) => g.video || g.id;

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k === "style") node.setAttribute("style", v);
    else node.setAttribute(k, v);
  }
  for (const c of [].concat(children)) if (c) node.append(c);
  return node;
}

function findGame(id) {
  for (const shelf of SHELVES) {
    const game = shelf.games.find((g) => g.id === id);
    if (game) return { shelf, game };
  }
  return null;
}

function renderShelves() {
  shelvesEl.textContent = "";
  for (const shelf of SHELVES) {
    const list = el("ul", { class: "carts" });
    for (const g of shelf.games) {
      const cart = el("button", {
        class: "cart" + (openId === g.id ? " is-pulled" : ""),
        type: "button",
        style: `--shell:${shelf.shell};--shell-img:url("assets/img/shells/shell-${shelf.shellImg}.webp")`,
        "aria-haspopup": "dialog",
        "aria-label": t("pull", g.title),
        "data-game": g.id,
      }, [
        el("span", { class: "stamp stamp--" + g.status, text: pick(STATUS[g.status]), "aria-hidden": "true" }),
        el("span", { class: "cart-label" }, [
          el("img", {
            src: `assets/img/${g.img}.webp`, alt: "", loading: "lazy", decoding: "async",
            style: g.icon ? "object-fit:contain;background:#e8f7f5" : null,
          }),
          el("span", { class: "cart-title", lang: "en", text: g.title }),
        ]),
        el("span", { class: "cart-play", "aria-hidden": "true" }),
      ]);
      list.append(el("li", { class: "slot" }, cart));
    }

    const rail = el("div", { class: "rail" }, [
      el("span", { class: "ticket" }, [
        el("span", { class: "ticket-swatch", "aria-hidden": "true" }),
        el("span", { class: "ticket-name", lang: "en", text: shelf.name }),
      ]),
      el("span", { class: "rail-model", text: pick(shelf.model) }),
      el("span", { class: "rail-count", text: t("games", shelf.games.length) }),
    ]);

    shelvesEl.append(el("section", {
      class: "shelf",
      style: `--shell:${shelf.shell}`,
      "aria-label": `${shelf.name}: ${pick(shelf.model)}`,
    }, [el("div", { class: "shelf-row" }, list), rail]));
  }
}

/* ---------- Player popup: video on top, back of the box underneath ---------- */

function fillPlayer(shelf, g) {
  const vid = videoId(g);
  const poster = `assets/img/${g.img}.webp`;

  const screen = el("div", { class: "player-screen" + (g.icon ? " is-icon" : "") });
  const video = el("video", {
    class: "player-video",
    controls: "", playsinline: "", muted: "", autoplay: "", loop: "",
    preload: "metadata", poster,
    "aria-label": t("video.label", g.title),
  }, [
    el("source", { src: `assets/video/${vid}.webm`, type: "video/webm" }),
    el("source", { src: `assets/video/${vid}.mp4`, type: "video/mp4" }),
  ]);
  video.muted = true;
  const soon = el("div", { class: "player-soon" }, [
    el("img", { src: poster, alt: `${g.title} artwork`, decoding: "async" }),
    el("span", { class: "player-soon-tag", text: t("video.soon") }),
  ]);
  // the last <source> failing means there is no video yet: show the cover instead
  video.lastElementChild.addEventListener("error", () => screen.classList.add("no-video"));
  screen.append(video, soon);

  const spec = el("dl", { class: "spec" });
  const row = (k, v, isLatin) => spec.append(el("dt", { text: t(k) }), el("dd", { text: v, lang: isLatin ? "en" : null }));
  if (g.genre) row("spec.genre", pick(GENRE[g.genre]));
  row("spec.store", shelf.name, true);
  row("spec.model", pick(shelf.model));
  row("spec.status", pick(STATUS[g.status]));
  if (g.alsoOn) row("spec.also", g.alsoOn, true);

  const details = el("div", { class: "player-details", style: `--shell:${shelf.shell}` }, [
    el("div", { class: "player-copy" }, [
      el("h2", { id: "player-title", lang: "en", text: g.fullTitle || g.title }),
      el("p", { text: pick(g.blurb) }),
    ]),
    spec,
  ]);

  const body = dialog.querySelector("[data-player-body]");
  body.textContent = "";
  body.append(screen, details);
  dialog.querySelector("[data-player-close]").setAttribute("aria-label", t("close"));
}

function openPlayer(id) {
  const found = findGame(id);
  if (!found) return;
  openId = id;
  shelvesEl.querySelectorAll(".cart.is-pulled").forEach((c) => c.classList.remove("is-pulled"));
  shelvesEl.querySelector(`.cart[data-game="${id}"]`)?.classList.add("is-pulled");
  fillPlayer(found.shelf, found.game);
  if (!dialog.open) dialog.showModal();
  document.documentElement.classList.add("has-player");
}

function stopVideo() {
  const v = dialog.querySelector("video");
  if (v) { v.pause(); v.removeAttribute("src"); v.querySelectorAll("source").forEach((s) => s.remove()); v.load(); }
}

dialog.addEventListener("close", () => {
  stopVideo();
  const btn = openId && shelvesEl.querySelector(`.cart[data-game="${openId}"]`);
  openId = null;
  document.documentElement.classList.remove("has-player");
  if (btn) { btn.classList.remove("is-pulled"); btn.focus(); }
});
dialog.querySelector("[data-player-close]").addEventListener("click", () => dialog.close());
// click on the dimmed backdrop closes
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

shelvesEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".cart");
  if (btn) openPlayer(btn.dataset.game);
});

/* ---------- Language ---------- */

function applyLang(next, persist) {
  lang = next;
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === "fa" ? "rtl" : "ltr";
  document.title = t("title");

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const v = t(node.dataset.i18n);
    if (typeof v === "string") node.textContent = v;
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((node) => {
    const [attr, key] = node.dataset.i18nAttr.split(":");
    node.setAttribute(attr, t(key));
  });

  const toggle = document.querySelector("[data-lang-toggle]");
  toggle.textContent = t("langBtn");
  toggle.setAttribute("aria-label", t("langLabel"));
  toggle.lang = lang === "fa" ? "en" : "fa";

  renderShelves();
  if (openId && dialog.open) { const f = findGame(openId); fillPlayer(f.shelf, f.game); }
  if (persist) {
    try { localStorage.setItem("lang", lang); } catch (_) { /* private mode */ }
    const url = new URL(location.href);
    if (lang === "fa") url.searchParams.set("lang", "fa"); else url.searchParams.delete("lang");
    history.replaceState(null, "", url);
  }
}

document.querySelector("[data-lang-toggle]").addEventListener("click", () => applyLang(lang === "fa" ? "en" : "fa", true));

const fromUrl = new URLSearchParams(location.search).get("lang");
let stored = null;
try { stored = localStorage.getItem("lang"); } catch (_) { /* ignore */ }
applyLang(fromUrl === "fa" || fromUrl === "en" ? fromUrl : stored === "fa" ? "fa" : "en", false);
