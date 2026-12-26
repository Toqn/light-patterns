# Law, as pointers

**Checked on 25 December 2026.** This area moves every few months. Before you rely on an entry, open its link and check the status. This isn't legal advice, so write "may conflict with", never "violates", and suggest a lawyer when the stakes are high.

## Where things stand

| Rule | Status | What it means for an interface |
|---|---|---|
| **EU Digital Services Act**, [Regulation 2022/2065](https://eur-lex.europa.eu/eli/reg/2022/2065/oj/eng), Articles 19 and 25 | In force for online platforms. Check Article 19 for the micro and small enterprise exemption. | Covers deception, manipulation and other material interference with free and informed decisions. Article 25(3) names prominence, repeated prompts and harder exits as topics for guidance. Check the context before flagging them. Article 25 excludes practices covered by Directive 2005/29 or the GDPR. |
| **EU consumer law**, Directives [2005/29](https://eur-lex.europa.eu/eli/dir/2005/29/oj) and [2011/83](https://eur-lex.europa.eu/eli/dir/2011/83/oj) | In force | Bans unfair commercial practices ([see below](#what-eu-law-already-bans-or-requires)). Since 19 June 2026, where consumers have a right of withdrawal for contracts concluded online, traders must offer an online withdrawal function throughout that period ([Directive 2023/2673](https://eur-lex.europa.eu/eli/dir/2023/2673/oj/eng), Article 11a of the amended directive). Check national implementation and exceptions. Ending an ongoing subscription is a separate question. |
| **EU Digital Fairness Act**, [COM(2026) 1100](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52026PC1100) | **Proposal** of 11 November 2026. Not in force. Would apply 12 months after entry into force. | Article 10 would prohibit dark patterns and Annex I lists ten practices [below](#what-the-eu-proposes-to-ban-next). Articles 14 to 16 cover in-app currencies, paid random rewards and pay-to-win features. For products that encourage compulsive or excessive use, Article 17 would require controls for features like autoplay, endless feeds and streak penalties. Article 23 would require traders who offer online sign-up to let people terminate online. |
| **[GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/)**, Article 7, with [EDPB Guidelines 03/2022](https://www.edpb.europa.eu/system/files/2023-02/edpb_03-2022_guidelines_on_deceptive_design_patterns_in_social_media_platform_interfaces_v2_en_0.pdf) | In force | Consent has to be freely given and as easy to withdraw as to give. The guidelines cover deceptive design on social media. |
| **Germany**, [BGB section 312k](https://www.gesetze-im-internet.de/bgb/__312k.html) | In force | For ongoing paid contracts covered by the rule and offered on a website, provide an easily accessible cancellation button leading directly to a confirmation page with a final button. Check exclusions, including financial services. |
| **France**, Code de la consommation [L215-1-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046190107/2026-07-10) and [D215-1](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000047614999/2026-07-29) | In force | Provide a free, easy-to-find electronic cancellation function for covered contracts concluded electronically or where the trader offers electronic sign-up at the time of cancellation. |
| **UK Digital Markets, Competition and Consumers Act 2024** | Unfair practices rules in force since 6 April 2025. Subscription rules [start on 1 January 2027](https://www.legislation.gov.uk/uksi/2026/1365/made). | Covers [drip pricing and fake reviews](https://www.gov.uk/government/publications/unfair-commercial-practices-cma207/unfair-commercial-practices) now. The subscription rules add reminders, cooling-off rights and easier exits. |
| **US federal law**: FTC Act section 5 and [Restore Online Shoppers' Confidence Act, 15 USC 8403](https://uscode.house.gov/us/usc/119-120/t15/s8403/) | In force. A court struck down the FTC's click-to-cancel rule in July 2025. The FTC [asked for comments on a new one](https://www.federalregister.gov/documents/2026/03/13/2026-04952/rule-concerning-the-use-of-prenotification-negative-option-plans) in March 2026. | For online negative options such as automatic renewal, disclose material terms clearly before collecting billing details, obtain express informed consent before charging and make it simple to stop recurring charges. Many states have their own auto-renewal laws. |
| **California privacy rules**, [CCPA regulations](https://cppa.ca.gov/regulations/pdf/ccpa_regs_coic.pdf), section 7004 | In force | Saying no to data use can't be longer or harder than saying yes. Agreement won through a dark pattern isn't consent. Effect counts more than intent. |
| **India**, [Guidelines for Prevention and Regulation of Dark Patterns, 2023](https://pib.gov.in/PressReleasePage.aspx?PRID=1983994) | In force since 30 November 2023 | Names 13 dark patterns and bans them for platforms, sellers and advertisers. |

## What EU law already bans or requires

These apply today to businesses selling to consumers, through each country's own law. [Directive 2019/2161](https://eur-lex.europa.eu/eli/dir/2019/2161/oj) added the ones marked *.

| Rule | In short | Here |
|---|---|---|
| 2005/29, Annex I, no. 7 | Don't falsely say that something is available only for a very limited time to force an immediate decision without enough time to choose. | `fake-deadline` |
| 2005/29, Annex I, no. 11a* | Say so when a search result is an advert or paid to rank higher. | `loaded-recommendation` |
| 2005/29, Annex I, nos. 23b and 23c* | No fake reviews. Don't say reviews come from real buyers without checking. | `borrowed-crowd` |
| 98/6, Article 6a* | For announced price cuts on [goods](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A52021XC1229%2806%29), generally show the seller's lowest price over at least the previous 30 days. Check national exceptions for perishables, new arrivals and successive reductions. | `inflated-anchor` |
| 2011/83, Article 8 | Show the total price and the renewal terms clearly, just before the order. The button has to say that ordering costs money. | `late-fees`, `buried-commitment` |
| 2011/83, Article 22 | No paid extras by default. Buyers can claim that money back. | `smuggled-extra`, `preselected-yes` |
| 2011/83, Article 20 | The seller generally carries the risk until receipt. Check who arranged delivery. The risk can pass earlier if the buyer hires a carrier the seller didn't offer. | `smuggled-extra` |

## Recent decisions

- **TikTok, 17 December 2026.** [€1.91 billion fine](https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2854) under the Digital Services Act. The Commission named infinite scroll, autoplay and highly personalised feeds, and said screen-time limits didn't help people enough. The grounds were risk assessment and mitigation (Articles 34 and 35), which apply only to very large platforms.
- **X, 5 December 2025.** [€120 million fine](https://ec.europa.eu/commission/presscorner/detail/en/ip_25_2934), partly because paid "verified" checkmarks deceived users (Article 25).
- **Amazon, 25 September 2025.** [$2.5 billion settlement](https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-secures-historic-25-billion-settlement-against-amazon) with the FTC over signing people up to Prime without clear consent and making it hard to cancel. Amazon has to show a clear button to decline.

## What the EU proposes to ban next

The [official proposal](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52026PC1100) lists these ten practices in Annex I, Part III. These summaries map them to the skill's names. Check the original wording before quoting.

| No. | In short | Here |
|---|---|---|
| 53 | False claims or missing qualifications about availability or popularity | `unbacked-scarcity`, `borrowed-crowd` |
| 54 | Scarcity messages repeated throughout an order | `unbacked-scarcity`, `fake-deadline` |
| 55 | Assuming consent to pay for extras, different quantities or substitute products | `preselected-yes`, `smuggled-extra` |
| 56 | Portraying refusal to buy or continue as the wrong choice | `shamed-no` |
| 57 | Pretending the highlighted option is the only one | `hidden-refusal`, `forced-sign-up` |
| 58 | Persistently asking people to repeat or change a decision without a legal need | `asks-again` |
| 59 | Misleading or ambiguous wording, double negatives | `trick-wording` |
| 60 | Price, duration or automatic renewal less prominent than other material information in an invitation to buy | `buried-commitment` |
| 61 | Notifications that falsely suggest contact or urgency | `bait-notification` |
| 62 | Disproportionately many, complex or time-consuming steps to refuse, withdraw or change a choice | `hidden-refusal`, `blocked-exit` |
