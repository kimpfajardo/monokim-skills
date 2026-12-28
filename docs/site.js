const select = (selector) => document.querySelector(selector);
const motion = matchMedia("(prefers-reduced-motion: reduce)");

if (typeof HTMLDialogElement !== "undefined") {
  let opener;
  for (const dialog of document.querySelectorAll("dialog")) {
    dialog.querySelector(".close").onclick = () => dialog.close();
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      if (!select("dialog[open]")) opener?.focus({ preventScroll: true });
    });
  }
  for (const control of document.querySelectorAll("[data-open]")) {
    control.onclick = (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const current = select("dialog[open]");
      if (current) current.close();
      else opener = control;
      const dialog = document.getElementById(control.dataset.open);
      if (dialog === speak) showUsage(false);
      if (dialog === structly) select("#skill-switch").click();
      dialog.showModal();
    };
  }
} else {
  select("nav button").hidden = true;
}

function bindSwitch(group, update) {
  const buttons = [...group.querySelectorAll("button")];
  for (const [index, button] of buttons.entries()) {
    button.onclick = () => {
      for (const other of buttons) other.setAttribute("aria-pressed", String(other === button));
      update(button);
    };
    button.onkeydown = (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const next =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? buttons.length - 1
            : (index + (event.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length;
      buttons[next].focus();
      buttons[next].click();
    };
  }
  update(group.querySelector('[aria-pressed="true"]'));
}

function commandArgument(value) {
  const span = document.createElement("span");
  span.textContent = value;
  return span;
}

for (const snippet of document.querySelectorAll(".snippet")) {
  const dialog = snippet.closest("dialog");
  const text = snippet.querySelector("code");
  const copy = snippet.querySelector(".copy");
  const label = copy.querySelector("span");
  let timer;
  function reset() {
    clearTimeout(timer);
    label.textContent = "Copy commands";
  }
  bindSwitch(dialog.querySelector("[data-tool]").parentElement, (button) => {
    const tool = button.dataset.tool;
    const action = tool === "codex" ? "add" : "install";
    text.replaceChildren(
      `${tool} plugin marketplace add `,
      commandArgument("kimpfajardo/monokim-skills"),
      `\n${tool} plugin ${action} `,
      commandArgument(`${dialog.id}@monokim-skills`),
    );
    for (const help of dialog.querySelectorAll("[data-help]")) help.hidden = help.dataset.help !== tool;
    dialog.querySelector(".guide-content")?.scrollTo(0, 0);
    reset();
  });
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(text.textContent);
      label.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(text);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = "Selected · Copy manually";
    }
    clearTimeout(timer);
    timer = setTimeout(reset, 2400);
  };
}

const speak = select("#speak-easy");
const guideButton = speak.querySelector(".guide-nav button");
function showUsage(usage) {
  const heading = select("#speak-easy-title");
  select("#speak-setup").hidden = usage;
  select("#speak-usage").hidden = !usage;
  heading.textContent = usage ? "Using Speak Easy" : "Install Speak Easy";
  guideButton.querySelector("span").textContent = usage ? "Back to installation" : "How to use Speak Easy";
  speak.querySelector(".guide-content").scrollTop = 0;
  speak.scrollTop = 0;
  if (speak.open) heading.focus({ preventScroll: true });
}
guideButton.onclick = () => showUsage(select("#speak-usage").hidden);

const structly = select("#structly-skill");
bindSwitch(structly.querySelector(".segment"), (button) => {
  for (const panel of structly.querySelectorAll("section")) {
    panel.toggleAttribute("inert", panel.id !== button.getAttribute("aria-controls"));
  }
  for (const content of structly.querySelectorAll(".guide-content")) content.scrollTop = 0;
  structly.scrollTop = 0;
});

bindSwitch(select(".daytime"), (button) => {
  const night = button.dataset.time === "dark";
  select(".page").classList.toggle("night", night);
  select(".brand").src = night ? "assets/lockup-color.svg" : "assets/lockup-color-light.svg";
});

for (const panel of document.querySelectorAll(".glass")) {
  panel.addEventListener("pointermove", (event) => {
    if (motion.matches || event.pointerType === "touch") return;
    const bounds = panel.getBoundingClientRect();
    panel.style.setProperty("--lx", event.clientX - bounds.left + "px");
    panel.style.setProperty("--ly", event.clientY - bounds.top + "px");
  });
}
