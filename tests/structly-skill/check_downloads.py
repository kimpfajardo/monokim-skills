"""Check that the Structly ZIP contains the installed reader and its skill files."""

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
print("Structly ZIP matches")
