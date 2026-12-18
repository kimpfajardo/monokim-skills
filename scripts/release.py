"""Build the primary skill, optional text instructions and a full plugin ZIP for multi-skill installs."""

import sys
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

if len(sys.argv) != 3:
    raise SystemExit("Usage: uv run scripts/release.py <plugin-name> <output-directory>")

name, out = sys.argv[1], Path(sys.argv[2])
root = Path(__file__).resolve().parents[1]
plugin = root / "plugins" / name
folder = plugin / "skills" / name
skill = (folder / "SKILL.md").read_bytes()
if b"\r" in skill:
    raise SystemExit("Check the files out again with LF line endings before building")

files = {"LICENSE": root / "LICENSE"}
files |= {p.relative_to(folder).as_posix(): p for p in sorted(folder.rglob("*")) if p.is_file()}
out.mkdir(parents=True, exist_ok=True)
with ZipFile(out / f"{name}.zip", "w", ZIP_DEFLATED) as archive:
    for path, source in files.items():
        archive.write(source, f"{name}/{path}")
if any(path.parent != folder for path in (plugin / "skills").glob("*/SKILL.md")):
    with ZipFile(out / f"{name}-plugin.zip", "w", ZIP_DEFLATED) as archive:
        archive.write(root / "LICENSE", "LICENSE")
        for path in sorted(plugin.rglob("*")):
            if path.is_file():
                archive.write(path, path.relative_to(plugin).as_posix())
block = skill.decode("utf-8").partition("```text\n")[2].partition("\n```")[0]
if block:
    (out / f"{name}.txt").write_bytes(block.encode("utf-8"))
print(f"Built {name} release files in {out}")
