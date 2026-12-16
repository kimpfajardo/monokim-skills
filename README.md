# monokim skills

A collection of [Agent Skills](https://agentskills.io/specification) for Codex, Claude Code, and other compatible tools. Each skill ships as its own plugin so you can install and update it independently.

## <img src="plugins/speak-easy/skills/speak-easy/assets/icon.png" width="32" height="32" align="absmiddle" alt=""> [Speak Easy](plugins/speak-easy/) 2.3.2

Get natural replies without canned agreement, forced contrasts or lists padded to three. A release note can be as short as “You can now reopen the last tab you closed.”

**[Copy the instructions](plugins/speak-easy/skills/speak-easy/SKILL.md#writing-instructions)** for everyday replies or **[download the skill ZIP](https://github.com/kimpfajardo/monokim-skills/releases/download/speak-easy--v2.3.2/speak-easy.zip)** for a client that accepts Agent Skills archives. See [setup and examples](plugins/speak-easy/) for other options.

### Install from GitHub

Already using Plainspoken? See [how to switch to Speak Easy](plugins/speak-easy/#switch-from-plainspoken).

Run the commands for your client. The first adds the [marketplace](.claude-plugin/marketplace.json) to your local settings. The second installs Speak Easy. Start a new session to use it.

**Codex**

```sh
codex plugin marketplace add kimpfajardo/monokim-skills
codex plugin add speak-easy@monokim-skills
```

**Claude Code**

```sh
claude plugin marketplace add kimpfajardo/monokim-skills
claude plugin install speak-easy@monokim-skills
```

Listings in the [OpenAI](https://developers.openai.com/plugins/deploy/submission) and [Anthropic](https://code.claude.com/docs/en/plugins/publish) directories require separate submission and review.

## Suggest a skill

[Open an issue](https://github.com/kimpfajardo/monokim-skills/issues/new) with a task you repeat and an example of the result you want. A sentence is enough.

> I keep turning meeting notes into follow-up tasks. Show the owner and due date when the notes mention them. Flag anything missing.

We’ll work through an example together, agree on when the skill should run, and test it on a request it should leave alone. Use fictional examples in public issues.

## Contribute

Start with the [authoring guide](AGENTS.md). Keep each skill in one place so every supported client receives the same instructions.

Run the checks from the repository root on macOS, Linux, or Windows with [uv](https://docs.astral.sh/uv/). It manages Python 3.11+ and PyYAML, downloading and caching them locally if needed.

```sh
uv run scripts/catalog.py
uv run tests/test_catalog.py
```

The first command checks each package and compares the catalog with the plugin metadata. The second tests updates in a temporary directory. Neither needs a provider account or runs plugin code. After adding or changing a plugin, run `uv run scripts/catalog.py --write` to refresh the catalog.

[MIT License](LICENSE)
