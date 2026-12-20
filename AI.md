# Bring your own AI

WOKE.EXE packages public evidence for a model you choose. The app can check a quote against the text you gave it. It cannot tell whether that text was authentic, whether the reasoning is fair, or whether a pasted answer really came from the model you selected.

## On your phone

1. Open [case #000](https://adventurenlearn.github.io/woke-exe/#000) and tap **AI report**. For another case, paste an excerpt on the home screen and tap **AI REPORT**.
2. Under **Any chat**, tap **Copy prompt**. Paste it in a new chat in your usual app and send. Keep the WOKE.EXE tab open. **Other AI** works with any text chat. You can also download the text prompt and use a CLI or file-based tool.
3. Copy the full answer back into the reply box or load a .txt, .md or .json file. Tap **Check report**. If the model mangles the format, use **Copy repair prompt** and replace the answer. You can keep ordinary prose as an unchecked note.
4. Try **Second opinion** with another model. The last two readings stay separate. Save a case on this browser or export a private JSON copy. Review the joke before sharing a meme card.

A name or URL can start a research prompt. If your chat has web search, inspect the original pages it finds and paste a checked excerpt. This step is manual. The scanner never treats a name as proof.

## Direct connection on the public site

Choose **OpenRouter** and **Connect OpenRouter**. Authorize in the new tab, check the proposed dollar limit and expiration there, and return to the original tab. Then select a model ID and press **Send case**. You can review the exact messages first. The default is [openrouter/free](https://openrouter.ai/openrouter/free). Model access, rate limits, cost and data policies depend on the route. Your existing consumer chat subscription is separate.

The [authorization flow](https://openrouter.ai/docs/guides/overview/auth/oauth) uses a fresh state and PKCE challenge. Keep both tabs in the same browser. A blocked pop-up, isolated webview or disabled cross-tab communication can prevent connection. Open the site in your normal browser or use Any chat. WOKE.EXE keeps the issued key in memory. Disconnect or reload to drop the local copy. [Revoke the key on OpenRouter](https://openrouter.ai/settings/keys) to end its authority. No case is sent on sign-in. A timeout or cancellation does not guarantee that a provider stopped work.

## Local connector

For your own keys or local model, download the [repository](https://github.com/AdventureNLearn/woke-exe) and use Node 20 or newer. There are no npm dependencies. Start your model server first if it runs locally. From the repository directory, in PowerShell, replace the example model name with one installed on your computer.

```powershell
$env:WOKE_PROVIDER = "ollama"
$env:WOKE_MODEL = "your-model-id"
node bridge.mjs
```

In a Unix shell the equivalent is `WOKE_PROVIDER=ollama WOKE_MODEL=your-model-id node bridge.mjs`.

Open the address printed by the connector, usually [127.0.0.1:8787](http://127.0.0.1:8787/), on that computer. Choose **AI report**, **My server**, check the destination and press **Send case**. This local copy serves the same UI. GitHub Pages does not reach into your machine. Set WOKE_PORT to change the port. Stop the connector with Ctrl+C.

| WOKE_PROVIDER | Key variable | Destination |
| --- | --- | --- |
| ollama | Optional WOKE_API_KEY | 127.0.0.1 port 11434 |
| lmstudio | Optional WOKE_API_KEY | 127.0.0.1 port 1234 |
| openai | OPENAI_API_KEY | api.openai.com |
| gemini | GEMINI_API_KEY | generativelanguage.googleapis.com |
| grok | XAI_API_KEY | api.grok.com |
| claude | ANTHROPIC_API_KEY | api.anthropic.com |
| openrouter | OPENROUTER_API_KEY | openrouter.ai |
| custom | WOKE_API_KEY, optional for loopback | WOKE_BASE_URL |

Provide an exact WOKE_MODEL ID that supports Chat Completions. These are compatibility presets. Model availability and accepted message options vary. For another provider set WOKE_BASE_URL to a trusted OpenAI-compatible API root including the version, such as `http://127.0.0.1:8080/v1`. The connector appends `/chat/completions`. Use a dedicated key for that endpoint. Use your own secret manager or process environment. Never commit secrets, paste keys into a case or include them in URLs. Do not expose this single-user server on a network.

## Adding a provider

The common contract is [harness.js](harness.js). A static handoff costs this project no inference fees, works across text clients and requires a manual transfer. Direct calls cut out the transfer but require authorization, access to a compatible model and a working network. The optional local server keeps provider configuration outside the web page.

An adapter takes `{subject, a, b}`, with an empty string for a missing subject or second exhibit. Call `messages(record)` for role-separated content or `prompt(record)` for plain text. Forward those messages to your chosen provider. Return the model's text. Only the server or account owner selects the endpoint. Never accept a destination or a credential from an exhibit. A single exhibit answer for the text “The frog wants receipts.” can look like this.

```json
{"A":{"verdict":"NO SIGNAL","reading":"The text only requests evidence.","quote":"wants receipts","counter":"The phrase could be an inside joke.","unknown":"The broader exchange is missing.","headline":"Itemize this.","roast":"The IRS just hired a frog."}}
```

For a comparison include A and B in the same object, one answer per exhibit. The allowed verdicts are WOKE, ANTI-WOKE, MIXED, NO SIGNAL and UNCLEAR. Each is a model's provisional interpretation of the sample. The `woke-review/1` envelope is independent of the experimental scoring protocol. It confers no canonical review status. Preserve exact quotes and check both exhibits independently. Failed checks never become accepted reports. Inputs are capped at 20,000 characters per exhibit and replies at 32,000. Keep context limits in mind.

## Verification and recovery

Run `node --test` and test the mobile path above. Verify a real quote, a fabricated quote, cancellation and an offline provider. Mocked transport tests cover all presets and one local HTTP round trip. They do not validate third-party accounts. No automatic retries. A report may echo the input. Saved cases are stored on this browser's origin. Exported cases include the original text. The operator of a fork controls its code. Review the host before using any provider.

If a release exposes credentials or silently accepts fabricated quotes, stop using the connection, revoke the affected key, and revert the release commit through normal review. Verify local scanning and the previous Pages build before reconnecting.
