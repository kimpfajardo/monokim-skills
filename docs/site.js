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
      if (dialog === speak) showGuide("setup");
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

const repo = "kimpfajardo/monokim-skills";
const github = "https://github.com/" + repo;
const clients = {
  codex: { name: "Codex", mode: "plugin", proof: "CLI install verified in 0.177.3" },
  claude: { name: "Claude Code", mode: "plugin", proof: "Install verified in 2.1.332" },
  cursor: {
    name: "Cursor / Grok Build",
    docs: "https://docs.grok.com/build/agents-window/skills",
    proof: "Desktop import untested",
    check: "Reload and check Customize → Skills. In chat, type /{skill} followed by your request.",
  },
  grok: {
    name: "Grok Build Terminal",
    docs: "https://docs.grok.com/build/features/skills-plugins-marketplaces",
    proof: "Discovery verified in 2.0.25",
    check: "Run grok inspect and look for {skill}. Start a new session.",
    rules: "~/.grok/AGENTS.md",
  },
  gemini: {
    name: "Gemini CLI",
    docs: "https://geminicli.com/docs/cli/using-agent-skills/",
    proof: "Install verified in 0.74.1",
    check: "Run gemini skills list and look for {skill}. In an open session, enter /skills reload.",
    rules: "~/.gemini/GEMINI.md",
  },
  antigravity: {
    name: "Antigravity",
    docs: "https://antigravity.google/docs/customization-discovery/",
    proof: "CLI install verified in 1.6.4",
    check: "Run agy plugin list to check the installation. In a new session, type /skills and look for {skill}.",
    rules: "~/.gemini/GEMINI.md",
  },
  copilot: {
    name: "GitHub Copilot CLI",
    docs: "https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills",
    proof: "Discovery verified in 1.0.129",
    check: "Run /skills reload in Copilot, then /skills list. Look for {skill}.",
    rules: "~/.copilot/copilot-instructions.md",
  },
  opencode: {
    name: "OpenCode",
    docs: "https://opencode.ai/docs/skills/",
    proof: "Discovery verified in 1.19.6",
    check: "Run opencode debug skill and look for {skill}. Restart OpenCode to load it.",
    rules: "~/.config/opencode/AGENTS.md",
  },
  pi: {
    name: "Pi",
    docs: "https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/skills.md",
    proof: "Discovery verified in 1.12.0",
    check: "Enter /reload, then /skill:{skill} followed by your request.",
    rules: "~/.pi/agent/AGENTS.md",
  },
  qwen: {
    name: "Qwen Code",
    docs: "https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/",
    proof: "Discovery verified in 0.33.1",
    check: "Start a new session, enter /skills and look for {skill}.",
    rules: "~/.qwen/QWEN.md",
  },
  cline: {
    name: "Cline CLI",
    docs: "https://docs.cline.bot/customization/skills",
    proof: "Skill loader verified in Cline Core 0.2.3",
    check: "Start a new session and enter /{skill} followed by your request.",
    rules: "~/.agents/AGENTS.md (shared across compatible clients)",
  },
  goose: {
    name: "goose",
    docs: "https://goose-docs.ai/docs/guides/context-engineering/using-skills/",
    proof: "Discovery verified in 1.64.0",
    check: "Run goose skills list and look for {skill}. Start a new session.",
    rules: "~/.config/goose/.goosehints",
  },
  kimi: {
    name: "Kimi Code 2.x",
    docs: "https://www.kimi.com/code/docs/en/kimi-code-cli/customization/skills",
    proof: "Discovery verified in 2.11.1",
    check: "Start a new session and enter /skill:{skill} followed by your request.",
    rules: "~/.agents/AGENTS.md (shared across compatible clients)",
  },
  openclaw: {
    name: "OpenClaw",
    docs: "https://docs.openclaw.ai/tools/skills",
    proof: "Discovery verified in 2026.12.22",
    check: "Run openclaw skills list --eligible and look for {skill}. Start a new session.",
    rules: "your personal agent’s instructions",
  },
  vibe: {
    name: "Mistral Vibe",
    docs: "https://docs.mistral.ai/vibe/code/cli/skills",
    proof: "Skill loader verified in 3.2.9",
    check: "Enter /reload, then /skills. Try /{skill} followed by your request.",
    rules: "your personal Vibe instructions",
  },
  other: {
    name: "Other agents",
    docs: "https://agentskills.io/specification",
    check: "Restart your assistant and check its skill list for {skill}.",
    rules: "your assistant’s personal instructions",
  },
  web: { name: "Gemini web", mode: "browser" },
  chat: { name: "ChatGPT / Claude chat", mode: "browser" },
};

// User-scope destinations checked with GitHub CLI 2.108.0 on macOS.
const folders = {
  "AdaL": "~/.adal/skills/",
  "Amp": "~/.config/agents/skills/",
  "Augment": "~/.augment/skills/",
  "CodeBuddy": "~/.codebuddy/skills/",
  "Command Code": "~/.commandcode/skills/",
  "Continue": "~/.continue/skills/",
  "Cortex Code": "~/.snowflake/cortex/skills/",
  "Crush": "~/.config/crush/skills/",
  "Deep Agents": "~/.deepagents/agent/skills/",
  "Devin": "~/.devin/skills/",
  "Droid": "~/.factory/skills/",
  "Firebender": "~/.firebender/skills/",
  "IBM Bob": "~/.bob/skills/",
  "Junie": "~/.junie/skills/",
  "Kilo Code": "~/.kilocode/skills/",
  "Kiro CLI": "~/.kiro/skills/",
  "Kode": "~/.kode/skills/",
  "MCPJam": "~/.mcpjam/skills/",
  "Mux": "~/.mux/skills/",
  "Neovate": "~/.neovate/skills/",
  "OpenHands": "~/.openhands/skills/",
  "Pochi": "~/.pochi/skills/",
  "Qoder": "~/.qoder/skills/",
  "Replit": "~/.config/agents/skills/",
  "Roo Code": "~/.roo/skills/",
  "Trae": "~/.trae/skills/",
  "Trae CN": "~/.trae-cn/skills/",
  "Warp": "~/.agents/skills/",
  "WordPress Studio": "~/.studio/skills/",
  "Zencoder": "~/.zencoder/skills/",
  "iFlow CLI": "~/.iflow/skills/"
};

for (const dialog of document.querySelectorAll(".install-guide")) {
  const skill = dialog.id;
  const writing = skill === "speak-easy";
  const release = github + "/releases/download/" + (writing ? "speak-easy--v2.8.0" : "structly-skill--v1.1.0");
  const picker = dialog.querySelector("select");
  for (const [key, client] of Object.entries(clients)) {
    if (writing || client.mode !== "browser") picker.add(new Option(client.name, key));
  }
  const group = document.createElement("optgroup");
  group.label = "More assistants · folder setup";
  for (const name of Object.keys(folders)) group.append(new Option(name, name));
  picker.append(group);
  for (const type of ["local", "plugin"]) {
    dialog.querySelector("." + type + "-install").append(select("#" + type + "-steps").content.cloneNode(true));
  }
  for (const link of dialog.querySelectorAll("[data-bundle]")) {
    link.href = release + (writing ? "/speak-easy-skills.zip" : "/structly-skills.zip");
  }
  for (const link of dialog.querySelectorAll("[data-archive]")) {
    link.href = release + (writing ? "/speak-easy-agent-plugin.zip" : "/structly-agent-plugin.zip");
  }
  for (const link of dialog.querySelectorAll("[data-rules]")) link.href = release + "/speak-easy.txt";
  for (const count of dialog.querySelectorAll("[data-count]")) count.textContent = writing ? "four" : "three";
  dialog.querySelector("[data-plugin]").textContent = skill;
  dialog.querySelector("[data-update]").href = github + "/tree/main/plugins/" + skill + "#update";

  const snippet = select("#commands").content.firstElementChild.cloneNode(true);
  const text = snippet.querySelector("code");
  const copy = snippet.querySelector(".copy");
  const label = copy.querySelector("span");
  let timer, copyLabel;
  function reset() {
    clearTimeout(timer);
    label.textContent = copyLabel;
  }
  function showClient() {
    const destination = folders[picker.value];
    const key = destination ? "other" : picker.value;
    dialog.querySelector("[data-target]").textContent = destination || "your assistant’s skills directory";
    const client = clients[key];
    const mode = client.mode || "local";
    const visible = new Set([key, mode]);
    if (mode !== "browser") visible.add("agent");
    if (key !== "chat") visible.add("checker");
    if (mode === "local") {
      if (key !== "cursor") visible.add("portable");
      if (!["cursor", "other"].includes(key)) visible.add("zip");
      if (visible.has("zip") && !["gemini", "antigravity"].includes(key)) visible.add("shared");
      const docs = dialog.querySelector("[data-docs]");
      docs.href = client.docs;
      docs.textContent = key === "other" ? "Agent Skills format" : client.name + " guide";
      dialog.querySelector("[data-check]").textContent = client.check.replace("{skill}", skill);
      if (writing) dialog.querySelector("[data-destination]").textContent = client.rules || "";
      const folder = key === "gemini" ? "~/.gemini/skills/" : "~/.agents/skills/";
      dialog.querySelector("[data-folder]").textContent = folder;
      dialog.querySelector("[data-example]").textContent = folder + skill + "/SKILL.md";
    }
    for (const proof of dialog.querySelectorAll("[data-proof]")) {
      proof.textContent = destination
        ? " · Install path checked with GitHub CLI on macOS. Client untested."
        : client.proof ? " · " + client.proof : "";
    }
    for (const help of dialog.querySelectorAll("[data-help]")) help.hidden = !visible.has(help.dataset.help);
    dialog.querySelector("details").open = false;
    snippet.remove();
    copyLabel = "Copy command";
    if (mode === "plugin") {
      const action = key === "codex" ? "add" : "install";
      text.textContent = `${key} plugin marketplace add ${repo}\n${key} plugin ${action} ${skill}@monokim-skills`;
      copyLabel = "Copy commands";
    } else if (key === "cursor") {
      text.textContent = github;
      copyLabel = "Copy address";
    } else if (key === "gemini") {
      text.textContent = `gemini skills install ${github}.git --path plugins/${skill}/skills`;
    } else if (key === "antigravity") {
      text.textContent = "agy plugin install .";
    } else if (visible.has("shared")) {
      const pattern = writing ? "speak-easy*" : "structly-*";
      text.textContent = `npx skills@1.12.2 add ${repo} -g -a universal -s "${pattern}" --copy`;
    }
    if (mode !== "browser" && key !== "other") {
      dialog.querySelector("." + mode + "-install [data-commands]").append(snippet);
    }
    dialog.querySelector(".guide-content:not([inert])").scrollTop = 0;
    reset();
  }
  picker.onchange = showClient;
  showClient();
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
function showGuide(screen) {
  for (const part of speak.querySelectorAll("[data-screen]")) {
    const inactive = part.dataset.screen !== screen;
    part.toggleAttribute("inert", inactive);
    part.setAttribute("aria-hidden", String(inactive));
  }
  speak.querySelector(".guide-content:not([inert])").scrollTop = 0;
  speak.scrollTop = 0;
  if (speak.open) select("#speak-easy-title").focus({ preventScroll: true });
}
guideButton.onclick = () => showGuide(select("#speak-usage").hasAttribute("inert") ? "usage" : "setup");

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
