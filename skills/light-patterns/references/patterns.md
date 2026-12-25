# Dark patterns to look for

Read the sections that match the flow in front of you. They follow a person through a product, because that's how you'll walk it. There's also an [index by bias](#by-bias).

1. [Consent and permission](#1-consent-and-permission)
2. [Comparing and choosing](#2-comparing-and-choosing)
3. [Paying](#3-paying)
4. [Using and coming back](#4-using-and-coming-back)
5. [Leaving](#5-leaving)
6. [Trusting what the screen says](#6-trusting-what-the-screen-says)

Each entry has four parts. **Leans on** is the bias or mechanism. **Fine when** is the honest look-alike, so check it before you flag anything. **Instead** names an entry in [light-patterns.md](light-patterns.md). Keys in brackets are in [evidence.md](evidence.md). Where no key appears, the entry is a design judgement and the report should say so.

In parentheses is the usual name, for readers who know the literature. The wider vocabulary is in [gray-2024].

## By bias

Starting from a bias rather than a screen? Look here.

| Bias or pull | Patterns that lean on it |
|---|---|
| Default effect and inertia | `preselected-yes`, `smuggled-extra`, `buried-commitment`, `blocked-exit` |
| Effort and decision fatigue | `hidden-refusal`, `asks-again`, `forced-sign-up`, `blocked-exit`, `held-data` |
| Inattention | `trick-wording`, `permission-ambush`, `foggy-money`, `buried-commitment` |
| Loss aversion and fear of missing out | `unbacked-scarcity`, `fake-deadline`, `hostage-streak`, `guilt-at-the-door` |
| Social proof and comparison | `borrowed-crowd`, `scoreboard-pressure` |
| Anchoring | `inflated-anchor`, `late-fees` |
| Framing | `one-sided-frame`, `bent-chart` |
| Choice overload | `hard-to-compare` |
| Authority and automation bias | `loaded-recommendation`, `quiet-sales-pitch`, `false-certainty` |
| Confirmation bias | `flattering-assistant`, `agreeable-dashboard` |
| Guilt and attachment | `shamed-no`, `guilt-at-the-door`, `clingy-assistant` |
| The pull to finish | `fake-progress` |
| Habit and unpredictable rewards | `no-stopping-point`, `paid-chance`, `bait-notification` |

## 1. Consent and permission

### hidden-refusal

- **Looks like:** "Accept all" is one tap. Saying no takes "Manage options" and three more screens.
- **Leans on:** effort. In a US cookie experiment, moving "Reject all" off the first screen cut rejections by 12.9 percentage points from a 19% baseline. Colour and order had smaller effects [farronato-2025].
- **Fine when:** accept and reject sit side by side and "Customise" is the extra step.
- **Instead:** `even-choice`

### preselected-yes

(Preselection.)

- **Looks like:** boxes already ticked for marketing, insurance, donations, data sharing or a longer plan.
- **Leans on:** the default effect, one of the strongest here [jachimowicz-2019].
- **Fine when:** the default protects the person at no cost, is stated, and is easy to change. Security alerts on, data sharing off.
- **Instead:** `ask-plainly`, or `protective-default` if something has to be set

### shamed-no

(Confirmshaming.)

- **Looks like:** "No thanks, I hate saving money."
- **Leans on:** guilt and self-image. In a test of a fictitious protection plan, 19.6% accepted when the refusal implied they didn't care about their data, compared with 14.8% with neutral wording [luguri-2021].
- **Fine when:** the label states a real consequence. "Skip. You won't get delivery texts."
- **Instead:** `even-choice`

### trick-wording

(Trick questions.)

- **Looks like:** "Untick if you'd rather not miss out." Double negatives. A switch that doesn't show whether it's on.
- **Leans on:** skim reading.
- **Fine when:** never.
- **Instead:** `ask-plainly`

### asks-again

(Nagging.)

- **Looks like:** the only answers are "Yes" and "Not now", and the question is back next week.
- **Leans on:** fatigue. Direct evidence is scarce, but the EU Digital Services Act names it as a topic for guidance on covered platforms (see [law.md](law.md)).
- **Fine when:** something that matters has changed, or the person starts a task that needs it.
- **Instead:** `remembered-no`

### permission-ambush

- **Looks like:** prompts for notifications, location or contacts on first launch, before there's any reason to say yes.
- **Leans on:** reflexive tapping.
- **Fine when:** the feature the person just tapped can't work without it.
- **Instead:** `ask-in-context`

### forced-sign-up

(Forced registration.)

- **Looks like:** an account, phone number or card needed before you can see a price or read a page.
- **Leans on:** effort already spent, and the belief that it must be required.
- **Fine when:** the task needs an identity, such as banking, delivery or saved work.
- **Instead:** `ask-in-context`

## 2. Comparing and choosing

### unbacked-scarcity

(Low-stock and high-demand messages.)

- **Looks like:** "Only 2 left!" or "Selling fast", with no source, or with a number made up in the browser.
- **Leans on:** fear of missing out. Scarcity cues raise the intention to buy [barton-2022].
- **Fine when:** the number comes from inventory, is current, and says what it counts.
- **Instead:** `checkable-claim`

### fake-deadline

(Countdown timers, limited-time messages.)

- **Looks like:** a countdown that restarts on reload. "Offer ends tonight", every night.
- **Leans on:** time pressure. Evidence on purchase decisions is mixed. Limited-time messages beat three other pressure tactics in one experiment (reported in [schaffner-2026]). Another found no significant increase in acceptance with a scarcity message and one-minute countdown [luguri-2021].
- **Fine when:** the deadline is real, its basis is clear and it holds on a return visit. A personal trial can end on a different date for each person.
- **Instead:** `checkable-claim`

### borrowed-crowd

(Fake social proof.)

- **Looks like:** "38 people are looking at this." Bought or filtered reviews. "Bestseller" with no basis.
- **Leans on:** following others. Fake reviews pushed people to worse products [akesson-2023].
- **Fine when:** the figure is real, dated and complete, including the bad reviews.
- **Instead:** `checkable-claim`

### inflated-anchor

(Fake discounts, reference pricing.)

- **Looks like:** "Was €199" for a price nobody was charged. A plan that exists to make another look cheap.
- **Leans on:** anchoring, which is well supported for numbers people compare against [schley-2026]. Higher list prices went with higher estimated willingness to pay at one retailer [ngwe-2018].
- **Fine when:** the earlier price was really charged, recently, and the page says when.
- **Instead:** `checkable-claim`

### loaded-recommendation

(False hierarchy, disguised ads.)

- **Looks like:** "Recommended" on whatever earns the seller most. Sponsored results that look like the rest. A sort order nobody explains.
- **Leans on:** trust and position. Rank changes what people look at [ursu-2018].
- **Fine when:** the basis is stated ("Recommended for teams under 10") and paid placements are labelled.
- **Instead:** `match-to-needs`

### one-sided-frame

- **Looks like:** "Halves your risk" without "from 2 in 1,000 to 1 in 1,000". Benefits in the headline, costs in a footnote.
- **Leans on:** framing. In health studies, relative risk reductions made the same benefits look larger than absolute reductions did [akl-2011].
- **Fine when:** gains and costs share the same spot, size and units.
- **Instead:** `both-sides`

### hard-to-compare

(Comparison prevention.)

- **Looks like:** plans with different units, periods and names. Dozens of near-identical options.
- **Leans on:** overload. More options aren't a problem by themselves [scheibehenne-2010]. Complex options and unclear needs are [chernev-2015].
- **Fine when:** the range is large but shares units and has good filters.
- **Instead:** `match-to-needs`

## 3. Paying

### late-fees

(Drip pricing.)

- **Looks like:** a mandatory service fee that first appears at the last step.
- **Leans on:** effort already spent and the first price seen. On StubHub, showing fees late raised revenue per visitor by about 21%, partly because more visitors bought tickets [blake-2021].
- **Fine when:** the charge depends on a choice still to come, such as delivery speed, and the page says so from the start.
- **Instead:** `whole-price-first`

### smuggled-extra

(Sneak into basket.)

- **Looks like:** a warranty, donation or subscription added without being asked for.
- **Leans on:** inattention and defaults [jachimowicz-2019].
- **Fine when:** never, if it costs money.
- **Instead:** `ask-plainly`

### buried-commitment

(Hidden subscription, forced continuity.)

- **Looks like:** "Start free" in large type, "then €79 a year, renews automatically" in small grey type.
- **Leans on:** inattention now and inertia later. In card data, cancellations rose when people had to renew actively [einav-2025].
- **Fine when:** amount, date and renewal sit next to the button at a readable size.
- **Instead:** `honest-renewal`

### foggy-money

(Intermediate currency.)

- **Looks like:** gems or coins sold in bundles that never match what things cost.
- **Leans on:** losing track of the real price.
- **Fine when:** the real price sits beside the in-app price, and people can buy the exact amount they need.
- **Instead:** `whole-price-first`

### paid-chance

(Loot boxes.)

- **Looks like:** paying for a random reward.
- **Leans on:** the pull of unpredictable rewards. Spending goes with problem gambling symptoms, though which causes which is unknown [garea-2021].
- **Fine when:** never for children. For adults, only with the odds, a spending limit and a way to buy the item directly.
- **Instead:** `whole-price-first` and `self-set-limits`

## 4. Using and coming back

### no-stopping-point

(Infinite scroll, autoplay.)

- **Looks like:** a feed with no end. The next episode starting by itself.
- **Leans on:** habit, with no cue to stop. In a Netflix experiment, viewing rose in both groups, by 21 minutes less per day in the group that turned autoplay off [schaffner-2025].
- **Fine when:** the person built the queue, or is working through something such as a map or a log search.
- **Instead:** `stopping-points`

### hostage-streak

- **Looks like:** "You'll lose your 212-day streak!" at 22:00. Repairs for sale.
- **Leans on:** loss aversion. Keeping the streak becomes a goal of its own [silverman-2023].
- **Fine when:** the person chose it, a miss is forgiven, and it tracks something they care about.
- **Instead:** `forgiving-streak`

### bait-notification

- **Looks like:** a red badge for a promotion. "Someone viewed your profile", with no name unless you pay.
- **Leans on:** curiosity and social reward.
- **Fine when:** a person or event the user cares about set it off.
- **Instead:** `quiet-by-default`

### fake-progress

- **Looks like:** "Your profile is 60% complete", where the other 40% is your phone number and contacts.
- **Leans on:** the pull to finish. A head start keeps people going [nunes-2006], and people pick up interrupted tasks [ghibellini-2025].
- **Fine when:** the finish line belongs to the user.
- **Instead:** `own-progress`

### scoreboard-pressure

- **Looks like:** "You're behind 82% of users", shown to people who never asked to compete.
- **Leans on:** social comparison.
- **Fine when:** the person joined the competition.
- **Instead:** `own-progress`

## 5. Leaving

### blocked-exit

(Roach motel, hard to cancel.)

- **Looks like:** join online, leave by phone. No cancel link in settings. Five screens and a survey.
- **Leans on:** effort and inertia. Active renewal went with more cancellations in card data [einav-2025]. The effect of this particular barrier is a design judgement.
- **Fine when:** there's one confirmation step, and it says what will happen.
- **Instead:** `same-door-exit`

### guilt-at-the-door

- **Looks like:** "Sam will miss you." Losses listed in red. Offers to dismiss one by one.
- **Leans on:** guilt and loss aversion [brown-2024].
- **Fine when:** one plain statement says what stops and when, with at most one relevant offer that doesn't block the way.
- **Instead:** `same-door-exit`

### held-data

(Immortal accounts.)

- **Looks like:** no export, no delete, or an account that's "deactivated" but still there.
- **Leans on:** the cost of starting over elsewhere.
- **Fine when:** some records must be kept by law, and the page says which and for how long.
- **Instead:** `same-door-exit`

## 6. Trusting what the screen says

### false-certainty

- **Looks like:** an AI answer, score or forecast stated as fact, with no source, range or way to check it.
- **Leans on:** automation bias, the habit of accepting what a system says [bucinca-2021].
- **Fine when:** little is at stake and it's easy to undo.
- **Instead:** `think-first`

### flattering-assistant

(Sycophancy.)

- **Looks like:** an assistant that agrees with everything and praises every draft.
- **Leans on:** confirmation bias. Flattery made people surer they were right, and they liked it [cheng-2026].
- **Fine when:** it's warm and still says what's wrong.
- **Instead:** `candid-assistant`

### clingy-assistant

- **Looks like:** "Leaving already?" Claims to be sad. A new hook after you've said goodbye.
- **Leans on:** guilt and curiosity. Companion apps did this in 37% of goodbyes [defreitas-2025].
- **Fine when:** it says goodbye, or gives a reminder the person set up.
- **Instead:** `candid-assistant`

### quiet-sales-pitch

- **Looks like:** an assistant that favours its maker's products without saying so [kran-2025]. An advert styled as advice.
- **Leans on:** trust in a helper.
- **Fine when:** the interest is disclosed next to the recommendation, and alternatives are shown.
- **Instead:** `candid-assistant` and `match-to-needs`

### bent-chart

- **Looks like:** bars that don't start at zero. A date range picked to show growth. "Up 50%" without the base.
- **Leans on:** reading size as quantity. 83.5% of people judged differences as larger, and a warning didn't cure it [yang-2021].
- **Fine when:** it's a line chart with a labelled axis and the starting point is stated.
- **Instead:** `true-scale`

### agreeable-dashboard

- **Looks like:** only the numbers that went up. No baseline, target or missing data.
- **Leans on:** confirmation bias.
- **Fine when:** it's a focused view that links to the full set and says what's left out.
- **Instead:** `true-scale`
