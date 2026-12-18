"""Exercise the public commands without putting test skills in the marketplace."""

import json
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path


class CatalogTest(unittest.TestCase):
    def test_add_update_and_validate(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            script = Path(__file__).resolve().parents[1] / "scripts/catalog.py"
            (root / "scripts").mkdir()
            shutil.copy(script, root / "scripts")

            def run(*args, success=True):
                result = subprocess.run(
                    ["uv", "run", "scripts/catalog.py", *args], cwd=root, capture_output=True, text=True
                )
                self.assertEqual(result.returncode == 0, success, result.stderr)

            catalog = root / ".claude-plugin/marketplace.json"
            run("--write")
            self.assertEqual(json.loads(catalog.read_bytes())["plugins"], [])
            for name in ("test-b", "test-a"):
                folder = root / "plugins" / name
                manifest = folder / ".claude-plugin/plugin.json"
                manifest.parent.mkdir(parents=True)
                data = {"name": name, "description": name, "version": "1.0.0", "license": "MIT"}
                manifest.write_text(json.dumps(data), encoding="utf-8")
                (folder / "README.md").write_text(name, encoding="utf-8")
                skill = folder / "skills" / name / "SKILL.md"
                skill.parent.mkdir(parents=True)
                skill.write_text(f"---\nname: {name}\ndescription: Test\n---\nTest\n", encoding="utf-8")
                run(success=False)
                run("--write")
                run()

            before = catalog.read_bytes()
            entries = json.loads(before)["plugins"]
            self.assertEqual([p["source"] for p in entries], ["./plugins/test-a", "./plugins/test-b"])
            extra = folder / "skills/companion/SKILL.md"
            extra.parent.mkdir()
            extra.write_text("---\nname: companion\ndescription: Another task\n---\nTest\n", encoding="utf-8")
            run()
            extra.write_text(extra.read_text().replace("name: companion", "name: other"), encoding="utf-8")
            run("--write", success=False)
            extra.unlink()
            skill.write_text("---\nname: wrong\ndescription: Test\n---\nTest\n", encoding="utf-8")
            run("--write", success=False)
            self.assertEqual(catalog.read_bytes(), before)


if __name__ == "__main__":
    unittest.main()
