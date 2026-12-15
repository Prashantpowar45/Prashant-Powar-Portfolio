<div align="center">

# 🎙️ InterviewAI — Voice Interview Studio

**Practice aloud. Think clearly. Interview confidently.**

A browser-based voice agent that turns a mock interview into a practical, downloadable coaching report.

[![Live demo](https://img.shields.io/badge/Live%20Demo-Open%20InterviewAI-7967E8?style=for-the-badge)](https://prashantpowar45.github.io/Prashant-Powar-Portfolio/interviewai/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](engine.js)
[![Web Speech API](https://img.shields.io/badge/Web%20Speech-Voice%20Agent-14B8A6?style=for-the-badge)](app.js)

**Comsync · Forward Deployed Engineering Intern Assignment · Option 1: Voice Agent**

</div>

## 🎯 Problem & solution

Students preparing for technical interviews often have access to question lists but limited opportunities to practice speaking. InterviewAI offers a structured, low-cost practice session with spoken questions, editable speech transcripts, adaptive follow-ups and feedback.

Voice matters because rehearsing an answer aloud is different from reading or typing one.

## ✨ Features

| Feature | Implementation |
| --- | --- |
| Voice interaction | Browser speech recognition and synthesis |
| Interview tracks | AI/ML, Backend Engineering, HR/Behavioral |
| Adaptive dialogue | Three core questions and three rule-based follow-ups |
| Session dashboard | Responsive layout, progress indicator and listening animation |
| Transcript | Editable speech-to-text with typed fallback |
| Useful output | Downloadable report with questions, answers and coaching tips |
| Setup | No application server, API key or account |

## 🧩 Architecture

```mermaid
flowchart TD
 A[Choose interview track] --> B[Question engine]
 B --> C[Browser text-to-speech]
 C --> D[Candidate speaks]
 D --> E[Speech recognition]
 E --> F[Review or edit transcript]
 F --> G[Rule-based feedback]
 G --> H{Session complete?}
 H -- No --> B
 H -- Yes --> I[Download practice report]
```

## 🚀 Try it

**[Launch InterviewAI](https://prashantpowar45.github.io/Prashant-Powar-Portfolio/interviewai/)**

Use Chrome or Edge, grant microphone access, select a track, start the interview and listen to each question. Speak, review the transcript and submit your answer. Finish early or complete all six turns, then download the report.

### Run locally

```bash
git clone https://github.com/Prashantpowar45/Prashant-Powar-Portfolio.git
cd Prashant-Powar-Portfolio/docs/interviewai
python -m http.server 8000
```

Open http://localhost:8000. No package installation required. Run engine checks with Node.js:

```bash
node test.js
```

## 📁 Code & configuration

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Interface and accessible session controls |
| [style.css](style.css) | Responsive dashboard and visual states |
| [app.js](app.js) | Speech APIs, session state, progress, transcript and report |
| [engine.js](engine.js) | Question banks, feedback rules and adaptive follow-ups |
| [test.js](test.js) | Five engine assertions |

Speech locale: en-IN. No LLM prompts or external model credentials: dialogue configuration is in engine.js.

## ⚙️ Engineering decisions

- **Turn-taking instead of full duplex:** explicit microphone controls simplify speech coordination.
- **Rules instead of an LLM:** avoids API fees and makes feedback predictable, but does not verify technical correctness or measure English fluency.
- **Static hosting:** keeps deployment simple; no authentication, database or persistent history.
- **Graceful fallback:** transcript editing and typed answers accommodate microphone or recognition problems.

Browser speech services may process audio remotely. Avoid sensitive information.

## 🧪 Verification & failure log

| Check | Status |
| --- | --- |
| Initial engine assertions | Five checks previously reported passing |
| GitHub Pages | Initial 404 reported; resolved after Pages setup, according to developer |
| Redesigned UI | Source updated; browser regression testing pending |
| Microphone and speech synthesis | Live end-to-end testing pending |
| External user trial | Pending — genuine feedback required |

Possible failures include microphone denial, unsupported speech recognition, noise and speech service outages. These are anticipated cases, not claimed observed incidents. The UI provides retry, replay, transcript editing and typed fallback. Record actual observations and fixes here after testing.

## 👥 Real-user feedback

Pending. Ask another person to complete a voice interview and download the report. Record their browser, track, completion result, any issues and honest feedback with permission. Do not submit invented feedback.

## 🔭 Next steps

With another week: streaming speech and interruption handling, multilingual interviews, semantic feedback with verified rubrics, and consent-based session history.

## 🛠️ Tools used

HTML, CSS, JavaScript, Web Speech API, Node.js assertions, GitHub Pages and ChatGPT assistance. The candidate should understand, test and be able to modify the implementation before the live walkthrough.

---

<div align="center">InterviewAI · Built for practical interview rehearsal</div>
