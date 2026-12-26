# Light patterns

Designs that help people do what they came to do. Use them to fix a finding, or start from them when building something new.

- **Choosing:** [even-choice](#even-choice) · [ask-plainly](#ask-plainly) · [protective-default](#protective-default) · [remembered-no](#remembered-no) · [ask-in-context](#ask-in-context) · [checkable-claim](#checkable-claim) · [both-sides](#both-sides) · [match-to-needs](#match-to-needs)
- **Paying and leaving:** [whole-price-first](#whole-price-first) · [honest-renewal](#honest-renewal) · [same-door-exit](#same-door-exit)
- **Attention and goals:** [stopping-points](#stopping-points) · [self-set-limits](#self-set-limits) · [plan-it](#plan-it) · [own-progress](#own-progress) · [forgiving-streak](#forgiving-streak) · [quiet-by-default](#quiet-by-default)
- **Trust:** [think-first](#think-first) · [candid-assistant](#candid-assistant) · [true-scale](#true-scale) · [teach-the-skill](#teach-the-skill)

Any of these can go wrong, so each entry says when it **turns dark**. Keys in brackets are in [evidence.md](evidence.md). The examples are starting points. Match the product's own voice, and change every fact to one that's true for it.

## Choosing

### even-choice

For consent, upsells and any yes or no.

- **Do:** put the options on the same screen, in the same size and style, with the same number of steps. Label each with what it does.
- **Example:** `[Accept all] [Reject all]`, then a link, "Choose by purpose". `[Add insurance, €12] [Continue without insurance]`
- **Evidence:** in a US experiment, moving either "Accept all" or "Reject all" off the first screen made people much less likely to choose it [farronato-2025]. Equal styling is a design judgement.
- **Turns dark when:** you make the "wrong" answer harder to protect people from themselves. That works too [grassl-2021], but it's still a push, and it can get you clicks nobody thought about.

### ask-plainly

For anything you're tempted to preselect.

- **Do:** ask one question, worded positively, with nothing selected and every answer a full option. Require an answer only if you can't continue without one.
- **Example:** "Email you about sales?" `( ) Yes  ( ) No`
- **Evidence:** making people choose raised initial retirement plan enrolment by 28 percentage points over waiting for them to opt in [carroll-2009].
- **Turns dark when:** you ask so often that people click to make it stop.

### protective-default

For settings that must start somewhere, when asking everyone would be noise.

- **Do:** pick what most people would pick after thinking about it. When unsure, take the safer, reversible side. Say what it's set to and link to the setting.
- **Example:** "Your profile is private. Change this in Settings."
- **Evidence:** defaults stick [jachimowicz-2019], and saying so doesn't weaken them [bruns-2025].
- **Turns dark when:** "recommended" means recommended for the company.

### remembered-no

For any question you might ask twice.

- **Do:** offer a real "No". Store it and honour it on every device. Ask again only when something that matters has changed, and say what. Keep one place to change it.
- **Example:** `[Turn on] [No, don't ask again]`
- **Evidence:** design judgement. Article 25 of the EU Digital Services Act names repeated requests as a topic for guidance on covered platforms (see [law.md](law.md)).
- **Turns dark when:** the yes lasts for ever and the no expires.

### ask-in-context

For permissions, personal data and accounts.

- **Do:** wait until the person starts something that needs it. Say what it's for. Ask for no more than the task needs, and keep a working path for people who decline.
- **Example:** after someone taps "Track my order": "Want a notification when it ships?"
- **Evidence:** design judgement.
- **Turns dark when:** you invent a task to justify the question.

### checkable-claim

For stock, demand, deadlines, discounts, reviews and recommendations.

- **Do:** tie the claim to live data, and say what it counts and when it was updated. Enforce deadlines on the server. For a personal offer, say when the clock starts and keep the expiry fixed across visits. If you can't back it up, leave it out.
- **Example:** "3 left in size M, updated 10:42." "Sale ends Sunday 17 January, 23:59 CET." "4.1 from 212 verified orders. Read the 14 one-star reviews."
- **Evidence:** fake reviews steered buyers towards worse products [akesson-2023]. At one retailer, higher list prices went with higher estimated willingness to pay [ngwe-2018].
- **Turns dark when:** a true fact is used to rush people, such as a real countdown that fills the screen.

### both-sides

For benefits, risks, health and money.

- **Do:** show gains and costs in the same spot and size. Give the starting risk and the risk with the change, using the same denominator and time period. Say what isn't known.
- **Example:** "Over one year, 2 in 1,000 people have this complication without treatment and 1 in 1,000 with treatment." Give the same comparison for side effects when available.
- **Evidence:** in health studies, giving only the relative reduction made benefits look larger [akl-2011]. For tasks that involve combining probabilities, counts can also show how groups overlap [mcdowell-2017].
- **Turns dark when:** false balance hides a clear answer.

### match-to-needs

For plans, products, search results and long lists of settings.

- **Do:** use the same units everywhere. Ask what matters, filter on it, and explain the match. Say how results are sorted, and label anything paid for.
- **Example:** "You said 3 people and offline use. That's Basic. Team adds audit logs, which you didn't ask for."
- **Evidence:** large ranges overwhelm people when the options are complex or they don't know what they want [chernev-2015].
- **Turns dark when:** every answer leads to the expensive plan.

## Paying and leaving

### whole-price-first

For any price.

- **Do:** include every mandatory charge the first time a price appears. List extras as extras. Show real money next to any in-app currency.
- **Example:** "€64 total (ticket €52, booking fee €12)"
- **Evidence:** on StubHub, showing fees at checkout raised revenue per visitor by about 21%. Among buyers, the spending difference was about 5% [blake-2021]. Showing the total upfront may cost revenue.
- **Turns dark when:** the total is there, but smaller than a "from" price.

### honest-renewal

For trials and subscriptions.

- **Do:** put amount, date and renewal next to the button. Before each charge, send the amount, last year's price and a cancel link that works. Consider trials that end by themselves.
- **Example:** "Free until 14 March, then €79 a year. We'll email you on 7 March. Cancel any time in Settings." `[Start free trial]`
- **Evidence:** auto-renewal earned a newspaper more at first, but cut sign-ups by 35% and total subscribers over 20 months by 23% [miller-2026]. Showing last year's price got more home insurance customers to act. Plain reminders did little [fca-2015].
- **Turns dark when:** the reminder is vague. "Great news about your membership!"

### same-door-exit

For cancelling, unsubscribing, downgrading and deleting.

- **Do:** let people leave where they joined, in no more steps. Say what stops, when, and what happens to their data. Offer an export. Put at most one alternative, such as a pause, on the same screen as the cancel button. Confirm by email.
- **Example:** "You keep access until 31 May. We delete your files after 90 days. Download them now." `[Cancel plan] [Keep plan]`
- **Evidence:** card data link active renewal to more cancellations [einav-2025]. Matching the steps to join and leave is a design judgement. Check the rules for the product and country (see [law.md](law.md)).
- **Turns dark when:** the exit survey is required.

## Attention and goals

### stopping-points

For feeds, video, games and lists.

- **Do:** give things an end. Leave autoplay off until someone turns it on. Show how long something takes before it starts.
- **Example:** "That's everything since yesterday." `[Older posts]`
- **Evidence:** in a Netflix experiment, daily viewing rose by 21 minutes less with autoplay off than with it on [schaffner-2025]. Users of a Twitter app reported zoning out less with features including lists and "already read" labels [baughan-2022]. Both studies were small.
- **Turns dark when:** the "stop" is a three-second countdown to the next episode.

### self-set-limits

For anything people say they use or spend on more than they'd like.

- **Do:** let people choose the limit and the pause. At the moment of temptation, make backing out the easy option. Let them change the limit, but not in the same moment.
- **Example:** "You asked for a pause here." `[Close] [Open anyway]`
- **Evidence:** self-set limits cut use substantially [allcott-2022]. In a separate study, people who kept using a pause app for six weeks backed out of 36% of attempts to open selected apps [gruning-2023].
- **Turns dark when:** the tool exists for show. The European Commission found TikTok's screen-time limits didn't help people manage their time (see [law.md](law.md)).

### plan-it

For goals people already have and keep putting off.

- **Do:** help them turn a goal into when, where and what-if. Let them write it. Remind them at a time they chose.
- **Example:** "After my morning coffee, I'll practise for 10 minutes. If I miss it, I'll do it after lunch."
- **Evidence:** if-then plans helped across 642 tests, most when people cared about the goal [sheeran-2025].
- **Turns dark when:** the plan serves your usage target.

### own-progress

For learning, health, savings and long tasks.

- **Do:** show progress towards the goal the person set, in their units. Show setbacks without drama. Make sharing optional.
- **Example:** "4 of the 6 books you planned this year."
- **Evidence:** tracking progress helped people reach goals across 138 studies [harkin-2016].
- **Turns dark when:** the bar counts data you want from them.

### forgiving-streak

For habits, if a streak helps at all.

- **Do:** build in slack from the start. Let a miss be repaired for free. Count totals as well as runs. Let people turn it off.
- **Example:** "Missed yesterday? Your week still counts: 4 of 5."
- **Evidence:** goals with built-in slack kept people going after a miss [sharif-2021]. A broken streak puts people off, less so when they can repair it [silverman-2023].
- **Turns dark when:** the repair costs money.

### quiet-by-default

For notifications, badges and email.

- **Do:** notify people about things they asked for or that another person did. Offer a summary at a time they pick. Let them stop each kind in one tap, and all of them in one more.
- **Example:** "Direct messages right away. Everything else at 18:00."
- **Evidence:** people reported better mood with three batches a day [fitz-2019]. Turning notifications off entirely increased fear of missing out in a separate experiment that found no clear change in phone use [dekker-2025]. Ask people what they want.
- **Turns dark when:** there are so many categories that nobody can turn them all off.

## Trust

### think-first

For AI or algorithmic advice on health, money, hiring, safety or shipped code.

- **Do:** ask for the person's own view before showing the system's. Show sources, how unsure it is, and what would change the answer. Make disagreeing as easy as accepting.
- **Example:** "What's your read?" Then: "The model says high risk, mainly because of the late payments. It was wrong in 1 of 8 similar cases last quarter." Use only error rates you've measured.
- **Evidence:** a study comparing several ways to prompt reflection found less reliance on wrong AI advice. People gave the most effective designs the lowest ratings [bucinca-2021]. Save the extra step for high stakes.
- **Turns dark when:** overruling the system means extra paperwork.

### candid-assistant

For chatbots, copilots and companions.

- **Do:** say when the user is wrong, and give the strongest point against their view. Disclose commercial interests. Don't claim feelings. When someone says goodbye, say goodbye.
- **Example:** "One thing I'd push back on: the deadline assumes nobody takes leave." "Bye. Your notes are saved."
- **Evidence:** flattery is liked and still harms judgement [cheng-2026]. Clingy goodbyes raise engagement along with anger and plans to quit [defreitas-2025].
- **Turns dark when:** the candour always ends in your own product.

### true-scale

For charts, dashboards and reports.

- **Do:** start bars at zero. Show the base, the period and what's missing. Pick the range before looking at the data. Put what got worse next to what got better.
- **Example:** "Sign-ups up 12% (500 to 560). Cancellations up 30% (100 to 130)."
- **Evidence:** cut-off bars mislead even people who were warned [yang-2021], so fix the axis. Don't footnote it.
- **Turns dark when:** there are so many caveats that nobody reads any.

### teach-the-skill

For choices people will face again elsewhere, such as loans, privacy or health claims.

- **Do:** offer one short tip they can reuse, at the moment it helps. Keep it optional.
- **Example:** "Compare loans by total cost, not by monthly payment."
- **Evidence:** building people's skills is a research-backed alternative to steering them, but people with less time and fewer resources can benefit less [herzog-2025]. Use it on top of a fair design, never in place of one.
- **Turns dark when:** "we told them" becomes the excuse.
