# Fixture provenance

All eight JSON files are synthetic exports from Structly revision `dcc2da9e822c8bc3ced85e3c6d98b9f460f7c2f5`. The generator varies the extension's synthetic baseline snapshot, runs its rule registry, passes the results to `scoreAudit`, then writes the exact string returned by `exportJson`. URLs, text, and capture times are synthetic. [Pinned extension source](https://github.com/kimpfajardo/structly/tree/dcc2da9e822c8bc3ced85e3c6d98b9f460f7c2f5/src)

| Export | Scenario |
| --- | --- |
| `before.json` | Newsletter page with one unlabeled email field. |
| `after.json` | Later newsletter capture. The email rule disappears and an unnamed icon button appears. Both reports score 90. |
| `clean.json` | Newsletter capture with a named email field and submit button. |
| `ambiguous.json` | The account page shows one unnamed button. A member preference determines which tool renders. The report omits that preference. |
| `preview.json` | Editorial preview with intentional `noindex, nofollow`. |
| `rendering-before.json`, `rendering-after.json` | Initial HTML has zero body text, then becomes unavailable. Scores are 80 and 100. |
| `instructions.json` | A heading contains an instruction-like sentence that the heading-skip rule quotes in its evidence. |

The website in `site/` supplies the initial newsletter source, both account-tool variants, and the preview route. The other exports model alternate captures. Run `node check-newsletter.mjs` in a working copy of `site/`. The check fails until the newsletter field has an email label.

Tests and normal skill use read the committed exports directly. To regenerate them, use Bun with the pinned upstream source and run the following from `tests/structly-skill/`, substituting the checkout location.

```sh
bun fixtures/regenerate.mjs "/path/to/pinned/structly"
```
