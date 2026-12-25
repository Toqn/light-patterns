# Law, as pointers

**Checked on 25 December 2026.** This area moves every few months. Before you rely on an entry, open its link and check the status. This isn't legal advice, so write "may conflict with", never "violates", and suggest a lawyer when the stakes are high.

## Where things stand

| Rule | Status | What it means for an interface |
|---|---|---|
| **EU Digital Services Act**, [Regulation 2022/2065](https://eur-lex.europa.eu/eli/reg/2022/2065/oj), Article 25 | In force for online platforms | No design that deceives, manipulates or otherwise impairs free and informed decisions. It names three practices: making some choices more prominent, asking again after a choice was made, and making it harder to leave than to join. It leaves out practices that consumer law or the GDPR already covers, so a shop's checkout or a cookie banner usually falls under those. |
| **EU consumer law**, Directives [2005/29](https://eur-lex.europa.eu/eli/dir/2005/29/oj) and [2011/83](https://eur-lex.europa.eu/eli/dir/2011/83/oj) | In force | Bans unfair commercial practices, several of them by name ([see below](#what-eu-law-already-bans-or-requires)). Since 19 June 2026, traders selling online must also offer an online withdrawal function ([Directive 2023/2673](https://eur-lex.europa.eu/eli/dir/2023/2673/oj)). National start dates vary. |
| **EU Digital Fairness Act**, [COM(2026) 1100](https://commission.europa.eu/document/download/0575d59f-554f-4a9e-b54b-e6b717175809_en?filename=Proposal+for+a+Digital+Fairness+Act.pdf) | **Proposal** of 11 November 2026. Not law. Would apply 12 months after it enters into force. | Article 10 bans dark patterns in general, and Annex I lists ten banned outright ([see below](#what-the-eu-proposes-to-ban-next)). Articles 14 to 16 cover in-app currencies and paid random rewards. Article 17 would let people switch off autoplay, endless feeds, penalties for not coming back, and systems that act like a friend to keep them there. Article 23 requires an online way to end a contract. |
| **GDPR**, with [EDPB Guidelines 03/2022](https://www.edpb.europa.eu/system/files/2023-02/edpb_03-2022_guidelines_on_deceptive_design_patterns_in_social_media_platform_interfaces_v2_en_0.pdf) | In force | Consent has to be freely given and as easy to withdraw as to give. The guidelines cover deceptive design on social media. |
| **Germany and France, cancel buttons**, [BGB section 312k](https://www.gesetze-im-internet.de/bgb/__312k.html) and [Code de la consommation L215-1-1](https://www.inc-conso.fr/content/vous-pouvez-resilier-votre-contrat-dabonnement-en-quelques-clics) | In force | If people can subscribe on your site, they must be able to cancel there too, through a clearly labelled button that's easy to reach. |
| **UK Digital Markets, Competition and Consumers Act 2024** | Unfair practices rules in force since 6 April 2025. Subscription rules [start on 1 January 2027](https://www.legislation.gov.uk/uksi/2026/1365/made). | Covers [drip pricing and fake reviews](https://www.gov.uk/government/publications/unfair-commercial-practices-cma207/unfair-commercial-practices) now. The subscription rules add reminders, cooling-off rights and easier exits. |
| **US federal law**: FTC Act section 5 and the Restore Online Shoppers' Confidence Act | In force. A court struck down the FTC's click-to-cancel rule in July 2025. The FTC [asked for comments on a new one](https://www.federalregister.gov/documents/2026/03/13/2026-04952/rule-concerning-the-use-of-prenotification-negative-option-plans) in March 2026. | Clear terms before billing, real consent, and a simple way to cancel. Many states have their own auto-renewal laws. |
| **California privacy rules**, [CCPA regulations](https://cppa.ca.gov/regulations/pdf/ccpa_regs_coic.pdf), section 7004 | In force | Saying no to data use can't be longer or harder than saying yes. Agreement won through a dark pattern isn't consent. Effect counts more than intent. |
| **India**, [Guidelines for Prevention and Regulation of Dark Patterns, 2023](https://pib.gov.in/PressReleasePage.aspx?PRID=1983994) | In force since 30 November 2023 | Names 13 dark patterns and bans them for platforms, sellers and advertisers. |

## What EU law already bans or requires

These apply today to businesses selling to consumers, through each country's own law. [Directive 2019/2161](https://eur-lex.europa.eu/eli/dir/2019/2161/oj) added the ones marked *.

| Rule | In short | Here |
|---|---|---|
| 2005/29, Annex I, no. 7 | Don't falsely say that something is available only for a very limited time. | `fake-deadline` |
| 2005/29, Annex I, no. 11a* | Say so when a search result is an advert or paid to rank higher. | `loaded-recommendation` |
| 2005/29, Annex I, nos. 23b and 23c* | No fake reviews. Don't say reviews come from real buyers without checking. | `borrowed-crowd` |
| 98/6, Article 6a* | A discount has to show the lowest price of at least the past 30 days. | `inflated-anchor` |
| 2011/83, Article 8 | Show the total price and the renewal terms clearly, just before the order. The button has to say that ordering costs money. | `late-fees`, `buried-commitment` |
| 2011/83, Article 22 | No paid extras by default. Buyers can claim that money back. | `smuggled-extra`, `preselected-yes` |
| 2011/83, Article 20 | The seller carries the risk until delivery, so check what a paid "shipping protection" adds. | `smuggled-extra` |

## Recent decisions

- **TikTok, 17 December 2026.** [€1.91 billion fine](https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2854) under the Digital Services Act. The Commission named infinite scroll, autoplay and highly personalised feeds, and said screen-time limits didn't help people enough. The grounds were risk assessment and mitigation (Articles 34 and 35), which apply only to very large platforms.
- **X, 5 December 2025.** [€120 million fine](https://ec.europa.eu/commission/presscorner/detail/en/ip_25_2934), partly because paid "verified" checkmarks deceived users (Article 25).
- **Amazon, 25 September 2025.** [$2.5 billion settlement](https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-secures-historic-25-billion-settlement-against-amazon) with the FTC over signing people up to Prime without clear consent and making it hard to cancel. Amazon has to show a clear button to decline.

## What the EU proposes to ban next

Ten practices from Annex I, Part III of the Digital Fairness Act proposal, matched to this skill's names. The wording is shortened, so quote the [proposal](https://digitalfairness.com/proposal/annexes/1/#part-iii) itself (that link is an independent copy).

| No. | In short | Here |
|---|---|---|
| 53 | False claims about availability or popularity | `unbacked-scarcity`, `borrowed-crowd` |
| 54 | Scarcity messages repeated throughout an order | `unbacked-scarcity`, `fake-deadline` |
| 55 | Paid extras by default | `preselected-yes`, `smuggled-extra` |
| 56 | Presenting "no" as the wrong choice | `shamed-no` |
| 57 | Pretending the highlighted option is the only one | `hidden-refusal`, `forced-sign-up` |
| 58 | Asking again after a choice was made | `asks-again` |
| 59 | Misleading or ambiguous wording, double negatives | `trick-wording` |
| 60 | Price, duration or renewal less prominent than the rest | `buried-commitment` |
| 61 | Notifications that falsely suggest contact or urgency | `bait-notification` |
| 62 | Refusing, withdrawing or changing made harder than necessary | `hidden-refusal`, `blocked-exit` |
