const revealSelectors = [
  ".stage-manifesto .stage-kicker",
  ".stage-manifesto__quote",
  ".stage-manifesto__note",
  ".stage-evidence .stage-section__head",
  ".evidence-card",
  ".stage-join .stage-kicker",
  ".stage-join__title",
  ".stage-join__button",
];

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const desktopStageQuery = window.matchMedia("(min-width: 56.26rem)");

let lenis = null;
let lenisFrame = 0;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getStageSections() {
  return Array.from(document.querySelectorAll(".stage-section"));
}

function getStageSectionKey(section) {
  if (section.classList.contains("stage-evidence")) {
    return "evidence";
  }

  if (section.classList.contains("stage-turn")) {
    return "turn";
  }

  if (section.classList.contains("stage-join")) {
    return "join";
  }

  return "manifesto";
}

function startLenis() {
  if (lenis || reducedMotionQuery.matches || !window.Lenis) {
    return;
  }

  lenis = new window.Lenis({
    anchors: true,
  });

  function raf(time) {
    if (!lenis) {
      return;
    }

    lenis.raf(time);
    lenisFrame = window.requestAnimationFrame(raf);
  }

  lenisFrame = window.requestAnimationFrame(raf);
}

function stopLenis() {
  if (!lenis) {
    return;
  }

  lenis.destroy();
  lenis = null;

  if (lenisFrame) {
    window.cancelAnimationFrame(lenisFrame);
    lenisFrame = 0;
  }
}

function initLenis() {
  startLenis();

  const handleMotionPreferenceChange = (event) => {
    if (event.matches) {
      stopLenis();
      return;
    }

    startLenis();
  };

  if ("addEventListener" in reducedMotionQuery) {
    reducedMotionQuery.addEventListener("change", handleMotionPreferenceChange);
    return;
  }

  reducedMotionQuery.addListener(handleMotionPreferenceChange);
}

function installRevealStyles() {
  if (document.getElementById("stage-reveal-styles")) {
    return;
  }

  const style = document.createElement("style");
  style.id = "stage-reveal-styles";
  style.textContent = `
    [data-reveal] {
      opacity: 0;
      transform: translateY(var(--spacing-2xl));
      transition:
        opacity 520ms ease,
        transform 520ms ease;
      will-change: opacity, transform;
    }

    [data-reveal].in {
      opacity: 1;
      transform: translateY(0);
    }

    @media (prefers-reduced-motion: reduce) {
      [data-reveal] {
        opacity: 1;
        transform: none;
        transition: none;
        will-change: auto;
      }
    }
  `;

  document.head.append(style);
}

function getRevealTargets() {
  return revealSelectors.flatMap((selector) =>
    Array.from(document.querySelectorAll(selector)),
  );
}

function showTargets(targets) {
  targets.forEach((target) => target.classList.add("in"));
}

function initReveal() {
  const targets = getRevealTargets();

  if (!targets.length) {
    return;
  }

  installRevealStyles();
  targets.forEach((target) => {
    target.dataset.reveal = "";
  });

  if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
    showTargets(targets);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, activeObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("in");
        activeObserver.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0% 0% -12% 0%",
      threshold: 0.2,
    },
  );

  targets.forEach((target) => observer.observe(target));
}

function initTurn() {
  const turn = document.querySelector(".stage-turn");

  if (!turn) {
    return;
  }

  if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
    turn.classList.add("revealed");
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        turn.classList.toggle("revealed", entry.intersectionRatio > 0.55);
      });
    },
    {
      threshold: [0, 0.25, 0.55, 0.75, 1],
    },
  );

  observer.observe(turn);
}

function initStageRhythm() {
  const stage = document.querySelector(".stage");
  const sections = getStageSections();

  if (!stage || !sections.length) {
    return;
  }

  let rhythmFrame = 0;

  function syncStageRhythm() {
    rhythmFrame = 0;

    const firstTop = window.scrollY + sections[0].getBoundingClientRect().top;
    const lastTop =
      window.scrollY + sections[sections.length - 1].getBoundingClientRect().top;
    const range = Math.max(lastTop - firstTop, 1);
    const progress = clamp((window.scrollY - firstTop) / range, 0, 1);

    stage.style.setProperty("--stage-orbit-y", `${(progress * 62).toFixed(2)}vh`);
    stage.style.setProperty(
      "--stage-orbit-rotate",
      `${Math.round(progress * 720)}deg`,
    );

    const viewportCenter = window.innerHeight / 2;
    const activeSection = sections.reduce((current, section) => {
      const currentRect = current.getBoundingClientRect();
      const sectionRect = section.getBoundingClientRect();
      const currentDistance = Math.abs(
        currentRect.top + currentRect.height / 2 - viewportCenter,
      );
      const sectionDistance = Math.abs(
        sectionRect.top + sectionRect.height / 2 - viewportCenter,
      );

      return sectionDistance < currentDistance ? section : current;
    }, sections[0]);

    stage.dataset.stageActive = getStageSectionKey(activeSection);
  }

  function queueStageRhythm() {
    if (rhythmFrame) {
      return;
    }

    rhythmFrame = window.requestAnimationFrame(syncStageRhythm);
  }

  syncStageRhythm();
  window.addEventListener("scroll", queueStageRhythm, { passive: true });
  window.addEventListener("resize", queueStageRhythm);
}

function initStageSnap() {
  const sections = getStageSections();
  const hero = document.querySelector(".hero-shell");
  const targets = [hero, ...sections].filter(Boolean);

  if (!targets.length) {
    return;
  }

  let snapTimer = 0;
  let isSnapping = false;

  function canSnap() {
    return desktopStageQuery.matches && !reducedMotionQuery.matches;
  }

  function findNearestTarget() {
    return targets.reduce((current, target) => {
      const currentDistance = Math.abs(current.getBoundingClientRect().top);
      const targetDistance = Math.abs(target.getBoundingClientRect().top);

      return targetDistance < currentDistance ? target : current;
    }, targets[0]);
  }

  function snapToNearestTarget() {
    snapTimer = 0;

    if (!canSnap() || isSnapping) {
      return;
    }

    const target = findNearestTarget();
    const distance = Math.abs(target.getBoundingClientRect().top);
    const snapRange = window.innerHeight * 0.42;

    if (distance < 2 || distance > snapRange) {
      return;
    }

    isSnapping = true;

    if (lenis) {
      lenis.scrollTo(target, {
        duration: 0.34,
        force: true,
        lock: true,
      });
    } else {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    window.setTimeout(() => {
      isSnapping = false;
    }, 520);
  }

  function queueStageSnap() {
    if (!canSnap() || isSnapping) {
      return;
    }

    window.clearTimeout(snapTimer);
    snapTimer = window.setTimeout(snapToNearestTarget, 140);
  }

  window.addEventListener("scroll", queueStageSnap, { passive: true });
  window.addEventListener("resize", queueStageSnap);
}

initLenis();
initReveal();
initTurn();
initStageRhythm();
initStageSnap();
