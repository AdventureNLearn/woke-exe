# WOKE.EXE

**[Run the scanner](https://adventurenlearn.github.io/woke-exe/)** · [Try case #000](https://adventurenlearn.github.io/woke-exe/#000) · [Read the matcher](scanner.js)

An AOSGPT production by AdventureNLearn · Department of Finding Out

> WE BUILT A BULLSHIT DETECTOR. IT ASKED FOR OUR SOURCE CODE. FUCK.

## What happens when I press the big green button?

Paste public text, attach a plain text file, or name a subject and supply an excerpt. Compare two speeches, policies, profiles, pitches, games or anything else under the same checks. Try the corporate apology or the anti-woke coffee ad. We made those up. [Our own embarrassing audit](tests/000-self-audit.json) is real.

Every match comes with the surrounding text and a question you can investigate. Reroll the roast, save the case locally or download a meme card. The jokes can change. The highlighted phrases stay put.

## Brutality warning

Expect profanity and aggressive satire aimed at arguments and at ourselves. Anyone can be a subject. Nobody gets a made-up diagnosis. No threats, doxxing, private material, harassment or fabricated accusations. Check the context before sharing. Flag errors in an issue with a reproducible public example and any counterevidence.

## Limits

- This alpha counts literal English phrases in eight inspectable lists. A quoted slogan can match just as easily as an endorsement. A missed match proves nothing.
- A name, link or handle alone provides no evidence. GitHub profile bios, repository descriptions and Bluesky profile descriptions support optional public lookup. For other sources paste the text. No crawling, AI service or hidden key.
- The result is an unreviewed sample, with editorial satire. No scientific validation or personal ideology score. The original v0.1 self-audit has 20 unknowns. This app leaves the proposed v0.2 methodology alone. Canonical public assessments require at least three independent reviewers.
- Inputs stay in the current browser unless you share them. An optional lookup sends the requested identifier directly to its provider. Save case uses local storage on this origin. Exported meme cards and copied roasts omit custom subjects and the original excerpts. Never enter sensitive information.
- This is experimental software. Legal review is pending.

## Fork this thing

Open `index.html` locally or serve the repository root with `python -m http.server 8000`. Run `node --test` on Node 20+ to verify the scanner, source rules and audit fixture. No build or package installation is needed.

Edit the rules, jokes and fictional samples in [scanner.js](scanner.js). Keep the rule IDs unique. Add tests for both hits and innocent counterexamples. Show your fucking work. If you fork, update the repo and sharing links in index.html and app.js and identify your changes. GitHub Pages serves the root of main.

[MIT](LICENSE) covers the original software. Barlow Condensed, Space Grotesk and DM Mono are bundled as WOFF with their respective SIL Open Font Licenses in [fonts](fonts/). No external artwork or private archive is included.

Objective Thinking is the Process. Growth is the Goal.
