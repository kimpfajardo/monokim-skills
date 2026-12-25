"""Build a ZIP for each skill that works alone, optional text instructions and a full plugin ZIP for multi-skill installs."""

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

out.mkdir(parents=True, exist_ok=True)
skills = sorted(path.parent for path in (plugin / "skills").glob("*/SKILL.md"))
for each in skills:
    # A skill that reaches into a sibling folder only works inside the full plugin.
    if each != folder and b"../" in (each / "SKILL.md").read_bytes():
        continue
    with ZipFile(out / f"{each.name}.zip", "w", ZIP_DEFLATED) as archive:
        archive.write(root / "LICENSE", f"{each.name}/LICENSE")
        for path in sorted(each.rglob("*")):
            if path.is_file():
                archive.write(path, f"{each.name}/{path.relative_to(each).as_posix()}")
if len(skills) > 1:
    with ZipFile(out / f"{name}-plugin.zip", "w", ZIP_DEFLATED) as archive:
        archive.write(root / "LICENSE", "LICENSE")
        for path in sorted(plugin.rglob("*")):
            if path.is_file():
                archive.write(path, path.relative_to(plugin).as_posix())
block = skill.decode("utf-8").partition("```text\n")[2].partition("\n```")[0]
if block:
    (out / f"{name}.txt").write_bytes(block.encode("utf-8"))
print(f"Built {name} release files in {out}")
