# monokim skills

A collection of [Agent Skills](https://agentskills.io/specification) for Codex, Claude Code, and other compatible tools. Install each plugin independently. A plugin can include several related skills.

## <img src="plugins/speak-easy/skills/speak-easy/assets/icon.png" width="32" height="32" align="absmiddle" alt=""> [Speak Easy](plugins/speak-easy/) 2.7.0

Tell your assistant you finally got your first order and it can celebrate with you. Ask it to tell a friend and you get the message to send. Speak Easy now [pays attention to the conversation](plugins/speak-easy/#use-it-for-everyday-replies), including what changed on a follow-up. Two local hooks apply the rules in Codex and Claude Code.

**Speak Easy** writes and rewrites. **Speak Easy Style** learns how you write for messages you send as yourself. **Speak Easy Check** flags unsupported claims and scripted lines. **Speak Easy UI** cleans up text in your app.

For clients without hooks, [copy the instructions](plugins/speak-easy/skills/speak-easy/SKILL.md#writing-instructions) or [download the standalone skill](https://github.com/kimpfajardo/monokim-skills/releases/download/speak-easy--v2.7.0/speak-easy.zip).

### Install from GitHub

Already using Plainspoken? See [how to switch to Speak Easy](plugins/speak-easy/#switch-from-plainspoken).

Run the commands for your client, then start a new session. The hooks need `sh`, `awk` and `cat`. Already installed? [Update Speak Easy](plugins/speak-easy/#update).

**Codex**

```sh
codex plugin marketplace add kimpfajardo/monokim-skills
codex plugin add speak-easy@monokim-skills
```

Review and trust both Speak Easy hooks in `/hooks` or **Settings > Hooks**, then start a fresh chat.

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
