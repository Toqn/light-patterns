# Light patterns

A skill for Claude Code and other coding agents. It checks an app, website or interface for designs that exploit cognitive biases (dark patterns), and replaces them with light patterns: designs that help people do what they came to do, and still work after you explain them.

![A coffee shop's front page and checkout, before and after. The restarting countdown, invented visitor count, unrequested extra and tiny subscription terms are gone.](examples/pushy-shop/before-after.png)

*A fictional shop, before and after the fixes in [its audit](examples/pushy-shop/report.md).*

## Install

In Claude Code:

```
/plugin marketplace add Toqn/light-patterns
/plugin install light-patterns@light-patterns
```

For other agents that read the [Agent Skills](https://agentskills.io) format, copy `skills/light-patterns` into their skills folder.

## Use

Ask in your own words:

- "Go through our checkout and tell me what's manipulative and what's fine."
- "Make this cookie banner fair."
- "Trial sign-ups are flat. Add some urgency to this page."
- "Is this chart misleading?"

You get findings ranked by harm, each with the place in the code, the reason it works on people, and replacement copy or code. Honest designs that only look pushy are listed as worth keeping.

## What's inside

- [33 dark patterns](skills/light-patterns/references/patterns.md), by step in the journey and by bias, each with the honest design it's easily confused with
- [21 light patterns](skills/light-patterns/references/light-patterns.md) to use instead, and the point where each one turns dark
- [53 sources](skills/light-patterns/references/evidence.md), each with how far to trust it, plus popular claims to avoid
- [Rules in the EU, UK, US and India](skills/light-patterns/references/law.md), checked in December 2026
- A code scanner that lists places to read, and a script that compares buttons on a live page

## Where the idea comes from

Designers have used "light patterns" informally since at least [2017](https://medium.com/klickux/ux-light-patterns-a5fb4550db16). Research talks about bright patterns ([Graßl et al., 2021](https://doi.org/10.33621/jdsr.v3i1.54); [Sandhaus, 2023](https://arxiv.org/abs/2304.01157)) and fair patterns ([Potel-Saville & Da Rocha, 2024](https://doi.org/10.1007/978-3-031-61089-9_7)).

Bright patterns push people towards the option that's better for them. In Graßl's experiment that worked, but the authors warn that it may lead to the same unreflective clicks. This skill stops a step earlier: a light pattern makes the choice even, and leaves it to the person.

## Limits

- The scanner reads English copy and matches text. It gives leads, not verdicts.
- Many studies cover a single site or a small group. The evidence file says which.
- The legal notes are pointers, not legal advice.

## Develop

Run the tests with `node --test` (Node 18 or later, and Chrome). The cases in `evals/` run with `claude plugin eval . --allow-tools Write Edit Bash --scaffold`, which uses paid model calls.

[CONTRIBUTING.md](CONTRIBUTING.md) explains how to add a pattern or a source.

[MIT licence](LICENSE)
