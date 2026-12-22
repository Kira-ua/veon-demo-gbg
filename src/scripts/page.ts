// Page behaviour: signature marks, menu, object filter, services accordion, copy, active nav, mobile bar.
// Everything is readable without this script; motion respects prefers-reduced-motion.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wide = window.matchMedia("(min-width: 60rem)");

/* 1. Marks (63 objects) and the general-contracting band: switch on when visible */
const onWhenSeen = (sel: string, cls = "is-on") => {
  const els = document.querySelectorAll<HTMLElement>(sel);
  if (reduce || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add(cls)); return; }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add(cls); io.unobserve(e.target); }
  }, { threshold: 0.25 });
  els.forEach((el) => io.observe(el));
};
onWhenSeen("[data-marks]");
onWhenSeen("[data-cut]");

/* Menu (<details>): close after choosing a section, on Escape and on outside click */
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary")?.focus(); }
  });
  document.addEventListener("click", (e) => { if (menu.open && !menu.contains(e.target as Node)) menu.open = false; });
  // Tab past the last item: the panel closes, so it never covers the focused element
  menu.addEventListener("focusout", (e) => {
    const to = e.relatedTarget as Node | null;
    if (menu.open && to && !menu.contains(to)) menu.open = false;
  });
}

/* 3. Object filter: aria-pressed buttons, cards that stay do not move, new ones fade in */
const filter = document.querySelector<HTMLElement>("[data-filter]");
if (filter) {
  const buttons = filter.querySelectorAll<HTMLButtonElement>("button[data-type]");
  const cards = document.querySelectorAll<HTMLElement>("[data-obj]");
  const groups = document.querySelectorAll<HTMLElement>("[data-obj-group]");
  const status = document.querySelector<HTMLElement>("[data-filter-status]");
  buttons.forEach((btn) => btn.addEventListener("click", () => {
    const type = btn.dataset.type!;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    let shown = 0;
    cards.forEach((card) => {
      const show = type === "all" || card.dataset.obj === type;
      const wasHidden = card.hidden;
      card.hidden = !show;
      if (show) shown++;
      if (show && wasHidden && !reduce) {
        card.classList.add("is-new");
        requestAnimationFrame(() => requestAnimationFrame(() => card.classList.remove("is-new")));
      }
    });
    groups.forEach((g) => { g.hidden = !g.querySelector("[data-obj]:not([hidden])"); });
    if (status) status.textContent = `Показано ключових об'єктів: ${shown}`;
    document.dispatchEvent(new Event("rail:reset"));
  }));
}

/* Object rail: position counter and arrows (the rail itself scrolls by touch, wheel and keyboard) */
const rail = document.querySelector<HTMLElement>("[data-rail]");
const railCtl = document.querySelector<HTMLElement>("[data-rail-ctl]");
if (rail && railCtl) {
  const pos = railCtl.querySelector<HTMLElement>("[data-rail-pos]");
  const total = railCtl.querySelector<HTMLElement>("[data-rail-total]");
  const prev = railCtl.querySelector<HTMLButtonElement>("[data-rail-prev]");
  const next = railCtl.querySelector<HTMLButtonElement>("[data-rail-next]");
  const items = () => Array.from(rail.children).filter((el): el is HTMLElement => el instanceof HTMLElement && !el.hidden);
  const current = (list: HTMLElement[]) => {
    const start = rail.getBoundingClientRect().left + parseFloat(getComputedStyle(rail).scrollPaddingInlineStart || "0");
    let best = 0, dist = Infinity;
    list.forEach((el, i) => { const d = Math.abs(el.getBoundingClientRect().left - start); if (d < dist) { dist = d; best = i; } });
    return best;
  };
  // last card that is (almost) fully inside the visible part of the rail
  const lastInView = (list: HTMLElement[], from: number) => {
    const r = rail.getBoundingClientRect();
    let last = from;
    for (let k = from; k < list.length; k++) {
      const b = list[k].getBoundingClientRect();
      if (b.right <= r.right + 4 && b.left >= r.left - 4) last = k; else if (b.left > r.right) break;
    }
    return last;
  };
  const sync = () => {
    const list = items();
    const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
    const i = current(list);
    const j = list.length ? Math.max(i, atEnd ? list.length - 1 : lastInView(list, i)) : 0;
    // several cards in view: "1–3 / 6", one card: "4 / 6"; the counter never jumps over positions
    if (pos) pos.textContent = list.length ? (j > i ? `${i + 1}–${j + 1}` : String(i + 1)) : "0";
    if (total) total.textContent = String(list.length);
    if (prev) prev.disabled = rail.scrollLeft <= 4;
    if (next) next.disabled = atEnd;
    railCtl.hidden = list.length < 2 || rail.scrollWidth <= rail.clientWidth + 4;
  };
  const go = (dir: number) => {
    const list = items();
    const target = list[Math.min(list.length - 1, Math.max(0, current(list) + dir))];
    if (!target) return;
    const pad = parseFloat(getComputedStyle(rail).scrollPaddingInlineStart || "0") || 0;
    rail.scrollTo({ left: rail.scrollLeft + target.getBoundingClientRect().left - rail.getBoundingClientRect().left - pad, behavior: reduce ? "auto" : "smooth" });
  };
  prev?.addEventListener("click", () => go(-1));
  next?.addEventListener("click", () => go(1));
  let raf = 0;
  rail.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sync); }, { passive: true });
  window.addEventListener("resize", sync);
  document.addEventListener("rail:refresh", sync);
  document.addEventListener("rail:reset", () => { rail.scrollTo({ left: 0, behavior: "auto" }); sync(); });
  sync();
}

/* Services: accordion on phones, always open on wide screens */
const stages = document.querySelectorAll<HTMLDetailsElement>("[data-stage]");
const syncStages = () => stages.forEach((d, i) => { d.open = wide.matches ? true : i === 0; });
syncStages();
wide.addEventListener("change", syncStages);
stages.forEach((d) => d.querySelector("summary")?.addEventListener("click", (e) => { if (wide.matches) e.preventDefault(); }));

/* Copy buttons: e-mail and registry number */
document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => {
  const label = btn.querySelector<HTMLElement>("[data-copy-label]");
  const initial = label?.textContent ?? "";
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy!);
      btn.classList.add("is-done");
      if (label) label.textContent = "Скопійовано";
      window.setTimeout(() => { btn.classList.remove("is-done"); if (label) label.textContent = initial; }, 2400);
    } catch {
      if (label) label.textContent = "Виділіть і скопіюйте текст";
    }
  });
});

/* Active section in the header nav */
const links = new Map<string, HTMLAnchorElement>();
document.querySelectorAll<HTMLAnchorElement>("[data-nav]").forEach((a) => links.set(a.hash.slice(1), a));
if ("IntersectionObserver" in window && links.size) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach((a, id) => { if (id === e.target.id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

/* 5. Mobile bar: shown after the first screen, hidden over the contacts block */
const bar = document.querySelector<HTMLElement>("[data-bar]");
// the bar appears once the hero call / write buttons are scrolled away (not the whole hero with the passport)
const hero = document.querySelector<HTMLElement>("#top .hero__acts") ?? document.getElementById("top");
const contacts = document.getElementById("kontakty");
if (bar && hero && "IntersectionObserver" in window) {
  let pastHero = false, atContacts = false;
  const sync = () => bar.classList.toggle("is-shown", pastHero && !atContacts);
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; sync(); }).observe(hero);
  if (contacts) new IntersectionObserver(([e]) => { atContacts = e.isIntersecting; sync(); }, { threshold: 0.05 }).observe(contacts);
  // over the housing block the bar's "Написати" carries the housing subject
  const write = bar.querySelector<HTMLAnchorElement>("[data-bar-write]");
  const housing = document.getElementById("zhytlo");
  if (write && housing && write.dataset.housing) {
    const base = write.href, home = write.dataset.housing;
    new IntersectionObserver(([e]) => { write.href = e.isIntersecting ? home : base; }, { rootMargin: "-40% 0px -40% 0px" }).observe(housing);
  }
}
