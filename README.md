# WOKE.EXE

**[Run the scanner](https://adventurenlearn.github.io/woke-exe/)** · [Try case #000](https://adventurenlearn.github.io/woke-exe/#000) · [Read the matcher](scanner.js)

An AOSGPT production by AdventureNLearn · Department of Finding Out

> WE BUILT A BULLSHIT DETECTOR. IT ASKED FOR OUR SOURCE CODE. FUCK.

## Bring your own AI

The green **AI REPORT** button packages your evidence for a custom report. **Local scan** keeps the original phrase matcher available.

- **Any chat** works through copy and paste or files. Use an existing chat, bring the answer back and check its quotes. No API key required.
- **OpenRouter** authorizes a direct call with your account. The default requests a free route. Availability, privacy and charges depend on the provider.
- **My server** connects a local copy to Ollama, LM Studio or a Chat Completions API using a small optional Node connector.
- **Second opinion** keeps the two most recent readings side by side. Unstructured text can remain a clearly labeled note.

[Phone walkthrough, provider setup, privacy and adapter contract](AI.md)

## What can I scan?

Paste public text, attach a plain text file, or name a subject and supply an excerpt. Compare two speeches, policies, profiles, pitches, games or anything else under the same checks. Try the corporate apology or the anti-woke coffee ad. We made those up. [Our own embarrassing audit](tests/000-self-audit.json) is real.

Every local match comes with the surrounding text and a question you can investigate. Reroll the roast, save the case locally or download a meme card. An AI review checks the exact excerpt against your input and separates the roast from the argument and counterargument. A matching quote can still be misinterpreted.

## Brutality warning

Expect profanity and aggressive satire aimed at arguments and at ourselves. Anyone can be a subject. Nobody gets a made-up diagnosis. No threats, doxxing, private material, harassment or fabricated accusations. Check the context before sharing. Flag errors in an issue with a reproducible public example and any counterevidence.

## Limits

- Local scan counts literal English phrases in eight inspectable lists. A quoted slogan can match just as easily as an endorsement. A missed match proves nothing.
- A name, link or handle alone provides no evidence. GitHub profile bios, repository descriptions and Bluesky profile descriptions support optional public lookup. For other sources paste the text. You can ask a browsing chat to help find sources and check them yourself.
- The result is an unreviewed sample, with editorial satire. No scientific validation or personal ideology score. The original v0.1 self-audit has 20 unknowns. This app leaves the proposed v0.2 methodology alone. Canonical public assessments require at least three independent reviewers.
- Local scans are processed in the current browser. Sending a case shares the subject and excerpts with the selected service. An optional lookup sends the requested identifier directly to its provider. Save case uses local storage on this origin. AI roasts can echo your text. Full case exports include the original material. Never enter sensitive information.
- This is experimental software. Legal review is pending.

## Fork this thing

Open `index.html` locally or serve the repository root with `python -m http.server 8000`. Run `node --test` on Node 20+ to verify the scanner, source rules and audit fixture. No build or package installation is needed.

Edit the rules, jokes and fictional samples in [scanner.js](scanner.js). Keep the rule IDs unique. Add tests for both hits and innocent counterexamples. Show your fucking work. If you fork, update the repo and sharing links in index.html and app.js, update the setup link in assistant.js and identify your changes. GitHub Pages serves the root of main.

[MITNC-1.0](LICENSE) covers the original software to the extent AdventureNLearn holds relicensing rights. Previously granted licenses and third-party rights remain unaffected. Barlow Condensed, Space Grotesk and DM Mono are bundled as WOFF with their respective SIL Open Font Licenses in [fonts](fonts/). No external artwork or private archive is included.

Objective Thinking is the Process. Growth is the Goal.
