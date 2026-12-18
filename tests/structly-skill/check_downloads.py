"""Check the standalone Structly skill and full plugin ZIP against their release file lists."""

import json
import sys
from pathlib import Path
from zipfile import ZipFile

if len(sys.argv) != 2:
    raise SystemExit("Pass the directory containing structly-skill.zip")

root = Path(__file__).resolve().parents[2]
plugin = root / "plugins/structly-skill"
skill = plugin / "skills/structly-skill"
claude = json.loads((plugin / ".claude-plugin/plugin.json").read_bytes())
codex = json.loads((plugin / ".codex-plugin/plugin.json").read_bytes())
for key in ("name", "version", "description", "license"):
    assert codex[key] == claude[key], f"Plugin manifests disagree on {key}"

files = {
    "LICENSE": root / "LICENSE",
    "SKILL.md": skill / "SKILL.md",
    "scripts/report.mjs": skill / "scripts/report.mjs",
    "agents/openai.yaml": skill / "agents/openai.yaml",
    "assets/icon.png": skill / "assets/icon.png",
}
with ZipFile(Path(sys.argv[1]) / "structly-skill.zip") as archive:
    assert sorted(archive.namelist()) == sorted(f"structly-skill/{name}" for name in files)
    for name, path in files.items():
        assert archive.read(f"structly-skill/{name}") == path.read_bytes(), name
bundle = {
    "LICENSE": root / "LICENSE",
    "README.md": plugin / "README.md",
    ".claude-plugin/plugin.json": plugin / ".claude-plugin/plugin.json",
    ".codex-plugin/plugin.json": plugin / ".codex-plugin/plugin.json",
}
bundle.update({f"skills/structly-skill/{name}": source for name, source in files.items() if name != "LICENSE"})
for name in ("structly-recheck", "structly-sweep"):
    for path in ("SKILL.md", "agents/openai.yaml"):
        key = f"skills/{name}/{path}"
        bundle[key] = plugin / key
with ZipFile(Path(sys.argv[1]) / "structly-skill-plugin.zip") as archive:
    assert sorted(archive.namelist()) == sorted(bundle)
    for name, path in bundle.items():
        assert archive.read(name) == path.read_bytes(), name
print("Structly standalone and plugin ZIPs match")
