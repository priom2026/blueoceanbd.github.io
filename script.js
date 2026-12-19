/* ===== EDIT YOUR CONTENT HERE (dates are YYYY-MM-DD) ===== */
const JOIN_FORM = ""; // paste your Google Form share link

const EVENTS = [
  // { title: "Beach clean-up", start: "2027-01-15", end: "2027-01-15", place: "Cox's Bazar", text: "Short description." },
];
const NEWS = [
  { title: "Blue Ocean Bangladesh begins its journey", date: "2026-11-27",
    text: "Announcement BOB/2026/001. The first phase covers a national student team, school and college engagement, district representation and awareness campaigns." },
];
const ACHIEVEMENTS = [
  // { title: "Milestone", date: "2027-03-01", text: "What happened." },
];
// Put image files in the "photos" folder, then list them here.
const PHOTOS = [
  // { src: "photos/cleanup.jpg", caption: "Beach clean-up, Cox's Bazar" },
];
const ARTICLES = [
  // { title: "Why oceans matter", date: "2027-02-01", text: "Short article text.", link: "" },
];
const LINKS = [
  { name: "Instagram", url: "https://www.instagram.com/p/DgN79tGTaUj/", text: "Our announcement and updates" },
  // { name: "Facebook", url: "https://facebook.com/yourpage", text: "Join the community" },
  // { name: "Email", url: "mailto:yourname@example.com", text: "Write to us" },
];
const PROMISES = [
  ["We act for the environment", "Every activity supports ocean conservation, sustainability and environmental awareness."],
  ["We welcome every district", "Students from all schools and colleges across Bangladesh can take part."],
  ["We grow young leaders", "We create real chances to build leadership, communication and teamwork."],
  ["We stay voluntary and honest", "Our work runs on voluntary participation and open communication through official channels."],
  ["We think globally", "We connect local action with international environmental goals."],
];

/* ===== NO NEED TO EDIT BELOW ===== */
const $ = (id) => document.getElementById(id);
const today = new Date().toLocaleDateString("en-CA");
const nice = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
function el(tag, text, cls) { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; }
function anchor(text, href, cls) { const a = el("a", text, cls); a.href = href; return a; }

const PAGES = [["Home", "index.html"], ["Events", "events.html"], ["News", "news.html"], ["Media", "media.html"], ["Achievements", "achievements.html"], ["Our Promise", "promise.html"]];
const here = location.pathname.split("/").pop() || "index.html";

const brand = anchor("", "index.html", "brand");
const logo = el("img"); logo.src = "logo.png"; logo.alt = "";
brand.append(logo, "Blue Ocean", document.createElement("br"), "Bangladesh");
const menuBtn = el("button", "Menu"); menuBtn.id = "menuBtn"; menuBtn.setAttribute("aria-expanded", "false");
const nav = el("nav");
PAGES.forEach(([t, h]) => { const a = anchor(t, h); if (h === here) a.className = "active"; nav.append(a); });
$("site-header").append(brand, menuBtn, nav);
menuBtn.addEventListener("click", () => menuBtn.setAttribute("aria-expanded", nav.classList.toggle("open")));


/* Moving headline bar under the menu (reads from NEWS above) */
const tick = el("a", "", "ticker"); tick.href = "news.html"; tick.title = "Read all news";
const tlabel = el("span", "Latest news", "ticker-label");
const track = el("div", "", "ticker-track");
const heads = [...NEWS].sort((a, b) => b.date.localeCompare(a.date)).map((n) => `${nice(n.date)}: ${n.title}`);
const line = (heads.length ? heads : ["Welcome to Blue Ocean Bangladesh"]).join("   ◆   ") + "   ◆   ";
track.append(el("span", line), el("span", line));
tick.append(tlabel, track);
if (here !== "news.html") $("site-header").after(tick); // hidden on the News page itself

const foot = $("site-footer");
const flogo = el("img"); flogo.src = "logo.png"; flogo.alt = "Blue Ocean Bangladesh logo";
const flinks = el("p"); PAGES.forEach(([t, h]) => flinks.append(anchor(t, h)));
foot.append(flogo, flinks, el("p", `© ${new Date().getFullYear()} Blue Ocean Bangladesh`));

function cards(id, items, dateKey, empty, extra) {
  const box = $(id); if (!box) return;
  const out = items.map((i) => {
    const c = el("article", "", "card");
    if (i[dateKey]) c.append(el("span", nice(i[dateKey]), "tag"));
    c.append(el("h3", i.title || i.name), el("p", i.text));
    if (i.place) c.append(el("p", "Venue: " + i.place));
    if (i.link || i.url) c.append(anchor(i.url ? "Open" : "Read more", i.link || i.url));
    return c;
  });
  box.replaceChildren(...(out.length ? out : [el("p", empty)]));
}
const st = (e) => e.end < today ? "past" : e.start > today ? "upcoming" : "ongoing";
["upcoming", "ongoing", "past"].forEach((s) =>
  cards(s + "List", EVENTS.filter((e) => st(e) === s).sort((a, b) => a.start.localeCompare(b.start)), "start", `No ${s} events right now. Check back soon.`));
cards("newsList", [...NEWS].sort((a, b) => b.date.localeCompare(a.date)), "date", "No news yet.");
cards("awardList", ACHIEVEMENTS, "date", "Our journey has just begun. Achievements will appear here.");
cards("articleList", ARTICLES, "date", "Articles coming soon.");
cards("linkList", LINKS, "", "Links coming soon.");

if ($("gallery")) {
  const figs = PHOTOS.map((p) => { const f = el("figure"); const i = el("img"); i.src = p.src; i.alt = p.caption; i.loading = "lazy"; f.append(i, el("figcaption", p.caption)); return f; });
  $("gallery").replaceChildren(...(figs.length ? figs : [el("p", "Photos will be added after our first activities.")]));
}
if ($("promiseList")) PROMISES.forEach(([t, d]) => { const li = el("li"); const box = el("div"); box.append(el("h3", t), el("p", d)); li.append(box); $("promiseList").append(li); });
if ($("joinBox")) $("joinBox").append(JOIN_FORM ? anchor("Fill in the joining form", JOIN_FORM, "btn") : el("p", "The joining form opens soon."));

/* ===== Motion: bubbles, count-up, reveal on scroll ===== */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!calm) {
  document.querySelectorAll(".hero").forEach((h) => {
    for (let i = 0; i < 12; i++) {
      const b = el("span", "", "bubble"), s = 8 + Math.random() * 34;
      b.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${8 + Math.random() * 10}s;animation-delay:-${Math.random() * 12}s`;
      h.append(b);
    }
  });
  const io = new IntersectionObserver((list) => list.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    io.unobserve(e.target);
    const n = e.target.querySelector("[data-count]");
    if (n) { const to = +n.dataset.count; let v = 0; const t = setInterval(() => { v += Math.ceil(to / 30); if (v >= to) { v = to; clearInterval(t); } n.textContent = v; }, 30); }
  }), { threshold: 0.15 });
  document.querySelectorAll(".card, .stats div, .road li, h2, .promises li, .gallery figure").forEach((n) => { n.classList.add("reveal"); io.observe(n); });
}