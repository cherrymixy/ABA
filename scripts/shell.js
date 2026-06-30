const heroShell = document.querySelector(".hero-shell");
const main = document.querySelector("main");
const heroSize = {
  width: 1536,
  height: 771,
  top: 68,
  left: 55,
};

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
        <svg class="console-brand__mark" viewBox="0 0 44 44" aria-hidden="true" focusable="false">
          <circle cx="15" cy="14" r="9"></circle>
          <circle cx="28" cy="14" r="9"></circle>
          <circle cx="22" cy="24" r="10"></circle>
          <path d="M22 28v10M17 38h10"></path>
        </svg>
        <div>
          <p class="console-brand__title t-lead">ABA</p>
          <p class="console-brand__name t-micro">ANTI BROCCOLI ASSOCIATION</p>
        </div>
      </div>

      <nav class="console-nav t-caption" aria-label="Locked sections">
        <button class="console-nav__item is-active" type="button" aria-current="page">HOME</button>
        <button class="console-nav__item" type="button" data-locked disabled>ARCHIVE <span>[locked]</span></button>
        <button class="console-nav__item" type="button" data-locked disabled>CASES <span>[locked]</span></button>
        <button class="console-nav__item" type="button" data-locked disabled>EVIDENCE <span>[locked]</span></button>
        <button class="console-nav__item" type="button" data-locked disabled>FORUM <span>[locked]</span></button>
        <button class="console-nav__item" type="button" data-locked disabled>ABOUT <span>[locked]</span></button>
      </nav>

      <div class="console-status">
        <p class="console-status__line t-caption"><span aria-hidden="true">■</span> DATABASE STATUS: ONLINE</p>
        <p class="console-status__label t-micro">LAST UPDATE</p>
        <time class="console-status__time t-micro" data-live-time datetime=""></time>
      </div>

      <figure class="console-patient">
        <div class="console-patient__face" aria-label="Patient zero dotted portrait" role="img"></div>
        <figcaption class="console-patient__caption t-micro">PATIENT 0 / TRACE LOST</figcaption>
      </figure>
    </aside>

    <div class="stage console-stage" role="main" aria-label="Story stage">
      <div class="console-stage__dummy">
        <p class="t-caption">STAGE / HOME</p>
      </div>
    </div>

    <aside class="console-sidebar console-sidebar--right" aria-label="Live console feed">
      <section class="console-panel console-live-feed">
        <div class="console-panel__header">
          <h2 class="t-caption">LIVE FEED</h2>
          <span class="console-rec t-micro">REC</span>
        </div>
        <p class="console-live-feed__source t-micro">CAM_03 / SCHOOL_CAFETERIA_02</p>
        <div class="console-live-feed__media" aria-label="School cafeteria camera feed" role="img"></div>
        <time class="console-live-feed__time t-micro" data-live-time datetime=""></time>
      </section>

      <section class="console-panel console-last-case">
        <div class="console-panel__header">
          <h2 class="t-caption">LAST CASE #173</h2>
          <span class="console-case-arrow t-caption" aria-hidden="true">→</span>
        </div>
        <div class="console-dots" aria-hidden="true"><span class="is-active"></span><span></span><span></span></div>
        <p class="console-last-case__text t-body">어제 엄마가 브로콜리를 줬어요. 그저께도 줬거든요. 자가 번식 중인 걸까요?</p>
        <p class="console-last-case__date t-micro">2026.06.28</p>
      </section>

      <section class="console-member-card" aria-label="ABA member card">
        <svg class="console-member-card__mark" viewBox="0 0 44 44" aria-hidden="true" focusable="false">
          <circle cx="15" cy="14" r="9"></circle>
          <circle cx="28" cy="14" r="9"></circle>
          <circle cx="22" cy="24" r="10"></circle>
          <path d="M22 28v10M17 38h10"></path>
        </svg>
        <div>
          <p class="console-member-card__title t-lead">ABA</p>
          <p class="console-member-card__meta t-micro">MEMBER CARD / UNISSUED</p>
        </div>
      </section>

      <section class="console-panel console-members">
        <p class="console-members__count t-caption">ACTIVE MEMBERS: <span data-member-count>1</span> AND COUNTING</p>
        <div class="console-members__figures" aria-label="Three anonymous suited members" role="img">
          <span></span><span></span><span></span>
        </div>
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

  return `${value.year}.${value.month}.${value.day} ${value.hour}:${value.minute}:${value.second} KST`;
}

function updateConsoleLive() {
  const now = new Date();
  const stamp = formatConsoleTimestamp(now);

  document.querySelectorAll("[data-live-time]").forEach((node) => {
    node.textContent = stamp;
    node.setAttribute("datetime", now.toISOString());
  });

  document.querySelectorAll("[data-member-count]").forEach((node) => {
    node.textContent = "1";
  });
}

mountConsole();
updateConsoleLive();
window.setInterval(updateConsoleLive, 1000);
