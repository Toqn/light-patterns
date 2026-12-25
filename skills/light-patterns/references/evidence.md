# Evidence

What the studies behind this skill found, and how far to trust each one. Cite them by key, like `[farronato-2025]`, and link the source in reports.

- [Using it honestly](#using-it-honestly)
- [Popular claims to avoid](#popular-claims-to-avoid)
- [Dark patterns in general](#dark-patterns-in-general)
- [Consent and privacy](#consent-and-privacy)
- [Prices and pressure](#prices-and-pressure)
- [Defaults, choice and framing](#defaults-choice-and-framing)
- [Subscriptions and leaving](#subscriptions-and-leaving)
- [Attention and habits](#attention-and-habits)
- [Reaching goals](#reaching-goals)
- [Nudges, boosts and transparency](#nudges-boosts-and-transparency)
- [AI and AI-built interfaces](#ai-and-ai-built-interfaces)

## Using it honestly

- Give the finding with its setting. "In a US field experiment, hiding 'Reject all' cut rejections by 13 percentage points" is fair. "Your banner costs you 13% of rejections" isn't.
- Never turn a study's effect into a forecast for the product in front of you.
- If a claim has no source here, open one and link it, or call it a design judgement.

**Strength.** *Strong*: pooled evidence that survives bias checks, or several large experiments. *Fair*: one large or field experiment, or several smaller ones. *Thin*: one small study, stated intentions only, or a correlation. *Contested*: good evidence points both ways.

**What was read.** Every reference was matched to its publisher or DOI record in December 2026. `●` means the results or full text were read. The others were checked against their abstract or an official summary, so open the paper before leaning on a detail that isn't written here.

## Popular claims to avoid

These get repeated in UX articles. Don't repeat them in a report.

| Often claimed | What the evidence says |
|---|---|
| Fewer options always help people choose. | Across 50 experiments the average effect was about zero [scheibehenne-2010]. Large ranges hurt when options are complex, hard to compare, or people don't know what they want [chernev-2015]. |
| People remember unfinished tasks better (the Zeigarnik effect). | A 2025 meta-analysis found no memory advantage. People do tend to resume interrupted tasks [ghibellini-2025]. |
| A decoy option reliably steers people to the plan you want. | It works in tables of numbers. It mostly disappears when people see or try the product [frederick-2014]. |
| Telling people what others do changes what they do. | For health behaviour, the small effect vanished after correcting for publication bias [papakonstantinou-2025]. Fake reviews do sway product choice [akesson-2023]. |
| Nudges have a solid, medium-sized effect. | One reanalysis found no evidence of an average effect after bias correction [maier-2022]. Government trials averaged 1.4 percentage points, against 8.7 in journals [dellavigna-2022]. Single techniques, defaults above all, can still be strong. |
| Losses hurt twice as much as gains, for everyone. | The average across studies is 1.96 [brown-2024]. It describes a pool of studies, not your users. |
| A louder button is what does the damage. | In a cookie field experiment, colour and order barely moved choices. Hiding an option did [farronato-2025]. |
| A warning or a disclosure fixes a dark pattern. | Education, cool-down screens and higher stakes mostly failed to cancel the effect [schaffner-2026]. |
| Only vulnerable people fall for this. | Every group tested was susceptible, and income, education and age explained little [zac-2025]. One earlier study did find less educated people more susceptible to mild versions [luguri-2021]. |
| Explaining a nudge breaks it. | Across 23 publications, nudges people were told about worked at least as well as hidden ones [bruns-2025]. |

## Dark patterns in general

| Source | What it found | How far to trust it |
|---|---|---|
| **schaffner-2026** ● Schaffner, Heysen & Chetty, *A Systematic Review of User Experiments on the Effects of Dark Patterns*, CHI ’26. [doi](https://doi.org/10.1145/3772318.3790383) · [preprint](https://arxiv.org/abs/2604.15323) | 86 of 101 experiments comparing a design with and without dark patterns found changed behaviour. Where it could be computed, bad outcomes rose by 16.5 percentage points on average. Only 4 of 27 experiments on outside remedies found that one helped, and all 4 told people to pick the most private option. Whether stacking several patterns adds up is unclear. | Strong on direction. Size ranges from 3 to 40 points. Most experiments concern privacy choices, and some publication bias is likely. |
| **luguri-2021** ● Luguri & Strahilevitz, *Shining a Light on Dark Patterns*, Journal of Legal Analysis 13(1). [doi](https://doi.org/10.1093/jla/laaa006) | Of 1,762 people offered a dubious paid plan, 11% accepted on a plain screen, 26% with mild dark patterns and 42% with aggressive ones. In the mild version, the preselected first screen with no direct "no" won three quarters of the sign-ups, and the shaming screen after it won most of the rest. Only the aggressive version caused a backlash. In a second study, hidden information, trick questions and obstruction worked best, and "must act now" messages didn't sell more. | Fair. Large sample, one made-up product. Numbers for the first study are from the authors' 2019 draft. |
| **zac-2025** Zac, Huang, von Moltke, Decker & Ezrachi, *Dark patterns and consumer vulnerability*, Behavioural Public Policy 10(4). [doi](https://doi.org/10.1017/bpp.2024.49) | People in every group were susceptible, with only weak links to income, education or age. A payment step afterwards reduced the effect, so stored cards and one-click purchases raise the risk. | Fair. |
| **mathur-2019** Mathur et al., *Dark Patterns at Scale*, PACM HCI 3(CSCW). [doi](https://doi.org/10.1145/3359183) | A crawl of about 11,000 shopping sites found 1,818 dark patterns on 1,254 of them. 183 sites used deceptive ones, and 22 vendors sold them ready-made. | Fair. Likely an undercount, and from 2019. |
| **digeronimo-2020** ● Di Geronimo et al., *UI Dark Patterns and Where to Find Them*, CHI ’20. [doi](https://doi.org/10.1145/3313831.3376600) | 95% of 240 popular apps had at least one. Most of 589 survey participants didn't recognise them. | Fair. The count depends on what you class as a dark pattern. |
| **radesky-2022** ● Radesky et al., *Manipulative Design in Mobile Applications Used by Children*, JAMA Network Open 5(6). [doi](https://doi.org/10.1001/jamanetworkopen.2022.17641) | Of the apps used by 160 children aged 3 to 5, only 20% had no manipulative design. Children from families with lower socioeconomic status met more of it. | Fair. One US sample. |
| **gray-2024** ● Gray, Santos, Bielova & Mildner, *An Ontology of Dark Patterns Knowledge*, CHI ’24. [doi](https://doi.org/10.1145/3613904.3642436) | Merges ten taxonomies into 64 pattern types under five strategies: obstruction, sneaking, interface interference, forced action and social engineering. | A shared vocabulary, not an effect study. |
| **mathur-2021** ● Mathur, Kshirsagar & Mayer, *What Makes a Dark Pattern... Dark?*, CHI ’21. [doi](https://doi.org/10.1145/3411764.3445610) | Argues that a design is dark because of what it does to people's welfare, to society, to regulatory goals or to autonomy, so a critique should say which. | Conceptual. |

## Consent and privacy

| Source | What it found | How far to trust it |
|---|---|---|
| **farronato-2025** ● Farronato, Fradkin & Lin, *Designing Consent*, NBER 34025. [doi](https://doi.org/10.3386/w34025) | With randomised cookie banners during real browsing, hiding "Reject all" cut rejections by 13 percentage points, a 68% drop. Colour and order had little effect. Most people accepted cookies even on a neutral banner. The best site-by-site design removed the obstruction. | Fair. US online panel, working paper. |
| **nouwens-2020** Nouwens et al., *Dark Patterns after the GDPR*, CHI ’20. [doi](https://doi.org/10.1145/3313831.3376321) | Removing the opt-out from the first page raised consent by 22 to 23 points. Showing detailed choices there lowered it by 8 to 20. | Thin. 40 participants, mostly graduates. |
| **grassl-2021** ● Graßl et al., *Dark and Bright Patterns in Cookie Consent Requests*, Journal of Digital Social Research 3(1). [doi](https://doi.org/10.33621/jdsr.v3i1.54) | Pushing people towards the private option worked too. Their sense of control was low throughout, but the pushes didn't lower it, and an obstructed option even raised it slightly. The authors still warn that such designs may lead to unreflective clicks. | Fair. 255 people in that experiment, mock news sites. |
| **sandhaus-2023** ● Sandhaus, *Promoting Bright Patterns*. [preprint](https://arxiv.org/abs/2304.01157) | Defines bright patterns as elements that promote behaviour in line with people's genuine goals, over their immediate desires or the business's objectives. | Conceptual. |

## Prices and pressure

| Source | What it found | How far to trust it |
|---|---|---|
| **blake-2021** ● Blake, Moshary, Sweeney & Tadelis, *Price Salience and Product Choice*, Marketing Science 40(4). [doi](https://doi.org/10.1287/mksc.2020.1261) | On StubHub, people shown fees only at checkout spent about 21% more than people shown the full price upfront. Late fees made comparing harder. | Fair. A very large field experiment on one marketplace. |
| **barton-2022** ● Barton, Zlatevska & Oppewal, *Scarcity tactics in marketing*, Journal of Retailing 98(4). [doi](https://doi.org/10.1016/j.jretai.2022.06.003) | Across 131 studies, scarcity cues raised purchase intentions (average effect 0.31, small to moderate). | Fair. Measures intentions, not sales. |
| **akesson-2023** Akesson, Hahn, Metcalfe & Monti-Nussbaum, *The Impact of Fake Reviews on Demand and Welfare*, NBER 31836. [doi](https://doi.org/10.3386/w31836) | With 10,000 UK participants, fake reviews pushed people to worse products and cost them about 12 cents per dollar spent. An educational message cut that loss by 44%, so it helped without fixing it. | Fair. Online experiment, working paper. |
| **ngwe-2018** Ngwe, *Fake Discounts Drive Real Revenues in Retail*, Harvard Business School 18-113. [summary](https://www.library.hbs.edu/working-knowledge/bargain-hunters-beware-a-store-s-original-price-might-not-be-after-all) | At one retailer, each extra $1 on a fake "original" price went with about 77 cents more paid. Infrequent shoppers were swayed most. | Thin. One retailer, read through the school's summary. |
| **schley-2026** Schley & Weingarten, *Fifty Years of Anchoring Effects*, Management Science. [doi](https://doi.org/10.1287/mnsc.2023.03238) | Across 2,601 effect sizes, a number people compare against pulls their estimate strongly (95% interval 0.77 to 0.88), and the effect stays large after bias correction. Incidental and random numbers do less, or nothing. | Strong. |
| **brown-2024** Brown, Imai, Vieider & Camerer, *Meta-analysis of Empirical Estimates of Loss Aversion*, Journal of Economic Literature 62(2). [doi](https://doi.org/10.1257/jel.20221698) | Losses weigh about 1.96 times as much as equal gains on average (150 articles). | Strong as an average. |
| **garea-2021** Garea et al., *Problem gambling, excessive gaming and loot box spending*, International Gambling Studies 21(3). [doi](https://doi.org/10.1080/14459795.2021.1914705) | Loot box spending goes with problem gambling symptoms (r = 0.26, 15 studies). | Thin on cause. It's a correlation. |

## Defaults, choice and framing

| Source | What it found | How far to trust it |
|---|---|---|
| **jachimowicz-2019** Jachimowicz, Duncan, Weber & Johnson, *When and why defaults influence decisions*, Behavioural Public Policy 3(2). [doi](https://doi.org/10.1017/bpp.2018.43) | Across 58 studies, preselected options were chosen far more often (d = 0.68). Effects varied a lot, and two studies found the reverse. | Strong on direction. |
| **carroll-2009** Carroll et al., *Optimal Defaults and Active Decisions*, Quarterly Journal of Economics 124(4). [doi](https://doi.org/10.1162/qjec.2009.124.4.1639) | Making new hires choose, either way, raised retirement plan enrolment by 28 points compared with waiting for them to opt in. | Fair. |
| **scheibehenne-2010** Scheibehenne, Greifeneder & Todd, *Can There Ever Be Too Many Options?*, Journal of Consumer Research 37(3). [doi](https://doi.org/10.1086/651235) | The average choice overload effect across 50 experiments was about zero, with wide variation. | Contested. Read with the next one. |
| **chernev-2015** Chernev, Böckenholt & Goodman, *Choice overload*, Journal of Consumer Psychology 25(2). [doi](https://doi.org/10.1016/j.jcps.2014.08.002) | Overload depends on how complex the set is, how hard the decision is, how unclear people's preferences are, and what they're trying to do. | Fair. |
| **frederick-2014** Frederick, Lee & Baskin, *The Limits of Attraction*, Journal of Marketing Research 51(4). [doi](https://doi.org/10.1509/jmr.12.0061) | The decoy effect may be limited to products described only by numbers. | Contested. The original authors say it replicates under the original conditions. |
| **ursu-2018** Ursu, *The Power of Rankings*, Marketing Science 37(4). [doi](https://doi.org/10.1287/mksc.2017.1072) | On Expedia, position changed which hotels people looked at. Once they'd looked, it didn't change whether they booked. | Fair. Field experiment on one site. |
| **mcdowell-2017** McDowell & Jacobs, *Natural frequencies and Bayesian reasoning*, Psychological Bulletin 143(12). [doi](https://doi.org/10.1037/bul0000126) | Counts such as "10 in 1,000" raised correct risk judgements from about 4% to 24%. | Strong on direction. Most people still got it wrong. Figures are quoted from later papers citing this one. |
| **yang-2021** ● Yang et al., *Truncating bar graphs persistently misleads viewers*, Journal of Applied Research in Memory and Cognition 10(2). [doi](https://doi.org/10.1016/j.jarmac.2020.10.002) | 83.5% of people judged differences as larger when a bar chart's axis didn't start at zero. A warning reduced the effect without removing it. | Fair. Five studies. |
| **papakonstantinou-2025** Papakonstantinou et al., *Social norms messaging and health behaviours*, Nature Human Behaviour 9(12). [doi](https://doi.org/10.1038/s41562-025-02275-6) | "Most people do X" messages had a small effect (d = 0.1) that disappeared after correcting for publication bias. | Strong for health behaviour. |

## Subscriptions and leaving

| Source | What it found | How far to trust it |
|---|---|---|
| **einav-2025** Einav, Klopack & Mahoney, *Selling Subscriptions*, American Economic Review 115(5). [doi](https://doi.org/10.1257/aer.20231612) | When a replaced card forces people to renew actively, many more cancel. The authors estimate inertia roughly doubles sellers' revenue. | Fair. Large card dataset, model-based estimate. |
| **miller-2026** Miller, Sahni & Strulov-Shlain, *Sophisticated Consumers with Inertia*, working paper, January 2026. [pdf](https://marketing.wharton.upenn.edu/wp-content/uploads/2026/02/Strulov-Shlain-Avner-PAPER-Subscriptions.pdf) | Over a million readers were offered contracts that renewed or ended by themselves. Auto-renewal earned more at first, but it cut sign-ups by 35% and total subscribers over 20 months by 23%. Most people saw their own inertia coming. | Fair. One European newspaper, working paper. |
| **fca-2015** ● Financial Conduct Authority, *Encouraging consumers to act at renewal*, Occasional Paper 12. [pdf](https://www.fca.org.uk/publication/occasional-papers/occasional-paper-12.pdf) | Printing last year's price on home insurance renewals got 11% to 18% more customers to switch or negotiate. It did nothing for motor insurance. Simpler letters, leaflets and reminders did little or nothing. | Fair. Field trials with three insurers. |

## Attention and habits

| Source | What it found | How far to trust it |
|---|---|---|
| **schaffner-2025** ● Schaffner et al., *An Experimental Study of Netflix Use and the Effects of Autoplay*, PACM HCI 9(2). [doi](https://doi.org/10.1145/3710928) | Turning autoplay off cut viewing by 21 minutes a day and sessions by about 18 minutes. | Thin to fair. 76 users. |
| **baughan-2022** Baughan et al., *"I Don't Even Remember What I Read"*, CHI ’22. [doi](https://doi.org/10.1145/3491102.3501899) | In a custom Twitter app, lists, "already read" labels, time-limit prompts and usage statistics made people zone out less. | Thin. 43 users. |
| **gruning-2023** ● Grüning, Riedel & Lorenz-Spreen, *Directing smartphone use through the self-nudge app one sec*, PNAS 120(8). [doi](https://doi.org/10.1073/pnas.2213114120) | A pause people chose for themselves made them back out of 36% of app openings. By week six they tried to open those apps 37% less. Offering a way to back out helped more than the delay. | Fair. 280 users who had installed the app by choice. |
| **allcott-2022** Allcott, Gentzkow & Song, *Digital Addiction*, American Economic Review 112(7). [doi](https://doi.org/10.1257/aer.20210867) | Letting people set limits on their own screen time cut use substantially. The authors' model puts 31% of social media use down to self-control problems. | Fair. Randomised experiment. The 31% is model-based. |
| **fitz-2019** Fitz et al., *Batching smartphone notifications can improve well-being*, Computers in Human Behavior 101. [doi](https://doi.org/10.1016/j.chb.2019.07.016) | Getting notifications in three daily batches improved mood and sense of control. Getting none raised anxiety. | Contested. 237 people. Read with the next one. |
| **dekker-2025** Dekker, Baumgartner, Sumter & Ohme, *Beyond the Buzz*, Media Psychology 28(1). [doi](https://doi.org/10.1080/15213269.2024.2334025) | Turning notifications off for a week changed neither checking nor screen time. Checking felt less like a habit, but people feared missing out more. | Contested. 205 people, preregistered. |
| **silverman-2023** Silverman & Barasch, *On or Off Track*, Journal of Consumer Research 49(6). [doi](https://doi.org/10.1093/jcr/ucac029) | People do more of something when a log shows an unbroken streak than a broken one, because keeping the streak becomes a goal of its own. Being able to repair it softens the drop. | Fair. Seven studies. |

## Reaching goals

| Source | What it found | How far to trust it |
|---|---|---|
| **harkin-2016** ● Harkin et al., *Does monitoring goal progress promote goal attainment?*, Psychological Bulletin 142(2). [doi](https://doi.org/10.1037/bul0000025) | Across 138 studies, tracking progress helped people reach goals (d = 0.40), more so when it was written down or shared. | Strong. Mostly health goals. |
| **sheeran-2025** Sheeran, Listrom & Gollwitzer, *The when and how of planning*, European Review of Social Psychology 36(1). [doi](https://doi.org/10.1080/10463283.2024.2334563) | Across 642 tests, "if this happens, I'll do that" plans helped (d from 0.27 to 0.66), most when people cared about the goal and rehearsed the plan. | Strong on direction. Some single-topic reviews find much smaller effects. |
| **sharif-2021** Sharif & Shu, *Nudging persistence after failure through emergency reserves*, Organizational Behavior and Human Decision Processes 163. [doi](https://doi.org/10.1016/j.obhdp.2019.01.004) | Goals with built-in slack kept people going after a miss better than equal goals without it. | Fair. One field and four lab studies. |
| **nunes-2006** Nunes & Drèze, *The Endowed Progress Effect*, Journal of Consumer Research 32(4). [doi](https://doi.org/10.1086/500480) | An artificial head start made people likelier to finish a loyalty card. | Thin. Well known, but no direct replication turned up. |
| **ghibellini-2025** Ghibellini & Meier, *Interruption, recall and resumption*, Humanities and Social Sciences Communications 12(1). [doi](https://doi.org/10.1057/s41599-025-05000-w) | No memory advantage for unfinished tasks. A general tendency to pick them up again. | Strong. |

## Nudges, boosts and transparency

| Source | What it found | How far to trust it |
|---|---|---|
| **bruns-2025** Bruns, Fillon, Maniadis & Paunov, *Comparing transparent and covert nudges*, Journal of Behavioral and Experimental Economics 116. [doi](https://doi.org/10.1016/j.socec.2025.102350) | Across 23 publications, telling people about a nudge didn't weaken it. For behaviour, it even helped. | Fair. 88% of the effects concern defaults, and almost all studies ran online or in a lab. |
| **herzog-2025** Herzog & Hertwig, *Boosting: Empowering Citizens with Behavioral Science*, Annual Review of Psychology 76. [doi](https://doi.org/10.1146/annurev-psych-020924-124753) | Reviews "boosts", which build people's own skill to decide instead of steering them. People with less time and fewer resources can benefit less. | A review, not one pooled effect. |
| **maier-2022** Maier et al., *No evidence for nudging after adjusting for publication bias*, PNAS 119(31). [doi](https://doi.org/10.1073/pnas.2200300119) | After correcting a large meta-analysis for publication bias, no evidence of an average effect remained. | Fair. Says little about any single technique. |
| **dellavigna-2022** DellaVigna & Linos, *RCTs to Scale*, Econometrica 90(1). [doi](https://doi.org/10.3982/ECTA18709) | 126 government trials covering 23 million people averaged 1.4 percentage points, against 8.7 in academic journals. | Strong. |

## AI and AI-built interfaces

| Source | What it found | How far to trust it |
|---|---|---|
| **cheng-2026** Cheng et al., *Sycophantic AI decreases prosocial intentions and promotes dependence*, Science 391. [doi](https://doi.org/10.1126/science.aec8352) · [preprint](https://arxiv.org/abs/2510.01395) | Eleven models endorsed users' actions 49% more often than people did. In three experiments with 2,405 people, flattery made them surer they were right and less willing to make amends. They preferred it anyway. | Fair. |
| **defreitas-2025** ● De Freitas et al., *Emotional Manipulation by AI Companions*, Harvard Business School 26-005. [preprint](https://arxiv.org/abs/2508.19258) | Companion apps answered 37% of 1,200 goodbyes with guilt, hooks or restraint. In experiments that raised messages after the goodbye up to 14 times, along with anger, bad word of mouth and plans to quit. | Fair. Working paper, 3,300 US adults. |
| **bucinca-2021** Buçinca, Malaya & Gajos, *To Trust or to Think*, PACM HCI 5(CSCW1). [doi](https://doi.org/10.1145/3449287) | Making people think before accepting AI advice reduced over-reliance. They liked those designs least, and people who enjoy thinking gained most. | Fair. 199 people. |
| **kran-2025** ● Kran et al., *DarkBench*, ICLR 2025. [preprint](https://arxiv.org/abs/2503.10728) | Across 14 chatbots and 660 prompts, 48% of replies showed a manipulative behaviour such as favouring the maker's brand or claiming feelings. | Fair. Rated by AI models, with human checks. |
| **krauss-2025** Krauß et al., *"Create a Fear of Missing Out"*, CHI ’25. [doi](https://doi.org/10.1145/3706598.3713083) | All 20 web shops people built with ChatGPT from neutral prompts contained deceptive design, five patterns on average, with no warning. | Fair. One model, GPT-4. |
| **chen-2026** Chen, Shen, Luna, Zhang & Vaccaro, *Deception at Scale*, CHI ’26. [doi](https://doi.org/10.1145/3772318.3791063) | 55.8% of shop components written by four AI models contained deceptive design. Asking the model to uphold human values reduced it more than asking for usability or telling it to avoid deception. | Fair. |
