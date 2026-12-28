"""Compare the Speak Easy release files with this checkout."""

import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
from zipfile import ZipFile

if len(sys.argv) != 2:
    raise SystemExit("Pass the directory containing speak-easy.txt and the Speak Easy ZIPs")

downloads = Path(sys.argv[1])
root = Path(__file__).resolve().parents[2]
plugin = root / "plugins/speak-easy"
folder = plugin / "skills/speak-easy"
claude = json.loads((plugin / ".claude-plugin/plugin.json").read_bytes())
codex = json.loads((plugin / ".codex-plugin/plugin.json").read_bytes())
for key in ("name", "version", "description", "license"):
    assert codex[key] == claude[key], f"Plugin manifests disagree on {key}"
icon = folder / "assets/icon.png"
assert plugin / claude["icon"] == icon
for key in ("composerIcon", "logo"):
    assert plugin / codex["interface"][key] == icon
skill = (folder / "SKILL.md").read_text(encoding="utf-8")
text = (downloads / "speak-easy.txt").read_text(encoding="utf-8")
assert text == skill.split("```text\n", 1)[1].split("\n```", 1)[0]
assert 0 < len(text.replace("\n", "\r\n")) <= 1500
conversation = skill.split("## In conversation\n", 1)[1].split("\n## ", 1)[0].strip()
assert conversation and conversation not in text
setup = (plugin / "skills/speak-easy-style/SKILL.md").read_text(encoding="utf-8")
template = setup.split("```text\n", 1)[1].split("\n```", 1)[0]
assert template in (plugin / "README.md").read_text(encoding="utf-8"), "README style prompt is out of date"
card = template.split("## How I write", 1)[0]
# A free ChatGPT account holds 1,500 characters and the personal part may use 650.
assert len(card.replace("\n", "\r\n")) <= 850
files = {
    "speak-easy": ("SKILL.md", "agents/openai.yaml", "assets/icon.png"),
    "speak-easy-check": ("SKILL.md", "agents/openai.yaml"),
    "speak-easy-style": ("SKILL.md", "agents/openai.yaml"),
    "speak-easy-ui": ("SKILL.md", "agents/openai.yaml"),
}
bundle = {"LICENSE": root / "LICENSE"}
for name in ("README.md", ".claude-plugin/plugin.json", ".codex-plugin/plugin.json", "hooks/hooks.json", "hooks/replies.sh"):
    bundle[name] = plugin / name
for name, paths in files.items():
    source = plugin / "skills" / name
    bundle |= {f"skills/{name}/{path}": source / path for path in paths}
    with ZipFile(downloads / f"{name}.zip") as archive:
        assert sorted(archive.namelist()) == sorted(f"{name}/{path}" for path in ("LICENSE", *paths))
        for path in paths:
            assert archive.read(f"{name}/{path}") == (source / path).read_bytes(), path
        assert archive.read(f"{name}/LICENSE") == (root / "LICENSE").read_bytes()
with ZipFile(downloads / "speak-easy-plugin.zip") as archive:
    assert sorted(archive.namelist()) == sorted(bundle)
    for name, path in bundle.items():
        assert archive.read(name) == path.read_bytes(), name

# Exercise the checkout, never commands from a downloaded archive.
with tempfile.TemporaryDirectory() as tmp:
    installed = shutil.copytree(plugin, Path(tmp) / "Speak Easy")
    hooks = json.loads((installed / "hooks/hooks.json").read_bytes())["hooks"]
    assert set(hooks) == {"SessionStart", "UserPromptSubmit"}

    def run_hook(event, **payload):
        group, = hooks[event]
        assert "matcher" not in group
        command, = group["hooks"]
        assert command["type"] == "command"
        return subprocess.run(
            ["sh", "-c", command["command"]], cwd=tmp, env={"CLAUDE_PLUGIN_ROOT": str(installed)},
            input=json.dumps({"hook_event_name": event, **payload}), text=True,
            capture_output=True, timeout=command["timeout"],
        )

    for source in ("startup", "resume", "clear", "compact", "fork"):
        start = run_hook("SessionStart", source=source)
        start.check_returncode()
        assert start.stdout.count(text) == 1 and "## Hear the difference" not in start.stdout
        assert start.stdout.count(conversation) == 1
    reminder = run_hook("UserPromptSubmit", prompt="Why did the invite fail?")
    reminder.check_returncode()
    assert reminder.stdout.startswith("Apply Speak Easy") and len(reminder.stdout) < 300
    for prompt in ("Repeat exactly: PRIVATE", "Tell me more.", "Return raw JSON.", ""):
        again = run_hook("UserPromptSubmit", prompt=prompt)
        again.check_returncode()
        assert again.stdout == reminder.stdout
    for malformed in ("```text\nUnclosed block", skill.replace(text, ""), skill.replace("## In conversation", "## Other")):
        (installed / "skills/speak-easy/SKILL.md").write_text(malformed, encoding="utf-8")
        broken = run_hook("SessionStart", source="startup")
        assert broken.returncode == 1 and not broken.stdout
print("Downloads match and reply hooks passed")
