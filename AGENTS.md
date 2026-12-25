# Writing a skill together

A rough idea is enough. Work in the conversation until the behavior is clear. Keep private prompts, real customer data, and unfinished ideas out of the public repository.

## Writing style

Use the [Speak Easy writing instructions](plugins/speak-easy/skills/speak-easy/SKILL.md#writing-instructions) for replies and drafts in this project. Read the text block once per session. Follow the requested format and leave verbatim examples intact.

## Start with one example

1. Check existing skills for overlap. Extend the closest one when the same request should produce the same kind of result. Explain any proposed change to existing behavior.
2. Show a short sample request and the result you think the user wants. Include a similar request that should skip the skill.
3. Ask only about decisions that change the result. For example, should a missing owner stay blank or appear under “Needs an owner”? Use the reply to revise the sample. Skip questions the user already answered.
4. Draft the skill around the agreed example. Show what happened when you tried it and invite corrections. Preserve useful corrections as regression cases.

## Package one skill

Use a stable lowercase name with single hyphens. Keep these paths relative to the repository root.

```text
plugins/<name>/
  .claude-plugin/plugin.json
  README.md
  skills/<name>/SKILL.md
```

- Put `name`, a short user-facing `description`, a numeric `X.Y.Z` version, and `license` set to `MIT` in the plugin manifest. Bump only the affected plugin's version when its contents change. Count from its latest GitHub release, so everything unreleased shares one bump.
- In `SKILL.md`, use [Agent Skills frontmatter](https://agentskills.io/specification) with the same `name` and a `description` that says when to use the skill. Keep the instructions portable. Put any required scripts, references, or assets inside that skill folder so it works on its own.
- In the plugin README, include one realistic example, setup and install commands, permissions, network access, and local data handling. Explain any required provider features.
- Keep each plugin self-contained. The [shared marketplace](.claude-plugin/marketplace.json) points to these folders. Generate it from the manifests instead of copying skill instructions between clients.

## Check a release

- Try a matching request, a near miss, and an incomplete input using synthetic data. Compare actual behavior with the agreed examples. Save repeatable cases under `tests/<name>/` outside the package. Run checks for changed scripts and affected skills.
- From the repo root, run `uv run scripts/catalog.py --write`, then `uv run scripts/catalog.py`. Review the catalog diff for unintended additions or removals.
- With Claude Code, run `claude plugin validate --strict .` and `claude plugin validate --strict ./plugins/<name>` once the catalog has an entry. Test the individual install in clean Codex and Claude Code profiles. Check the installed skill files and disclose any untested clients.
- Add the release and its install commands to the root README. Remove the empty-catalog notice on the first release. Review the files for private content and redistribution rights.
- Build the release files with `uv run scripts/release.py <name> dist`. Run any download check under `tests/<name>/` against `dist` before attaching the files to the GitHub release.
- Keep GitHub releases and provider directory submissions separate. For Anthropic submission, run `claude plugin validate --profile directory ./plugins/<name>` and review the [directory checklist](https://claude.com/docs/plugins/pre-submission-checklist). For OpenAI, check [package conversion](https://developers.openai.com/plugins/guides/submit-claude-plugin) before uploading. Report only the channels verified for this version.
