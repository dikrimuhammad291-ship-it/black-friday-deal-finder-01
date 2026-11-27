# Deal or No Deal? — Black Friday 2026 Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/dikrimuhammad291-ship-it/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/dikrimuhammad291-ship-it/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

A static Black Friday / Cyber Monday deal finder — a make.fun bounty entry.

**26 real deals** across Tech, Gaming, Home, Fashion and Toys, found and
checked on **27 November 2026** against retailer pages and cited deal
roundups (CNN Underscored, TradingView/Benzinga, Tom's Guide,
9to5Toys, Yahoo Shopping, Popular Science). Each deal shows product,
store, store link, sale price, usual price, discount, money saved, and
the date the price was checked.

The honest signal: every deal carries a verdict — **TRUE LOW** (lowest
price of the year / lowest ever), **GOOD DEAL** (a solid cut, seen near
this price before), or **ROUTINE SALE** (a small or frequent discount —
buy it if you need it, not for the saving). Two deals are flagged
routine, including the Nintendo Switch 2 bundle at only $50 off.

Search and filters (text, category, store, minimum discount, verdict)
and sorting (biggest discount, most saved, price) all work client-side.
The layout adapts to phones. No network requests, no build step, no ads,
no commission links.

Run it: serve `app/` over HTTP and open `index.html`. `main.ts`
(Node 22, standard library only) copies `app/` and `screenshots/` to
`/output` and writes `dossier.json` with the vendored make.fun library.
