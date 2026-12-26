"""Compare the Speak Easy release files with this checkout."""

import json
import sys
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
for name in ("README.md", ".claude-plugin/plugin.json", ".codex-plugin/plugin.json"):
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
print("Downloads match")
