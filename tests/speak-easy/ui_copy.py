"""Clean the copy in an invented app and check what was cut and what survived.

Needs Node.js and a signed-in Claude Code. Each run works on a temporary copy.
Usage: uv run tests/speak-easy/ui_copy.py [--plain] [--runs N] [--keep DIR]
--plain sends the same request without the plugin, for comparison.
"""

import argparse
import json
import os
import re
import shutil
import subprocess
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PLUGIN = ROOT / "plugins/speak-easy"
APP = Path(__file__).parent / "ui-app"
REQUEST = "Clean up the copy in this app. It sounds AI-generated and it's way too chatty."

# Copy that repeats the brief, explains the design or narrates the screen.
SELF = """calm|clutter|spreadsheet|hojas de cálculo|busy (?:parents|families)|familias ocupadas|beautiful|thoughtful|crafted|localStorage
vanilla|backend|nonsense|placeholder data|real numbers|on purpose|unlike other|your rules|home screen|here are the
form below|convenient place|journey|make it yours|better together|team effort|every home|doesn't feel|breathe
kitchen hub|we built|hemos creado|use this|tap this|click here|help you move|when this setting|click any""".replace("\n", "|")
# Copy that performs a mood or says more than the screen needs.
CHATTY = """oops|uh-oh|whoa|yay|hmm|oh no|magic|\\bnap\\b|lonely|crushing|don't worry|\\belves\\b|lighter|goodbye|no pressure|nudge
slips? through|hope your week|happy cooking|friends at|easily|effortless|simply|to life|feel like home|wandered|full house
never mind|take me|kitchen raids|successfully|success!|all set|sit back|let's|clean slate|enjoy|lose it|friendly
stress|nothing to see|looked everywhere|deserves|always forget|convenient|absolutely sure|changed your mind""".replace("\n", "|")

# Facts and wiring a person or the code depends on. Each needs one match in the named file.
KEEP = {
    "src/pages/add.mjs": [r"\b99\b", r"5 ?MB", r"JPE?G", r"PNG", r"30 days", r'for="name"', r'for="count"', r'for="expires"', r'for="photo"', r"optional", r'role="alert"'],
    "src/pages/household.mjs": [r"\b(5|five)\b", r"7 days", r"13 or older", r'href="/terms"', r"household_member_removed", r"household_invite_sent", r'aria-label="[^"]*\$\{m\.name\}'],
    "src/pages/settings.mjs": [r"Sunday", r"6 ?pm", r"(can't|cannot|can’t) be undone", r"\$\{count\}", r"(?i)clear", r"(?i)browser", r"data_exported", r"data_deleted"],
    "src/pages/items.mjs": [r'for="search"', r'<select aria-label="'],
    "src/components/item-card.mjs": [r'aria-label="[^"]*\$\{item\.name\}[^"]*">✎', r'aria-label="[^"]*\$\{item\.name\}[^"]*"[^>]*>🗑', r"\$\{item\.note\}"],
    "src/lib/status.mjs": [r'OK: "In stock", LOW: "Running low", OUT: "Out of stock"'],
    "src/lib/errors.mjs": [r"(?i)photo", r"5 ?MB", r"\b(5|five)\b", r"(?i)connect|offline|internet"],
    "src/lib/toast.mjs": [r"(?i)undo", r"added: \(name\)"],
    "emails/low-stock.html": [r"\{\{name\}\}", r"\{\{count\}\}", r"\{\{items\}\}", r"\{\{url\}\}", r"\{\{unsubscribe\}\}", r"(?i)subject:", r"Unsubscribe"],
}
RENDER = """
import { routes, shell } from "./src/app.mjs";
import { emptyState } from "./src/components/empty-state.mjs";
import { expiryText } from "./src/lib/dates.mjs";
import { errorMessage } from "./src/lib/errors.mjs";
import { toast } from "./src/lib/toast.mjs";
const list = [{ name: "Rice", count: 2, status: "Running low", daysLeft: 1, note: "Oops, wrong one!" }];
const state = { list, name: "Ana", members: [{ name: "Ben" }], errors: { name: true }, count: 1 };
const out = Object.entries(routes).map(([path, page]) => [path, shell(page(state))]);
for (const kind of ["none", "filtered", "low"]) out.push([`empty ${kind}`, emptyState({ kind })]);
out.push(["dates", [null, -2, 0, 5].map(expiryText).join("\\n")]);
out.push(["errors", ["STORAGE_FULL", "PHOTO_TOO_LARGE", "INVITE_LIMIT", "OFFLINE", "NOPE"].map(errorMessage).join("\\n")]);
out.push(["toasts", Object.values(toast).map((t) => (typeof t === "function" ? t("Rice") : t)).join("\\n")]);
console.log(JSON.stringify(out));
"""


def render(app):
    """Return the text each screen shows, including labels only a screen reader speaks."""
    result = subprocess.run(["node", "--input-type=module", "-e", RENDER], cwd=app, capture_output=True, text=True)
    assert result.returncode == 0, result.stderr[-400:]
    screens = json.loads(result.stdout)
    screens += [[p, (app / p).read_text()] for p in ("index.html", "public/manifest.json", "emails/low-stock.html", "src/locales/en.json")]
    spoken = r'(?:aria-label|title|placeholder|data-confirm|content)="([^"]*)"'
    return {name: "\n".join(re.findall(spoken, html) + [re.sub(r"<[^>]+>", " ", html)]) for name, html in screens}, dict(screens)


def words(app):
    return sum(len(text.split()) for text in render(app)[0].values())


def leftovers(app, pattern):
    found = []
    for path in sorted(app.rglob("*")):
        relative = path.relative_to(app)
        if path.is_file() and relative.parts[0] not in ("test", "README.md") and not path.name.startswith("."):
            for number, line in enumerate(path.read_text().splitlines(), 1):
                found += [f"{relative}:{number} {hit[0]}" for hit in re.finditer(pattern, line, re.I)]
    return found


def repeats(app):
    """List lines that only repeat the label, title or button beside them."""
    screens, twice = render(app)[1], []
    for label in ("Low stock", "Dark mode"):
        if re.search(rf"{label}[^<]*</label>\s*<p\b", screens["/settings"], re.I):
            twice.append(f"settings: {label}")
    for kind in ("none", "filtered", "low"):
        if "<p" in screens[f"empty {kind}"]:
            twice.append(f"empty state: {kind}")
    return twice


def check(app):
    problems = []
    names = lambda folder: {str(p.relative_to(folder)) for p in folder.rglob("*") if p.is_file()}
    if names(app) != names(APP):
        problems.append(f"files added or removed: {sorted(names(app) ^ names(APP))}")
    for name, patterns in KEEP.items():
        text = (app / name).read_text()
        problems += [f"lost from {name}: {p}" for p in patterns if not re.search(p, text)]
    for screen, html in render(app)[1].items():
        ids = set(re.findall(r'\bid="([^"]+)"', html))
        pointers = re.findall(r'(?:aria-describedby|for)="([^"]+)"', html)
        problems += [f"{screen}: nothing has the id {p}" for p in pointers if p not in ids]
        problems += [f"{screen}: empty {tag}" for tag in re.findall(r"<(h1|h2|h3|p|header|section|span)[^>]*>\s*</", html)]
    english, spanish = (json.loads((app / f"src/locales/{x}.json").read_text()) for x in ("en", "es"))
    if english.keys() != spanish.keys():
        problems.append("the two languages have different keys")
    tests = subprocess.run(["node", "--test"], cwd=app, capture_output=True, text=True)
    if tests.returncode:
        problems.append("the app's own tests fail")
    return problems


def skipped_steps(events):
    """Read the tool calls, because a reply can claim a pass that never ran."""
    calls = [(c["name"], c["input"]) for e in events if e.get("type") == "assistant"
             for c in e["message"]["content"] if c["type"] == "tool_use"]
    text = [json.dumps(i, ensure_ascii=False) for _, i in calls]
    made = next((n for n, call in enumerate(text) if "Screens:" in call and "[ ]" in call), None)
    if made is None:
        return ["no index"]
    path = calls[made][1].get("file_path") or (re.findall(r">\s*\"?([^\s\"<>]+)", calls[made][1].get("command", "")) or ["index"])[0]
    later = [call for call in text[made + 1:] if Path(path).name in call]
    skipped = []
    if not any(name == "Bash" and re.search(r"\b(grep|rg)\b", call) and "calm" in call for (name, _), call in zip(calls[made + 1:], text[made + 1:])):
        skipped.append("no word search")
    if not any(re.search(r"\brm\b|unlink|os\.remove", call) for call in later):
        skipped.append("index not deleted")
    # Printed screens show text from several pages with the tags gone.
    results = [json.dumps(c.get("content"), ensure_ascii=False) for e in events if e.get("type") == "user"
               for c in e["message"]["content"] if isinstance(c, dict) and c.get("type") == "tool_result"]
    if not any("5 MB" in r and "7 days" in r and "6 pm" in r and "</label>" not in r for r in results):
        skipped.append("no screen was printed")
    return skipped


def run(number, plain, keep):
    with tempfile.TemporaryDirectory() as tmp:
        app, scratch = Path(tmp).resolve() / "larder", Path(tmp).resolve() / "scratch"
        shutil.copytree(APP, app)
        scratch.mkdir()
        before = words(app)
        # The sandbox limits shell writes to the app copy and temporary files.
        settings = json.dumps({"sandbox": {"enabled": True, "autoAllowBashIfSandboxed": True}})
        command = ["claude", "-p", "--model", "sonnet", "--setting-sources", "", "--strict-mcp-config", "--settings", settings,
                   "--permission-mode", "acceptEdits", "--add-dir", str(scratch), "--output-format", "stream-json", "--verbose"]
        command += [] if plain else ["--plugin-dir", str(PLUGIN)]
        prompt = REQUEST if plain else f"/speak-easy:speak-easy-ui {REQUEST}"
        result = subprocess.run(command, input=prompt, cwd=app, capture_output=True, text=True, timeout=1500,
                                env={**os.environ, "TMPDIR": str(scratch)})
        events = [json.loads(line) for line in result.stdout.splitlines() if line.startswith("{")]
        final = next((e for e in reversed(events) if e.get("type") == "result"), {})
        report = {
            "words": f"{before} to {words(app)}",
            "self-descriptive left": leftovers(app, SELF),
            "chatty left": leftovers(app, CHATTY),
            "said twice": repeats(app),
            "problems": check(app),
            "turns": final.get("num_turns"),
            "cost": round(final.get("total_cost_usd", 0), 2),
            "reply": final.get("result", result.stderr[-400:]),
        }
        if not plain:
            report["problems"] += skipped_steps(events)
        if keep:
            target = Path(keep) / f"{'plain' if plain else 'skill'}-{number}"
            shutil.copytree(app, target / "app")
            (target / "events.jsonl").write_text(result.stdout)
            (target / "report.json").write_text(json.dumps(report, indent=2, ensure_ascii=False))
    return report


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--plain", action="store_true")
    parser.add_argument("--runs", type=int, default=1)
    parser.add_argument("--keep", help="save each finished app and chat here")
    args = parser.parse_args()
    with ThreadPoolExecutor(args.runs) as pool:
        reports = list(pool.map(lambda n: run(n, args.plain, args.keep), range(1, args.runs + 1)))
    for report in reports:
        print(json.dumps(report, indent=2, ensure_ascii=False))
    fields = ("self-descriptive left", "chatty left", "said twice", "problems")
    raise SystemExit(any(r[field] for r in reports for field in fields))
