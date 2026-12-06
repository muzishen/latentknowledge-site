"use strict";

const switchLanguage = document.querySelector("[data-lang-switch]");
const languagePath = switchLanguage.getAttribute("href");
function updateLanguageLink() {
  const archiveArea = new URLSearchParams(location.search).get("area");
  const query = archiveArea && document.querySelector("[data-catalog-tools]") ? "?area=" + encodeURIComponent(archiveArea) : "";
  switchLanguage.setAttribute("href", languagePath + query + location.hash);
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
window.addEventListener("hashchange", updateLanguageLink);
updateLanguageLink();

function initializeField(field) {
  const tabs = Array.from(field.querySelectorAll("[role=tab]"));
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));
  const videos = panels.map(panel => panel.querySelector("video"));
  const control = field.querySelector(".motion-control");
  const caption = field.querySelector(".figure-caption");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const supported = Boolean(videos[0].canPlayType("video/mp4"));
  let selected = 0;
  let wantsMotion = !reducedMotion.matches;
  let onScreen = !("IntersectionObserver" in window);

  function updateControl() {
    control.hidden = !supported || Boolean(videos[selected].error);
    control.dataset.state = wantsMotion ? "playing" : "paused";
    const label = wantsMotion ? control.dataset.pause : control.dataset.play;
    control.setAttribute("aria-label", label);
    control.title = label;
  }

  function syncPlayback() {
    const video = videos[selected];
    updateControl();
    if (!supported || video.error || !wantsMotion || !onScreen || document.hidden) {
      video.pause();
      return;
    }
    if (!video.hasAttribute("src")) {
      video.poster = panels[selected].querySelector("img").src;
      video.src = video.dataset.src;
    }
    if (!video.paused) return;
    video.muted = true;
    video.play().catch(error => {
      if (error.name !== "NotAllowedError" || video !== videos[selected] || !video.paused) return;
      wantsMotion = false;
      updateControl();
    });
  }

  function loadPoster(index) {
    const image = panels[index].querySelector("img");
    if (!image.hasAttribute("src")) image.src = image.dataset.src;
  }

  function selectView(index) {
    if (index === selected) return;
    videos[selected].pause();
    panels[selected].hidden = true;
    tabs[selected].setAttribute("aria-selected", "false");
    tabs[selected].tabIndex = -1;
    selected = index;
    loadPoster(index);
    panels[index].hidden = false;
    tabs[index].setAttribute("aria-selected", "true");
    tabs[index].tabIndex = 0;
    caption.textContent = tabs[index].dataset.caption;
    syncPlayback();
  }

  tabs.forEach((tab, index) => {
    const video = videos[index];
    tab.addEventListener("click", () => selectView(index));
    tab.addEventListener("pointerenter", () => loadPoster(index), {once:true});
    tab.addEventListener("focus", () => loadPoster(index), {once:true});
    video.addEventListener("playing", () => {
      if (video.classList.contains("has-frame")) return;
      const showFrame = () => video.classList.add("has-frame");
      if ("requestVideoFrameCallback" in video) video.requestVideoFrameCallback(showFrame);
      else showFrame();
    });
    video.addEventListener("error", () => {
      video.classList.remove("has-frame");
      if (index === selected) updateControl();
    });
    tab.addEventListener("keydown", event => {
      const targets = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      };
      if (!Object.hasOwn(targets,event.key)) return;
      event.preventDefault();
      const next = targets[event.key];
      tabs[next].focus();
      selectView(next);
    });
  });
  control.addEventListener("click", () => {
    wantsMotion = !wantsMotion;
    syncPlayback();
  });
  reducedMotion.addEventListener("change", () => {
    wantsMotion = !reducedMotion.matches;
    syncPlayback();
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(field);
  }
  document.addEventListener("visibilitychange", syncPlayback);
  syncPlayback();
}

const field = document.querySelector(".field");
if (field) initializeField(field);

const dialog = document.getElementById("contact-dialog");
for (const deck of document.querySelectorAll("[data-feature-deck]")) {
  const frame = deck.querySelector(".feature-frame");
  const stage = frame.querySelector(".feature-images");
  const tabs = [...frame.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));
  const images = panels.map((panel, index) => {
    const imageLink = panel.querySelector(".paper-art");
    stage.append(imageLink);
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tabs[index].id);
    return imageLink;
  });
  function selectCard(index) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
      images[i].hidden = !active;
    });
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectCard(index));
    tab.addEventListener("keydown", event => {
      const next = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length,
        Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectCard(next);
      tabs[next].focus();
    });
  });
  selectCard(0);
  frame.hidden = false;
  deck.dataset.ready = "";
}

const config = JSON.parse(document.getElementById("contact-data").textContent);
const topic = document.getElementById("inquiry-topic");
const message = document.getElementById("inquiry-message");
const draftLink = document.getElementById("email-draft");
const feedback = dialog.querySelector(".copy-feedback");
const fallback = dialog.querySelector(".copy-fallback");
let dialogTrigger;

function makeDraft() {
  const subject = "NExT-LFM · " + config.subjects[topic.value];
  const body = config.greeting + "\n\n" + (message.value.trim() || config.templates[topic.value]);
  return {subject, body};
}
function updateDraft() {
  const draft = makeDraft();
  draftLink.href = "mailto:" + config.email + "?subject=" + encodeURIComponent(draft.subject) + "&body=" + encodeURIComponent(draft.body);
  feedback.textContent = "";
  fallback.hidden = true;
}
topic.addEventListener("change", updateDraft);
message.addEventListener("input", updateDraft);
document.querySelectorAll("[data-contact]").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    if (typeof dialog.showModal !== "function" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialogTrigger = trigger;
    topic.value = trigger.dataset.contact;
    updateDraft();
    document.body.classList.add("modal-open");
    dialog.showModal();
    topic.focus({preventScroll:true});
  });
});
dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  const canFocusTrigger = dialogTrigger && dialogTrigger.getClientRects().length > 0;
  (canFocusTrigger ? dialogTrigger : document.querySelector(".mast-inner .brand")).focus({preventScroll:true});
});
async function copyText(value, success) {
  try {
    await navigator.clipboard.writeText(value);
    fallback.hidden = true;
    feedback.textContent = success;
  } catch {
    fallback.value = value;
    fallback.hidden = false;
    feedback.textContent = config.manual_copy;
    fallback.focus();
    fallback.select();
  }
}
dialog.querySelector("[data-copy-email]").addEventListener("click", () => copyText(config.email,config.copied_email));
dialog.querySelector("[data-copy-draft]").addEventListener("click", () => {
  const draft = makeDraft();
  const text = config.recipient + ": " + config.email + "\n" + config.subject + ": " + draft.subject + "\n\n" + draft.body;
  copyText(text,config.copied_draft);
});

const catalog = document.querySelector("[data-catalog-tools]");
if (catalog) {
  const search = catalog.querySelector("input");
  const buttons = [...catalog.querySelectorAll("[data-category-filter]")];
  const cards = [...document.querySelectorAll("#paper-results .reading-row")];
  const groups = [...document.querySelectorAll("[data-catalog-group]")];
  const count = document.getElementById("paper-count");
  const empty = document.getElementById("paper-empty");
  const english = document.documentElement.lang === "en";
  const normalize = (text) => text.normalize("NFKC").toLowerCase().trim();
  const terms = cards.map(card => normalize(card.dataset.search));
  function filterPapers() {
    const words = normalize(search.value).split(/\s+/).filter(Boolean);
    const category = buttons.find(button => button.getAttribute("aria-pressed") === "true").dataset.categoryFilter;
    let matches = 0;
    cards.forEach((card, index) => {
      const show = (category === "all" || card.dataset.category === category) && words.every(word => terms[index].includes(word));
      card.hidden = !show;
      if (show) matches += 1;
    });
    for (const group of groups) group.hidden = !group.querySelector(".reading-row:not([hidden])");
    count.textContent = english ? matches + (matches === 1 ? " Article" : " Articles") : "共 " + matches + " 篇文章";
    empty.hidden = matches > 0;
  }
  function selectCategory(value, updateURL = true) {
    if (!buttons.some(button => button.dataset.categoryFilter === value)) {
      if (value) updateURL = true;
      value = "all";
    }
    if (updateURL) {
      const url = new URL(location.href);
      if (value === "all") url.searchParams.delete("area");
      else url.searchParams.set("area", value);
      url.hash = "";
      history.replaceState(null, "", url);
      updateLanguageLink();
    }
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.categoryFilter === value));
    filterPapers();
  }
  for (const button of buttons) button.addEventListener("click", () => selectCategory(button.dataset.categoryFilter));
  search.addEventListener("input", filterPapers);
  document.querySelector("[data-reset-search]").addEventListener("click", () => {
    search.value = "";
    selectCategory("all");
    search.focus();
  });
  selectCategory(new URLSearchParams(location.search).get("area"), false);
  catalog.hidden = false;
}

const figureDialog = document.getElementById("figure-dialog");
if (figureDialog && typeof figureDialog.showModal === "function") {
  const enlarged = document.getElementById("enlarged-figure");
  const enlargedCaption = document.getElementById("enlarged-caption");
  document.querySelectorAll("[data-enlarge]").forEach(anchor => {
    anchor.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      enlarged.src = anchor.href;
      enlarged.alt = anchor.querySelector("img").alt;
      enlargedCaption.textContent = anchor.closest("figure").querySelector("figcaption strong").textContent;
      figureDialog.showModal();
    });
  });
  figureDialog.querySelector("[data-close-figure]").addEventListener("click", () => figureDialog.close());
  figureDialog.addEventListener("click", event => { if (event.target === figureDialog) figureDialog.close(); });
}

function initializeRepositoryStars(directory) {
  if (!("IntersectionObserver" in window)) return;
  const locale = document.documentElement.lang;
  const number = new Intl.NumberFormat(locale);
  const date = new Intl.DateTimeFormat(locale, { timeZone: "Asia/Singapore" });
  const snapshotTime = Date.parse(directory.dataset.starsChecked);
  const cacheDuration = 6 * 60 * 60 * 1000;
  let rateLimited = false;

  function display(badge, stars, checked) {
    badge.querySelector("[data-star-count]").textContent = number.format(stars);
    badge.title = directory.dataset.checkedLabel + " · " + date.format(checked) + " (SGT)";
    const card = badge.closest("[data-stars]");
    if (!card || Number(card.dataset.stars) === stars) return;
    card.dataset.stars = String(stars);
    const next = Array.from(directory.children).find(other => {
      const otherStars = Number(other.dataset.stars);
      return stars > otherStars || (stars === otherStars && card.dataset.sortName < other.dataset.sortName);
    }) || null;
    if (card.nextElementSibling !== next) {
      const focused = card.contains(document.activeElement) ? document.activeElement : null;
      directory.insertBefore(card, next);
      focused?.focus({ preventScroll: true });
    }
  }

  const cacheKey = badge => "lk.github-stars." + badge.dataset.githubRepo.toLowerCase();
  function useCachedCount(badge) {
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey(badge)));
      if (cached && Number.isSafeInteger(cached.stars) && cached.stars >= 0 &&
          Number.isSafeInteger(cached.checked) && cached.checked >= snapshotTime && cached.checked <= Date.now()) {
        display(badge, cached.stars, cached.checked);
        return Date.now() - cached.checked < cacheDuration;
      }
    } catch {
      // The catalogue is still usable when a browser disables local storage.
    }
    return false;
  }

  async function refresh(badge) {
    if (rateLimited) return;
    try {
      const result = await fetch("https://api.github.com/repos/" + badge.dataset.githubRepo, {
        credentials: "omit", referrerPolicy: "no-referrer"
      });
      if (result.status === 403 || result.status === 429) rateLimited = true;
      if (!result.ok) return;
      const { stargazers_count: stars } = await result.json();
      if (!Number.isSafeInteger(stars) || stars < 0) return;
      const checked = Date.now();
      display(badge, stars, checked);
      localStorage.setItem(cacheKey(badge), JSON.stringify({ stars, checked }));
    } catch {
      // Leave the last verified count in place if the public API is unreachable.
    }
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        observer.unobserve(entry.target);
        refresh(entry.target);
      }
    }
  }, { rootMargin: "120px 0px" });
  directory.querySelectorAll("[data-github-repo]").forEach(badge => {
    if (!useCachedCount(badge)) observer.observe(badge);
  });
}

const resourceHub = document.querySelector(".resource-hub");
if (resourceHub) {
  const nav = resourceHub.querySelector(".resource-nav");
  const tabs = [...nav.querySelectorAll("a")];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));
  nav.setAttribute("role", "tablist");
  for (const [index, tab] of tabs.entries()) {
    tab.setAttribute("role", "tab");
    panels[index].setAttribute("role", "tabpanel");
    panels[index].setAttribute("aria-labelledby", tab.id);
  }
  function showSection() {
    const selected = tabs.find(tab => tab.hash === location.hash) || tabs[0];
    for (const [index, tab] of tabs.entries()) {
      const active = tab === selected;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[index].hidden = !active;
    }
    updateLanguageLink();
  }
  function changeSection(tab) {
    if (location.hash !== tab.hash) history.pushState(null, "", tab.hash);
    showSection();
  }
  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      changeSection(tab);
    });
    tab.addEventListener("keydown", event => {
      const next = {ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].focus();
      changeSection(tabs[next]);
    });
  }
  showSection();
  resourceHub.dataset.tabsReady = "";
  window.addEventListener("hashchange", showSection);
  window.addEventListener("popstate", showSection);

  const directoryTools = resourceHub.querySelector("[data-directory-tools]");
  const input = directoryTools.querySelector("input");
  const counter = directoryTools.querySelector("[role=status]");
  const noMatches = resourceHub.querySelector(".directory-empty");
  const entries = [...resourceHub.querySelectorAll("[data-repo-search]")];
  const normalize = text => text.normalize("NFKC").toLowerCase().trim();
  const terms = entries.map(entry => normalize(entry.dataset.repoSearch));
  input.addEventListener("input", () => {
    const words = normalize(input.value).split(/\s+/).filter(Boolean);
    let count = 0;
    entries.forEach((entry, index) => {
      entry.hidden = !words.every(word => terms[index].includes(word));
      if (!entry.hidden) count += 1;
    });
    counter.textContent = document.documentElement.lang === "en" ? count + (count === 1 ? " Repository" : " Repositories") : "共 " + count + " 个仓库";
    noMatches.hidden = count > 0;
  });
  directoryTools.hidden = false;
  initializeRepositoryStars(document.getElementById("repo-directory"));
}

const copyCitation = document.querySelector("[data-copy-citation]");
if (copyCitation) {
  const card = copyCitation.closest(".citation-card");
  const text = card.querySelector("code");
  const feedback = card.querySelector("[role=status]");
  copyCitation.hidden = false;
  copyCitation.addEventListener("click", async () => {
    const range = document.createRange();
    range.selectNodeContents(text);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent = copyCitation.dataset.selected;
    // Copy the selected, visible citation while the click still has user activation.
    try {
      if (document.execCommand("copy")) {
        feedback.textContent = copyCitation.dataset.copied;
        return;
      }
    } catch {
      // Some browsers expose copying only through the Clipboard API.
    }
    try {
      await navigator.clipboard.writeText(text.textContent);
      feedback.textContent = copyCitation.dataset.copied;
    } catch {
      // The citation remains selected for the device's Copy command.
    }
  });
}
