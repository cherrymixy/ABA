const heroShell = document.querySelector(".hero-shell");
const main = document.querySelector("main");
const heroSize = {
  width: 1536,
  height: 771,
  top: 68,
  left: 55,
};
const memberCountStorageKey = "aba-member-count";
const baseMemberCount = 1;

function setHeroScale() {
  if (!heroShell) return;

  const fitScale = Math.min(
    (window.innerWidth - heroSize.left) / (heroSize.width - heroSize.left),
    (window.innerHeight - heroSize.top) / (heroSize.height - heroSize.top),
  );
  const scale = Math.min(1, fitScale);

  heroShell.style.setProperty("--hero-scale", scale.toFixed(4));
}

setHeroScale();
window.addEventListener("resize", setHeroScale);

const consoleShell = `
  <section class="console" aria-label="ABA console">
    <aside class="console-sidebar console-sidebar--left" aria-label="Console navigation">
      <div class="console-brand">
        <p class="console-brand__title">ABA</p>
        <p class="console-brand__name">ANTI BROCCOLI<br>ASSOCIATION</p>
        <svg class="console-brand__globe" viewBox="0 0 30 30" aria-hidden="true" focusable="false">
          <circle cx="15" cy="15" r="12"></circle>
          <path d="M3 15h24M5.5 9h19M5.5 21h19"></path>
          <path d="M15 3c3.2 3 5 7.2 5 12s-1.8 9-5 12M15 3c-3.2 3-5 7.2-5 12s1.8 9 5 12"></path>
        </svg>
      </div>

      <nav class="console-nav" aria-label="Locked sections">
        <button class="console-nav__item is-active" type="button" aria-current="page"><span>HOME</span><span aria-hidden="true">→</span></button>
        <button class="console-nav__item" type="button" data-locked disabled>ARCHIVE</button>
        <button class="console-nav__item" type="button" data-locked disabled>CASES</button>
        <button class="console-nav__item" type="button" data-locked disabled>EVIDENCE</button>
        <button class="console-nav__item" type="button" data-locked disabled>FORUM</button>
        <button class="console-nav__item" type="button" data-locked disabled>ABOUT</button>
      </nav>

      <span class="console-rule console-rule--left" aria-hidden="true"></span>

      <div class="console-status">
        <p class="console-status__line"><span aria-hidden="true">■</span> DATABASE STATUS<br><span class="console-status__online">ONLINE</span></p>
        <p class="console-status__label">LAST UPDATE<br><time data-live-time datetime=""></time></p>
      </div>

      <figure class="console-patient">
        <img src="assets/left_broccoli.png" alt="">
      </figure>
    </aside>

    <div class="stage console-stage" role="main" aria-label="Story stage"></div>

    <aside class="console-sidebar console-sidebar--right" aria-label="Live console feed">
      <section class="console-live-feed">
        <h2>LIVE FEED</h2>
        <p class="console-live-feed__source">CAM_03<br>SCHOOL_CAFETERIA_02</p>
        <svg class="console-live-feed__icon" viewBox="0 0 30 30" aria-hidden="true" focusable="false">
          <circle cx="15" cy="15" r="14"></circle>
          <path d="M15 6v18M6 15h18M9 9l12 12M21 9 9 21"></path>
          <circle cx="15" cy="15" r="2"></circle>
        </svg>
        <img class="console-live-feed__media" src="assets/right_broccoli.png" alt="">
        <time class="console-live-feed__time" data-live-time datetime=""></time>
      </section>

      <span class="console-rule console-rule--right-case" aria-hidden="true"></span>

      <section class="console-last-case">
        <h2>LAST CASE</h2>
        <p class="console-last-case__case">CASE #173</p>
        <div class="console-dots" aria-hidden="true"><span class="is-active"></span><span></span><span></span><span></span><span></span></div>
        <p class="console-last-case__text">어제 엄마가 브로콜리를 줬어요.<br>그저께도 줬거든요.<br>자가 번식 중인 걸까요?</p>
        <p class="console-last-case__date">2026/06/28</p>
        <span class="console-case-arrow" aria-hidden="true">→</span>
      </section>

      <img class="console-member-card" src="assets/right_logo.png" alt="ABA member card">

      <span class="console-rule console-rule--right-members" aria-hidden="true"></span>

      <section class="console-members">
        <p class="console-members__label">ACTIVE MEMBERS</p>
        <p class="console-members__count" data-member-count>1</p>
        <p class="console-members__copy">AND COUNTING...</p>
        <img class="console-members__figures" src="assets/mans.png" alt="">
      </section>
    </aside>
  </section>
`;

function mountConsole() {
  if (!main || document.querySelector(".console")) return;

  const joinTarget = document.querySelector(".hero-join-target");
  const template = document.createElement("template");
  template.innerHTML = consoleShell.trim();

  if (joinTarget) {
    joinTarget.after(template.content);
    return;
  }

  heroShell?.after(template.content);
}

function formatConsoleTimestamp(date) {
  const parts = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const value = Object.fromEntries(parts.map((part) => [part.type, part.value]));

  return `${value.year}/${value.month}/${value.day} ${value.hour}:${value.minute}:${value.second}`;
}

function readMemberCount() {
  try {
    const count = Number(window.localStorage.getItem(memberCountStorageKey));

    if (Number.isFinite(count) && count >= baseMemberCount) {
      return count;
    }
  } catch {
    return baseMemberCount;
  }

  return baseMemberCount;
}

function saveMemberCount(count) {
  try {
    window.localStorage.setItem(memberCountStorageKey, String(count));
  } catch {
    // Ignore storage failures; the live counter still updates for this page view.
  }
}

function renderMemberCount(count) {
  document.querySelectorAll("[data-member-count]").forEach((node) => {
    node.textContent = String(count);
  });
}

function incrementMemberCount() {
  const nextCount = readMemberCount() + 1;

  saveMemberCount(nextCount);
  renderMemberCount(nextCount);
}

function updateConsoleLive() {
  const now = new Date();
  const stamp = formatConsoleTimestamp(now);

  document.querySelectorAll("[data-live-time]").forEach((node) => {
    node.textContent = stamp;
    node.setAttribute("datetime", now.toISOString());
  });

  renderMemberCount(readMemberCount());
}

mountConsole();
updateConsoleLive();
window.addEventListener("aba:member-joined", incrementMemberCount);
window.setInterval(updateConsoleLive, 1000);
