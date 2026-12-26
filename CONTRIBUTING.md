# Contributing

Corrections, new patterns and better evidence are all welcome. Small pull requests with one purpose are the easiest to review.

## Pull requests

Open a pull request against `main`. Keep it up to date, pass the tests and resolve review conversations. For contributions from anyone other than @toqn, GitHub requires @toqn's approval. Changes to the diff after approval require another review.

Report [security issues privately](SECURITY.md).

## Git conventions

Use [Conventional Branch](https://conventional-branch.github.io/) names with a purpose prefix and a short, lowercase description. Separate words with hyphens.

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) for commits and pull request titles. Start with a type, add a scope in parentheses when useful, then describe the change in the imperative.

| Branch | Commit or pull request title |
| --- | --- |
| `feat/detect-fake-countdowns` | `feat(scan): detect restarting countdowns` |
| `fix/ignore-disabled-controls` | `fix(measure): ignore disabled controls` |
| `chore/update-evidence` | `docs(evidence): clarify the study limits` |

## Patterns

- Say what happens to the person and what makes it work on them. If you can't name both, it isn't a pattern yet.
- Always include the honest look-alike under **Fine when**. Half the value of this skill is in what it leaves alone.
- Point to a light pattern, and add the new name to the bias index in `patterns.md`.
- If text can give it away, add a rule to `scan.mjs`, with examples in `test/scan.test.mjs` that it should flag and honest ones that it shouldn't. If it can't, add the name to `notCovered`.

## Evidence

- Open the paper before you cite it. Mark it `●` only if you've read the results or the full text.
- Note the setting, the size of the effect and the limits.
- Studies that weaken a claim made here are as welcome as studies that support one.

## Law

- Link to the official text, and say whether a rule is in force or only proposed.
- Change the check date in `law.md` only after checking every entry.

## Examples

Use invented companies, and check that the name really is free: search for it and look up its domains. Audits of real companies don't belong in this repo. Published decisions by regulators do, in `law.md`.

## Tests

Run `node --test`. You need Node 18 or later, and Chrome for the button measurements.

If you change the skill packaging, also run `claude plugin validate .` and `claude plugin validate .claude-plugin/marketplace.json`.
