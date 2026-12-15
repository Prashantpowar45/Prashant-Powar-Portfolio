# InterviewAI Voice Coach
A browser-based, turn-taking interview practice agent for students who need inexpensive spoken technical practice. Voice is useful because users must formulate answers aloud, as in an actual interview. The final downloadable report contains the transcript and practice feedback.

## Run
Use Chrome or Edge. From this directory run `python -m http.server 8000` and open http://localhost:8000. Grant microphone permission. Select a track, start, listen to the question, speak, review the transcript, and submit. Repeat through three questions and three adaptive follow-ups, or finish early. Download the report. No API key needed. The project is placed in the portfolio's docs/interviewai folder for GitHub Pages hosting.

## Architecture and configuration
`index.html`: interface; `app.js`: speech recognition/synthesis, turn state, transcript and report; `engine.js`: question banks, keyword and structure feedback, follow-up rules. `test.js`: Node assertions (`node test.js`). No LLM prompts: dialogue rules and question configuration are in engine.js. Speech locale is en-IN. No application server or database. Browser vendors may process speech remotely. Do not enter private information.

## Trade-offs
Explicit turn-taking avoids simultaneous microphone and synthesis; not full duplex. No LLM makes the demo key-free and predictable but limits semantic understanding. Keyword feedback is not an assessment of technical correctness or English fluency. Typed fallback handles unsupported browsers and denied microphone. No authentication, persistent history or analytics. Future work: consent-aware streaming STT/TTS, semantic feedback with verified rubrics, multilingual support and opt-in session storage.

## Verification / failure log
Five engine checks passed locally; browser microphone, synthesis and live deployment have not yet been verified. Potential failure cases: denied mic, unsupported speech recognition, noisy audio, inaccurate transcript, speech service outage. The interface provides transcript editing, replay and typed fallback. Record observed failures and actual fixes after running a real browser session; do not present these potential failures as observed incidents.

## External user test (required before submission)
Ask a classmate to complete a session without instructions beyond the UI. Record their consent, browser, track, whether they could speak and download the report, any failure, and their exact feedback. This has not been performed yet. Record a real demo under five minutes or share the verified live URL.

## Tools
HTML/CSS/JavaScript, Web Speech API, Node.js assertions, ChatGPT for initial implementation. Review and understand the code and disclose any additional tools used.
