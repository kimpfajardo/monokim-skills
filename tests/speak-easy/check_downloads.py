"""Compare the Speak Easy release files with this checkout."""

import sys
from pathlib import Path
from zipfile import ZipFile

if len(sys.argv) != 2:
    raise SystemExit("Pass the directory containing speak-easy.txt and speak-easy.zip")

downloads = Path(sys.argv[1])
root = Path(__file__).resolve().parents[2]
folder = root / "plugins/speak-easy/skills/speak-easy"
skill = (folder / "SKILL.md").read_text(encoding="utf-8")
text = (downloads / "speak-easy.txt").read_text(encoding="utf-8")
assert text == skill.split("```text\n", 1)[1].split("\n```", 1)[0]
assert 0 < len(text.replace("\n", "\r\n")) <= 1500
with ZipFile(downloads / "speak-easy.zip") as archive:
    files = {
        "LICENSE": root / "LICENSE",
        "SKILL.md": folder / "SKILL.md",
        "agents/openai.yaml": folder / "agents/openai.yaml",
    }
    assert sorted(archive.namelist()) == sorted(f"speak-easy/{name}" for name in files)
    for name, path in files.items():
        assert archive.read(f"speak-easy/{name}").decode() == path.read_text(encoding="utf-8")
print("Downloads match")
