const memberCountStorageKey = "aba-member-count";
const memberCountBase = 1;
const countedTokenPrefix = "aba-counted-token:";

function readMemberCount() {
  try {
    const count = Number(window.localStorage.getItem(memberCountStorageKey));

    if (Number.isFinite(count) && count >= memberCountBase) {
      return count;
    }
  } catch {
    return memberCountBase;
  }

  return memberCountBase;
}

function saveMemberCount(count) {
  try {
    window.localStorage.setItem(memberCountStorageKey, String(count));
  } catch {
    return;
  }
}

function renderMemberCount(count = readMemberCount()) {
  document.querySelectorAll("[data-member-count]").forEach((node) => {
    node.textContent = String(count);
  });
}

function createJoinToken() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function countJoinOnce(token) {
  if (!token) {
    return readMemberCount();
  }

  const tokenKey = `${countedTokenPrefix}${token}`;

  try {
    if (window.localStorage.getItem(tokenKey)) {
      return readMemberCount();
    }

    const nextCount = readMemberCount() + 1;
    saveMemberCount(nextCount);
    window.localStorage.setItem(tokenKey, "1");
    return nextCount;
  } catch {
    const nextCount = readMemberCount() + 1;
    saveMemberCount(nextCount);
    return nextCount;
  }
}

function initCheckPage() {
  const feedback = document.querySelector("[data-join-feedback]");
  const options = Array.from(document.querySelectorAll("[data-suspect]"));
  const selectButton = document.querySelector("[data-join-select]");

  if (!feedback || !options.length) {
    return;
  }

  let selectedSuspect = "";

  options.forEach((option) => {
    option.addEventListener("click", (event) => {
      event.preventDefault();
      options.forEach((node) => node.classList.remove("is-selected", "is-rejected"));
      option.classList.add("is-selected");
      selectedSuspect = option.dataset.suspect || "";
      feedback.textContent = "";
    });
  });

  if (!selectButton) {
    return;
  }

  selectButton.addEventListener("click", () => {
    if (selectedSuspect === "broccoli") {
      window.location.href = "join-nickname.html";
      return;
    }

    const selectedOption = options.find(
      (option) => option.dataset.suspect === selectedSuspect,
    );

    options.forEach((node) => node.classList.remove("is-rejected"));

    if (selectedOption) {
      selectedOption.classList.add("is-rejected");
    }

    feedback.textContent = selectedSuspect
      ? "Not currently under surveillance. Look again."
      : "Select a specimen first.";
  });
}

function initNicknamePage() {
  const form = document.querySelector("[data-join-form]");
  const input = document.querySelector("[data-join-nickname]");
  const tokenInput = document.querySelector("[data-join-token]");

  if (!form || !input || !tokenInput) {
    return;
  }

  tokenInput.value = createJoinToken();

  input.addEventListener("input", () => {
    input.setCustomValidity("");
  });

  form.addEventListener("submit", (event) => {
    const nickname = input.value.trim();

    if (!nickname) {
      input.setCustomValidity("Leave only a nickname.");
    }

    if (!input.reportValidity()) {
      event.preventDefault();
      return;
    }

    input.value = nickname;
  });
}

function initCompletePage() {
  const params = new URLSearchParams(window.location.search);
  const nickname = params.get("nickname")?.trim() || "visitor";
  const token = params.get("token") || "";
  const aliasTarget = document.querySelector("[data-join-alias]");
  const counted = countJoinOnce(token);

  if (aliasTarget) {
    aliasTarget.textContent = nickname;
  }

  renderMemberCount(counted);
}

renderMemberCount();
initCheckPage();
initNicknamePage();
initCompletePage();
