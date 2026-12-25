# Light patterns audit: Quibblebean Coffee Club

Your friend has a point. The shop makes joining easy and leaving hard, and two of its claims aren't true. Fix cancelling first: it's probably why support gets those emails. Some parts that look pushy are honest, and they're listed at the end. I read all the code and measured the checkout in a browser. I couldn't see your order data or your reviews.

| | What happens | Severity | Confidence |
|---|---|---|---|
| 1 | People can cancel only by phone, on weekday mornings | Critical | Confirmed |
| 2 | Everyone pays for shipping protection they didn't choose | Critical | Confirmed |
| 3 | The €24 subscription is in tiny grey text under the last button | Critical | Confirmed |
| 4 | A €9 box costs €15.40 at the last step | High | Confirmed |
| 5 | The countdown and the visitor count are invented | High | Confirmed |
| 6 | Turning down the grinder means insulting yourself | Medium | Confirmed |

## 1. People can cancel only by phone, on weekday mornings

**Where:** `shop/account.html:18`

**What they see:** a phone number that's staffed 15 hours a week, and a request for a customer number and the last invoice. Joining takes four clicks and two fields. Until they get through, the €24 charges continue.

**Why it works on people:** effort makes people put things off. In one experiment, obstruction raised acceptance of a product offer from 49% to 61% (reported in [Schaffner et al., 2026](https://doi.org/10.1145/3772318.3790383)). One analysis of card data suggests that inertia roughly doubles what subscription sellers earn ([Einav et al., 2025](https://doi.org/10.1257/aer.20231612)).

**Do this instead:** put the way out where people joined. The page already handles "Skip" in one click, so use the same pattern.

```html
<h2>Leave the club</h2>
<p>You won't be charged again. Too much coffee? You can also skip a box above.</p>
<button class="button" data-action="cancel">Cancel my club</button>
```

Then add `/api/club/cancel` to `shop/server.js:20`, stop the billing there, and confirm by email.

**Check it worked:** emails asking how to cancel should all but disappear.

**Law:** a German shop may conflict with [section 312k of the Civil Code](https://www.gesetze-im-internet.de/bgb/__312k.html), which requires a cancel button for subscriptions sold online. Ask a lawyer.

## 2. Everyone pays for shipping protection they didn't choose

**Where:** `shop/shop.js:24`

**What they see:** "Shipping protection €2.90" in the summary, with no way to remove it.

**Why it works on people:** most people keep what's already set. Across 58 studies, preselected options were chosen far more often ([Jachimowicz et al., 2019](https://doi.org/10.1017/bpp.2018.43)). Here they can't even say no.

**Do this instead:** delete that line. If you want to keep selling protection, ask about it in step 1 with nothing selected.

```html
<fieldset>
  <legend>Add shipping protection for €2.90?</legend>
  <label><input type="radio" name="protection" value="no" required /> No</label>
  <label><input type="radio" name="protection" value="yes" required /> Yes</label>
</fieldset>
```

**Check it worked:** the share of people who choose it. If hardly anyone does, drop it.

**Law:** in the EU, buyers can claim back a paid extra that was added by default ([Directive 2011/83](https://eur-lex.europa.eu/eli/dir/2011/83/oj), Article 22). The seller also carries the risk until delivery (Article 20), so check what this protection adds.

## 3. The €24 subscription is in tiny grey text under the last button

**Where:** `shop/checkout.html:31`, `shop/shop.css:9`

**What they see:** "First box €9" on the front page, and "Start my club" at the end. Under that, 10px text with a contrast of 2.1 to 1 says that €24 every two weeks follows. The button's text is nearly twice the size and four times the contrast.

**Why it works on people:** they miss it now, and inertia does the rest (see finding 1).

**Do this instead:** say it next to the price on the front page, where people decide.

```html
<p class="price">First box <strong>€12.50</strong>, handling included</p>
<p>Then €24 every two weeks. Skip or cancel any time.</p>
```

Say it again next to the last button, at normal size, and let the button say what it does. Fill in the date of the first €24 charge in `showSummary()`.

```html
<p>€12.50 today. Then €24 every two weeks, starting <time id="next-charge">14 January</time>. Skip or cancel any time in My club.</p>
<button class="button" id="pay">Pay €12.50 and join</button>
```

**Check it worked:** refunds and cancellations straight after the second charge.

**Law:** in the EU, the renewal terms have to be clear and prominent just before the order, and the button has to say that ordering costs money (Directive 2011/83, Article 8). This page may conflict with both.

## 4. A €9 box costs €15.40 at the last step

**Where:** `shop/index.html:14`, `shop/shop.js:26`

**What they see:** €9 on the front page. The €3.50 handling fee and the protection first appear after they've typed in their address.

**Why it works on people:** by then they've put in the effort and stopped comparing. In a large StubHub field experiment, people who saw fees only at checkout spent about 21% more ([Blake et al., 2021](https://doi.org/10.1287/mksc.2020.1261)).

**Do this instead:** include the fee in the front page price, as in finding 3. Expect some people to leave earlier. They're the ones who'd have felt tricked at the end.

**Check it worked:** the share of people who leave at the summary.

## 5. The countdown and the visitor count are invented

**Where:** `shop/shop.js:6` and `shop/shop.js:13`

**What they see:** an offer that ends in 15 minutes. The clock starts again on every visit, and nothing changes when it reaches zero. "People looking at this right now" is a random number between 25 and 54.

**Why it works on people:** time pressure and other people's interest crowd out comparing. How well it sells is less clear. Limited-time messages beat three other pressure tactics in one experiment (reported in [Schaffner et al., 2026](https://doi.org/10.1145/3772318.3790383)), and "must act now" messages did nothing in another ([Luguri & Strahilevitz, 2021](https://doi.org/10.1093/jla/laaa006)).

**Do this instead:** delete both. You already have two true reasons to order today, so give them the space.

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

**Law:** EU rules already ban falsely saying that an offer is available only for a very limited time (Directive 2005/29, Annex I, no. 7). The timer may conflict with that.

## 6. Turning down the grinder means insulting yourself

**Where:** `shop/checkout.html:24`

**What they see:** "No thanks, I like stale coffee" in pale 12px text, under a button with nine times the area.

**Why it works on people:** guilt, plus a "no" that's easy to miss. In one experiment, a shaming screen won about a quarter of the sign-ups to a dubious plan ([Luguri & Strahilevitz, 2021](https://doi.org/10.1093/jla/laaa006)).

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
- Skipping a box takes one click.
- The review link opens with the worst ones first.

## Not checked

- "4.6 from 318 verified orders" is typed into the page. Compare it with the review data, and load it from there.
- Whether people get an email before each charge.
