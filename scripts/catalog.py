# /// script
# requires-python = ">=3.11"
# dependencies = ["pyyaml==6.0.3"]
# ///
"""Build or check the marketplace from independently versioned plugins."""

import argparse
import json
import re
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / ".claude-plugin/marketplace.json"


def entry(folder: Path) -> dict:
    name = folder.name
    if len(name) > 64 or not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", name):
        raise ValueError(f"Invalid plugin name: {name}")
    if folder.is_symlink() or any(p.is_symlink() for p in folder.rglob("*")):
        raise ValueError(f"{name}: keep all plugin files inside the package without symlinks")

    manifest = json.loads((folder / ".claude-plugin/plugin.json").read_text(encoding="utf-8"))
    if not isinstance(manifest, dict) or manifest.get("name") != name:
        raise ValueError(f"{name}: plugin name must match the folder")
    version = manifest.get("version")
    component = r"(?:0|[1-9][0-9]*)"
    if not isinstance(version, str) or not re.fullmatch(rf"{component}\.{component}\.{component}", version):
        raise ValueError(f"{name}: set an X.Y.Z release version")
    if manifest.get("license") != "MIT":
        raise ValueError(f"{name}: declare the MIT license in plugin.json")
    description = manifest.get("description")
    if not isinstance(description, str) or not description.strip():
        raise ValueError(f"{name}: add a plugin description")
    if not (folder / "README.md").read_text(encoding="utf-8").strip():
        raise ValueError(f"{name}: add usage instructions")

    skills = folder / "skills"
    if not (skills / name / "SKILL.md").is_file():
        raise ValueError(f"{name}: missing primary skills/{name}/SKILL.md")
    for skill in folder.rglob("SKILL.md"):
        if skill.parent.parent != skills:
            raise ValueError(f"{name}: put each skill under skills/<name>/SKILL.md")
        validate_skill(skill)
    return {"name": name, "source": f"./plugins/{name}", "description": description}


def validate_skill(skill: Path) -> None:
    name = skill.parent.name
    if len(name) > 64 or not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", name):
        raise ValueError(f"Invalid skill name: {name}")
    text = skill.read_text(encoding="utf-8")
    header, separator, body = text.removeprefix("---\n").partition("\n---\n")
    if not text.startswith("---\n") or not separator or not body.strip():
        raise ValueError(f"{name}: expected YAML frontmatter and skill instructions")
    metadata = yaml.safe_load(header)
    if not isinstance(metadata, dict) or metadata.get("name") != name:
        raise ValueError(f"{name}: skill name must match the folder")
    trigger = metadata.get("description")
    if not isinstance(trigger, str) or not 1 <= len(trigger.strip()) <= 1024:
        raise ValueError(f"{name}: skill description must be 1–1024 characters")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="refresh the marketplace after validation")
    args = parser.parse_args()
    plugins = ROOT / "plugins"
    if plugins.is_symlink() or (plugins.exists() and not plugins.is_dir()):
        raise ValueError("Expected a local plugins directory")
    catalog = {
        "name": "monokim-skills",
        "description": "Individually installable agent skills by monokim.",
        "owner": {"name": "monokim"},
        "plugins": [entry(p) for p in sorted(plugins.glob("*")) if p.is_dir()],
    }
    output = json.dumps(catalog, indent=2, ensure_ascii=False) + "\n"
    if args.write:
        CATALOG.parent.mkdir(exist_ok=True)
        CATALOG.write_text(output, encoding="utf-8")
    elif not CATALOG.is_file() or CATALOG.read_text(encoding="utf-8") != output:
        raise SystemExit("Marketplace out of date. Run uv run scripts/catalog.py --write")
    print(f"Catalog OK ({len(catalog['plugins'])} plugins)")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, yaml.YAMLError) as exc:
        raise SystemExit(str(exc)) from exc
