# monokim skills

A collection of [Agent Skills](https://agentskills.io/specification) for Codex, Claude Code, and other compatible tools. Install each plugin independently. A plugin can include several related skills.

## <img src="plugins/speak-easy/skills/speak-easy/assets/icon.png" width="32" height="32" align="absmiddle" alt=""> [Speak Easy](plugins/speak-easy/) 2.5.0

Get natural replies without canned agreement, forced contrasts or lists padded to three. **Speak Easy** writes and rewrites. **Speak Easy Style** learns how you write and uses it in every project. **Speak Easy Check** points out made-up claims and scripted lines before you send. **Speak Easy UI** clears AI filler out of the text inside your app.

**[Copy the instructions](plugins/speak-easy/skills/speak-easy/SKILL.md#writing-instructions)** for everyday replies or **[download the skill ZIP](https://github.com/kimpfajardo/monokim-skills/releases/download/speak-easy--v2.5.0/speak-easy.zip)** for a client that accepts Agent Skills archives. See [setup and examples](plugins/speak-easy/) for other options.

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

## <img src="plugins/structly-skill/skills/structly-skill/assets/icon.png" width="32" height="32" align="absmiddle" alt=""> [Structly](plugins/structly-skill/) 1.0.0

Three pages flag the same unlabeled field. **Structly Sweep** traces two to the same component and the third to a separate form. **Structly** can repair the component on request. **Structly Recheck** compares exports after deployment and flags evidence gaps, even when the score reaches 100.

Requires Node.js 22+. [Download all three skills as a plugin](https://github.com/kimpfajardo/monokim-skills/releases/download/structly-skill--v1.0.0/structly-skill-plugin.zip) or [get the standalone skill](https://github.com/kimpfajardo/monokim-skills/releases/download/structly-skill--v1.0.0/structly-skill.zip). See [examples and setup](plugins/structly-skill/) and [trial results](tests/structly-skill/evaluation.md).

To install from GitHub, run the commands for your client. Skip the first command if you already registered the marketplace.

**Codex**

```sh
codex plugin marketplace add kimpfajardo/monokim-skills
codex plugin add structly-skill@monokim-skills
```

**Claude Code**

```sh
claude plugin marketplace add kimpfajardo/monokim-skills
claude plugin install structly-skill@monokim-skills
```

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
