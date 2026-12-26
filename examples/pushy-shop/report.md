# Light patterns audit: Quibblebean Coffee Club

The shop makes joining easy and leaving hard, and two of its claims aren't true. Fix cancellation first. The phone-only route could explain the support emails. I checked the code and measured the checkout in a browser. The sample server doesn't process payments, so the findings describe what the shop shows and includes in the order. I couldn't verify actual charges or review data.

| | What happens | Severity | Confidence |
|---|---|---|---|
| 1 | People can cancel only by phone, on weekday mornings | Critical | Confirmed |
| 2 | The order includes shipping protection nobody chose | Critical | Confirmed |
| 3 | The €24 subscription is in tiny grey text under the last button | Critical | Confirmed |
| 4 | A €9 box costs €15.40 at the last step | High | Confirmed |
| 5 | The countdown and the visitor count are invented | High | Confirmed |
| 6 | Turning down the grinder means insulting yourself | Medium | Confirmed |

## 1. People can cancel only by phone, on weekday mornings

**Where:** `shop/account.html:18`

**What they see:** a phone number with 15 hours of advertised availability a week, and a request for a customer number and the last invoice. Joining takes four clicks and two fields. Someone who can't get through risks another €24 charge.

**Why it works on people:** the call can force people to put off cancelling. There's fair evidence for inertia from [Einav et al., 2025](https://doi.org/10.1257/aer.20231612). Cancellations rose when people had to renew actively after a card replacement. The study didn't test phone queues.

**Do this instead:** put a clear way out on the site. Open a confirmation page that shows which membership will end, when it ends and what happens to pending orders.

```html
<h2>Leave the club</h2>
<a class="button" href="/club/cancel">Cancel my membership</a>
```

Build that page with a final "Confirm cancellation" button. Connect it to billing, handle errors, and confirm the end date on screen and by email after the cancellation succeeds.

**Check it worked:** track completed cancellation requests and emails asking how to cancel per 1,000 members.

**Law:** if German law applies, the phone-only route may conflict with [section 312k of the Civil Code](https://www.gesetze-im-internet.de/bgb/__312k.html). For covered contracts it requires an accessible cancellation button, a confirmation page and a final button. Ask a lawyer to check the flow.

## 2. The order includes shipping protection nobody chose

**Where:** `shop/shop.js:24`

**What they see:** "Shipping protection €2.90" in the summary, with no way to remove it.

**Why it works on people:** even someone who spots the extra has to abandon checkout to avoid it. That's visible in the code.

**Do this instead:** delete the protection item from `box` in `shop.js`. If you keep selling it, offer an unticked box in step 1 and add the item to the order only when the buyer ticks it.

**Check it worked:** no order should include protection without an explicit request.

**Law:** in the EU, buyers can claim back a paid extra added by default ([Directive 2011/83](https://eur-lex.europa.eu/eli/dir/2011/83/oj), Article 22). For delivery arranged by the shop, the seller generally carries the risk until receipt (Article 20). Check what this protection adds.

## 3. The €24 subscription is in tiny grey text under the last button

**Where:** `shop/checkout.html:31`, `shop/shop.css:9`

**What they see:** "First box €9" on the front page, and "Start my club" at the end. Under that, 10px text with a contrast of 2.1 to 1 says that €24 every two weeks follows. The button's text is nearly twice the size and four times the contrast.

**Why it works on people:** people can miss the commitment now and keep paying through inertia later (see finding 1).

**Do this instead:** say it next to the price on the front page, where people decide.

```html
<p class="price">First box <strong>€12.50</strong>, handling included</p>
<p>Then €24 every two weeks until you cancel.</p>
```

Repeat the terms next to the last button at normal size. Get the first renewal date from billing before enabling payment. The sample server doesn't supply that date yet. If it can't be confirmed, explain the problem and offer a retry.

```html
<p id="renewal" role="status">Checking your first renewal date…</p>
<button class="button" id="pay" disabled>Pay and join</button>
```

Pass the confirmed, formatted date into `showSummary(nextChargeDate)`. Inside that function use the same `total` as the order summary. With protection removed, that's €12.50 for the box alone or €61.50 with the grinder.

```js
$('#pay').textContent = `Pay €${total.toFixed(2)} and join`
if (nextChargeDate) {
  $('#renewal').textContent = `Then €24 every two weeks, starting ${nextChargeDate}, until you cancel.`
  $('#pay').disabled = false
}
```

**Check it worked:** refunds and cancellations straight after the second charge.

**Law:** in the EU, the renewal terms have to be clear and prominent just before the order, and the button has to say that ordering costs money (Directive 2011/83, Article 8). This page may conflict with both.

## 4. A €9 box costs €15.40 at the last step

**Where:** `shop/index.html:14`, `shop/shop.js:26`

**What they see:** €9 on the front page. The €3.50 handling fee and the protection first appear after the address and grinder steps.

**Why it works on people:** the first price makes the box look cheaper when people compare offers. In one large StubHub experiment, showing fees late raised revenue per visitor by about 21%, partly because more visitors bought tickets. That's fair evidence from a different market ([Blake et al., 2021, Table 3](https://doi.org/10.1287/mksc.2020.1261)).

**Do this instead:** include the fee in the front page price, as in finding 3. Some people may decide against the box earlier.

**Check it worked:** the share of people who leave at the summary.

## 5. The countdown and the visitor count are invented

**Where:** `shop/shop.js:6` and `shop/shop.js:13`

**What they see:** an offer that ends in 15 minutes. The clock starts again on every visit, and nothing changes when it reaches zero. "People looking at this right now" is a random number between 25 and 54.

**Why it works on people:** the clock and the crowd suggest a reason to rush. Evidence on purchase decisions is mixed. Limited-time messages beat three other pressure tactics in one experiment (reported in [Schaffner et al., 2026](https://doi.org/10.1145/3772318.3790383)). A scarcity message and one-minute countdown produced no significant increase in sign-ups in another ([Luguri & Strahilevitz, 2021](https://doi.org/10.1093/jla/laaa006)).

**Do this instead:** delete both. Keep the existing stock and roast information in a single place. Replace the offer, visitor count, stock and roast paragraphs with this one.

```html
<p class="offer">Order by 14:00 and we roast it today. <span id="stock"></span></p>
```

Careful with `shop.js`: the honest stock count sits inside the timer's `if`, so it would disappear with the timer. Replace lines 5 to 18 with this:

```js
if ($('#stock')) {
  const { bagsLeft, updatedAt } = await (await fetch('/api/stock')).json()
  if (bagsLeft < 10) $('#stock').textContent = `${bagsLeft} bags left from today's roast, updated ${updatedAt}.`
}
```

**Check it worked:** repeat orders, not just first orders. A test that watches only first orders may favour the fake timer.

**Law:** EU rules ban false claims of very limited availability that push people into an immediate decision without enough time to choose (Directive 2005/29, Annex I, no. 7). The timer may conflict with that.

## 6. Turning down the grinder means insulting yourself

**Where:** `shop/checkout.html:24`

**What they see:** "No thanks, I like stale coffee" in pale 12px text, under a button with nine times the area.

**Why it works on people:** the wording makes saying no feel embarrassing, and the button is easy to miss. One experiment provides fair evidence on the wording. With a shaming refusal, 19.6% accepted a fictitious protection plan, compared with 14.8% with neutral wording ([Luguri & Strahilevitz, 2021, Table 3](https://doi.org/10.1093/jla/laaa006)).

**Do this instead:** two buttons of the same size that say what they do.

```html
<button class="button" data-add="grinder" data-next="step-3">Add the grinder, €49</button>
<button class="button" data-next="step-3">Continue without it</button>
```

**Check it worked:** how many grinders come back.

## Already light

- **"4 bags left from today's roast, updated 10:42."** It comes from the packing station's own count, says what it counts, and appears only when stock is low.
- **"Order by 14:00 and we roast it today."** The server uses the same cut-off to set the roast date.
- The newsletter box starts unticked.
- There's a one-click button to request a skip.
- The review link asks for the worst reviews first.

## Not checked

- "4.6 from 318 verified orders" is typed into the page. Compare it with the review data, and load it from there.
- Whether the packing station keeps the count current and the review page honours the sort order.
- Whether skips stop a shipment and people get an email before each charge. The sample endpoints only acknowledge requests.
