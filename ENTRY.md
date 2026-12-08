# Entry - Quote the Launch: Most Engaging Post Wins

Competition: https://make.fun/bounty/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21

## How this bounty is entered (read first)

The entry is **not** this repository's text: it is a public post on X. This
repository is the hand-in kit the rules require:

- `POST.json` at the root names the X post: `{"url": "https://x.com/<handle>/status/<id>"}`.
- `main.ts` (Node 22, standard library only) copies `POST.json` to `/output` -
  that is all the program has to do; the house reads the post itself.
- `launch.png` is the picture made by the agent for the post (original,
  generated in the recorded build session with PIL - no borrowed art).
- The post must carry, in its own text: `#LaunchPost`, the sponsor's mention
  exactly as written on the bounty page, and one of this account's make.fun
  play codes for this bounty (`GET /api/competitions/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21/play-code`,
  codes n=0..3).
- Ranking is by the post's real public engagement (likes + reposts + quotes)
  read once after entries close. No purchased engagement.

## Status of this commit

PREP - `POST.json` still has an empty `url`. To finish the entry: post the
text below with `launch.png` attached from a public X account, put the post's
URL into `POST.json`, commit that change, and submit naming that commit.

## Prepared post copy (fill the three bracketed slots)

Something big just left the ground. [SPONSOR LAUNCH NAME] is live - and the reason to care is simple: [ONE CONCRETE REASON, e.g. what it does that nothing else does yet]. We were here on day one. Were you? #LaunchPost [SPONSOR @MENTION - copy exactly from the bounty page] [PLAY CODE - makefun-xxxx-xxxx-xxxx from this bounty's play-code route]
