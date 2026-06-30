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

let lenis = null;
let lenisFrame = 0;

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

function initJoinFlow() {
  const startButton = document.querySelector("[data-join-start]");
  const panel = document.querySelector("[data-join-panel]");
  const options = Array.from(document.querySelectorAll("[data-suspect]"));
  const feedback = document.querySelector("[data-join-feedback]");
  const nicknameForm = document.querySelector("[data-join-step='nickname']");
  const nicknameInput = document.querySelector("#join-nickname-input");
  const backButton = document.querySelector("[data-join-back]");
  const aliasTarget = document.querySelector("[data-join-alias]");
  const steps = Array.from(document.querySelectorAll("[data-join-step]"));
  const joinHashes = {
    "#join-check": "challenge",
    "#join-nickname": "nickname",
    "#join-complete": "complete",
  };

  if (
    !startButton ||
    !panel ||
    !options.length ||
    !feedback ||
    !nicknameForm ||
    !nicknameInput ||
    !aliasTarget
  ) {
    return;
  }

  const scrollToJoin = () => {
    if (lenis) {
      lenis.scrollTo("#join");
      return;
    }

    document.querySelector("#join")?.scrollIntoView({ block: "start" });
  };

  const showStep = (name) => {
    steps.forEach((step) => {
      step.hidden = step.dataset.joinStep !== name;
      step.classList.toggle("is-active", step.dataset.joinStep === name);
    });
  };

  const goToJoinPage = (name) => {
    const hash = Object.entries(joinHashes).find((entry) => entry[1] === name)?.[0];

    panel.hidden = false;
    showStep(name);
    scrollToJoin();

    if (hash && window.location.hash !== hash) {
      window.history.pushState(null, "", hash);
    }
  };

  const syncJoinPageFromHash = () => {
    const step = joinHashes[window.location.hash];

    if (!step) {
      return;
    }

    panel.hidden = false;
    showStep(step);
    scrollToJoin();
  };

  const setSelectedOption = (selectedOption) => {
    options.forEach((option) => {
      const isSelected = option === selectedOption;
      option.classList.toggle("is-selected", isSelected);
      option.classList.remove("is-rejected");
      option.setAttribute("aria-pressed", String(isSelected));
    });
  };

  startButton.addEventListener("click", () => {
    feedback.classList.remove("is-approved");
    feedback.textContent = "";
    nicknameInput.value = "";
    nicknameInput.setCustomValidity("");
    options.forEach((option) => {
      option.classList.remove("is-selected", "is-rejected");
      option.setAttribute("aria-pressed", "false");
    });
    goToJoinPage("challenge");
    options[0].focus();
  });

  options.forEach((option) => {
    option.addEventListener("click", () => {
      setSelectedOption(option);

      if (option.dataset.suspect !== "broccoli") {
        option.classList.add("is-rejected");
        feedback.classList.remove("is-approved");
        feedback.textContent = "현재 감시 대상이 아닙니다. 다시 보십시오.";
        return;
      }

      feedback.classList.add("is-approved");
      feedback.textContent = "일치. 익명 접수 창을 엽니다.";
      goToJoinPage("nickname");
      nicknameInput.focus();
    });
  });

  backButton?.addEventListener("click", () => {
    feedback.classList.remove("is-approved");
    feedback.textContent = "";
    goToJoinPage("challenge");
    options[0].focus();
  });

  nicknameInput.addEventListener("input", () => {
    nicknameInput.setCustomValidity("");
  });

  nicknameForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nickname = nicknameInput.value.trim();

    if (!nickname) {
      nicknameInput.setCustomValidity("닉네임만 남기십시오.");
    }

    if (!nicknameInput.reportValidity()) {
      return;
    }

    aliasTarget.textContent = nickname;
    window.dispatchEvent(new CustomEvent("aba:member-joined", { detail: { nickname } }));
    goToJoinPage("complete");
  });

  window.addEventListener("hashchange", syncJoinPageFromHash);
  window.addEventListener("popstate", syncJoinPageFromHash);
  syncJoinPageFromHash();
}

initLenis();
initReveal();
initTurn();
initJoinFlow();
