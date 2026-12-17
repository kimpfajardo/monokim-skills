"""Build one plugin's release files: a skill ZIP and, when SKILL.md has a text block, a .txt copy."""

import sys
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

if len(sys.argv) != 3:
    raise SystemExit("Usage: uv run scripts/release.py <plugin-name> <output-directory>")

name, out = sys.argv[1], Path(sys.argv[2])
root = Path(__file__).resolve().parents[1]
folder = root / "plugins" / name / "skills" / name
skill = (folder / "SKILL.md").read_bytes()
if b"\r" in skill:
    raise SystemExit("Check the files out again with LF line endings before building")

files = {"LICENSE": root / "LICENSE"}
files |= {p.relative_to(folder).as_posix(): p for p in sorted(folder.rglob("*")) if p.is_file()}
out.mkdir(parents=True, exist_ok=True)
with ZipFile(out / f"{name}.zip", "w", ZIP_DEFLATED) as archive:
    for path, source in files.items():
        archive.write(source, f"{name}/{path}")
block = skill.decode("utf-8").partition("```text\n")[2].partition("\n```")[0]
if block:
    (out / f"{name}.txt").write_bytes(block.encode("utf-8"))
print(f"Built {name} release files in {out}")
