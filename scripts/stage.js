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

initReveal();
initTurn();
