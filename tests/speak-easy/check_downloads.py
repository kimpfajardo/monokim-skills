"""Compare the Speak Easy release files with this checkout."""

import json
import sys
from pathlib import Path
from zipfile import ZipFile

if len(sys.argv) != 2:
    raise SystemExit("Pass the directory containing speak-easy.txt and speak-easy.zip")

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
setup = (folder / "references/voice-setup.md").read_text(encoding="utf-8")
card = setup.split("```text\n", 1)[1].split("## How I write", 1)[0]
# A free ChatGPT account holds 1,500 characters and the personal part may use 650.
assert len(card.replace("\n", "\r\n")) <= 850
with ZipFile(downloads / "speak-easy.zip") as archive:
    files = {
        "LICENSE": root / "LICENSE",
        "SKILL.md": folder / "SKILL.md",
        "agents/openai.yaml": folder / "agents/openai.yaml",
        "assets/icon.png": icon,
        "references/voice-setup.md": folder / "references/voice-setup.md",
    }
    assert sorted(archive.namelist()) == sorted(f"speak-easy/{name}" for name in files)
    for name, path in files.items():
        assert archive.read(f"speak-easy/{name}") == path.read_bytes()
print("Downloads match")
