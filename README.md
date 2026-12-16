# monokim skills

A collection of [Agent Skills](https://agentskills.io/specification) for Codex, Claude Code, and other compatible tools. Each skill ships as its own plugin so you can install and update it independently.

**No skills have been released yet.** The [marketplace catalog](.claude-plugin/marketplace.json) is empty.

## Suggest a skill

[Open an issue](https://github.com/kimpfajardo/monokim-skills/issues/new) with a task you repeat and an example of the result you want. A sentence is enough.

> I keep turning meeting notes into follow-up tasks. Show the owner and due date when the notes mention them. Flag anything missing.

We’ll work through an example together, agree on when the skill should run, and test it on a request it should leave alone. Use fictional examples in public issues.

## Distribution

Released skills will be available from this GitHub marketplace. These commands register the catalog with your local client. They change its marketplace settings and install no skills.

**Codex**

```sh
codex plugin marketplace add kimpfajardo/monokim-skills
```

**Claude Code**

```sh
claude plugin marketplace add kimpfajardo/monokim-skills
```

Each release will include an install command, an example, and any permissions or storage it needs. Listings in the [OpenAI](https://developers.openai.com/plugins/deploy/submission) and [Anthropic](https://code.claude.com/docs/en/plugins/publish) directories require separate submission and review.

## Contribute

Start with the [authoring guide](AGENTS.md). Keep each skill in one place so every supported client receives the same instructions.

Run the checks from the repository root on macOS, Linux, or Windows with [uv](https://docs.astral.sh/uv/). It manages Python 3.11+ and PyYAML, downloading and caching them locally if needed.

```sh
uv run scripts/catalog.py
uv run tests/test_catalog.py
```

The first command checks each package and compares the catalog with the plugin metadata. The second tests updates in a temporary directory. Neither needs a provider account or runs plugin code. After adding or changing a plugin, run `uv run scripts/catalog.py --write` to refresh the catalog.

[MIT License](LICENSE)
