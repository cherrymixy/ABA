const revealSelectors = [
  ".stage-manifesto .stage-kicker",
  ".stage-manifesto__quote",
  ".stage-manifesto__note",
  ".stage-join .stage-kicker",
  ".stage-join__title",
  ".stage-join__button",
];

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const compactStageQuery = window.matchMedia("(max-width: 56.25rem)");

let lenis = null;
let lenisFrame = 0;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function smoothstep(start, end, value) {
  const progress = clamp((value - start) / (end - start), 0, 1);

  return progress * progress * (3 - 2 * progress);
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

  let turnFrame = 0;

  function syncTurn() {
    turnFrame = 0;

    const turnTop = window.scrollY + turn.getBoundingClientRect().top;
    const range = Math.max(turn.offsetHeight - window.innerHeight, 1);
    const progress = clamp((window.scrollY - turnTop) / range, 0, 1);

    turn.classList.toggle("revealed", progress > 0.55);
  }

  function queueTurn() {
    if (turnFrame) {
      return;
    }

    turnFrame = window.requestAnimationFrame(syncTurn);
  }

  syncTurn();
  window.addEventListener("scroll", queueTurn, { passive: true });
  window.addEventListener("resize", queueTurn);
}

function setManifestoProgress(manifesto, progress) {
  const broccoli = smoothstep(0.12, 0.34, progress);
  const marks = smoothstep(0.42, 0.62, progress);
  const dim = smoothstep(0.72, 0.84, progress);
  const text = smoothstep(0.78, 0.94, progress);

  manifesto.style.setProperty("--manifesto-broccoli-opacity", broccoli.toFixed(3));
  manifesto.style.setProperty(
    "--manifesto-broccoli-y",
    `${((1 - broccoli) * -10).toFixed(2)}vh`,
  );
  manifesto.style.setProperty(
    "--manifesto-broccoli-scale",
    (1 + (1 - broccoli) * 0.04).toFixed(3),
  );

  manifesto.style.setProperty("--manifesto-marks-opacity", marks.toFixed(3));
  manifesto.style.setProperty(
    "--manifesto-marks-y",
    `${((1 - marks) * -8).toFixed(2)}vh`,
  );
  manifesto.style.setProperty(
    "--manifesto-marks-scale",
    (1 + (1 - marks) * 0.02).toFixed(3),
  );

  manifesto.style.setProperty("--manifesto-dim-opacity", (dim * 0.66).toFixed(3));
  manifesto.style.setProperty("--manifesto-text-opacity", text.toFixed(3));
  manifesto.style.setProperty(
    "--manifesto-text-y",
    `${((1 - text) * -6).toFixed(2)}vh`,
  );
}

function initManifestoStack() {
  const manifesto = document.querySelector(".stage-manifesto");

  if (!manifesto) {
    return;
  }

  if (reducedMotionQuery.matches || compactStageQuery.matches) {
    setManifestoProgress(manifesto, 1);
    return;
  }

  let manifestoFrame = 0;

  function syncManifesto() {
    manifestoFrame = 0;

    const manifestoTop = window.scrollY + manifesto.getBoundingClientRect().top;
    const range = Math.max(manifesto.offsetHeight - window.innerHeight, 1);
    const progress = clamp((window.scrollY - manifestoTop) / range, 0, 1);

    setManifestoProgress(manifesto, progress);
  }

  function queueManifesto() {
    if (manifestoFrame) {
      return;
    }

    manifestoFrame = window.requestAnimationFrame(syncManifesto);
  }

  syncManifesto();
  window.addEventListener("scroll", queueManifesto, { passive: true });
  window.addEventListener("resize", queueManifesto);
}

function setEvidenceSceneState(scene, progress, isLastScene) {
  const sceneIn = smoothstep(0, 0.14, progress);
  const sceneOut = isLastScene ? 1 : 1 - smoothstep(0.82, 1, progress);
  const sceneOpacity = sceneIn * sceneOut;
  const media = smoothstep(0.08, 0.28, progress);
  const title = smoothstep(0.32, 0.52, progress);
  const body = smoothstep(0.58, 0.78, progress);

  scene.style.setProperty("--scene-opacity", sceneOpacity.toFixed(3));
  scene.style.setProperty("--media-opacity", media.toFixed(3));
  scene.style.setProperty("--media-y", `${((1 - media) * 6).toFixed(2)}vh`);
  scene.style.setProperty(
    "--media-scale",
    (1 + (1 - media) * 0.04).toFixed(3),
  );
  scene.style.setProperty("--title-opacity", title.toFixed(3));
  scene.style.setProperty("--title-y", `${((1 - title) * 4).toFixed(2)}vh`);
  scene.style.setProperty("--body-opacity", body.toFixed(3));
  scene.style.setProperty("--body-y", `${((1 - body) * 3).toFixed(2)}vh`);
}

function initEvidenceSequence() {
  const evidence = document.querySelector(".stage-evidence");
  const scenes = Array.from(document.querySelectorAll("[data-evidence-scene]"));

  if (!evidence || !scenes.length) {
    return;
  }

  if (reducedMotionQuery.matches || compactStageQuery.matches) {
    evidence.classList.add("is-static");
    scenes.forEach((scene) => setEvidenceSceneState(scene, 1, true));
    return;
  }

  let evidenceFrame = 0;

  function syncEvidence() {
    evidenceFrame = 0;

    const evidenceTop = window.scrollY + evidence.getBoundingClientRect().top;
    const range = Math.max(evidence.offsetHeight - window.innerHeight, 1);
    const progress = clamp((window.scrollY - evidenceTop) / range, 0, 1);
    const sceneSpan = 1 / scenes.length;

    scenes.forEach((scene, index) => {
      const localProgress = clamp(
        (progress - sceneSpan * index) / sceneSpan,
        0,
        1,
      );

      setEvidenceSceneState(scene, localProgress, index === scenes.length - 1);
    });
  }

  function queueEvidence() {
    if (evidenceFrame) {
      return;
    }

    evidenceFrame = window.requestAnimationFrame(syncEvidence);
  }

  syncEvidence();
  window.addEventListener("scroll", queueEvidence, { passive: true });
  window.addEventListener("resize", queueEvidence);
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

initLenis();
initReveal();
initTurn();
initManifestoStack();
initEvidenceSequence();
initStageRhythm();
