"""Compare the Plainspoken release files with this checkout."""

import sys
from pathlib import Path
from zipfile import ZipFile

if len(sys.argv) != 2:
    raise SystemExit("Pass the directory containing plainspoken.txt and plainspoken.zip")

downloads = Path(sys.argv[1])
root = Path(__file__).resolve().parents[2]
skill = (root / "plugins/plainspoken/skills/plainspoken/SKILL.md").read_text(encoding="utf-8")
text = (downloads / "plainspoken.txt").read_text(encoding="utf-8")
assert text == skill.split("```text\n", 1)[1].split("\n```", 1)[0]
assert 0 < len(text.replace("\n", "\r\n")) <= 1500
with ZipFile(downloads / "plainspoken.zip") as archive:
    assert sorted(archive.namelist()) == ["plainspoken/LICENSE", "plainspoken/SKILL.md"]
    assert archive.read("plainspoken/SKILL.md").decode() == skill
    assert archive.read("plainspoken/LICENSE").decode() == (root / "LICENSE").read_text(encoding="utf-8")
print("Downloads match")
