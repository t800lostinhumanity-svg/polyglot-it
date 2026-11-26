# 🗣️ Polyglot IT

[![tests](https://github.com/t800lostinhumanity-svg/polyglot-it/actions/workflows/tests.yml/badge.svg)](https://github.com/t800lostinhumanity-svg/polyglot-it/actions/workflows/tests.yml)

**IT and cybersecurity vocabulary in French, English, Spanish, Italian and German — with pronunciation, flashcards, a quiz and ready-to-use support and interview phrases.**

**▶️ [Open Polyglot IT](https://t800lostinhumanity-svg.github.io/polyglot-it/)** — works on a phone, nothing to install.

![Security vocabulary in 5 languages](screenshot.png)

## Features

- **Glossary**: 65 terms in 5 themes (network, systems, security, support, cloud & AI), searchable in all five languages at once.
- **Pronunciation** of every word and phrase with your device's speech synthesis.
- **Flashcards** in any language pair, with simple spaced repetition: the cards you miss come back more often; progress is kept in your browser.
- **Quiz**: four choices, instant correction, score.
- **Useful phrases**: help-desk lines ("Have you tried restarting your computer?", "For security reasons, I need to verify your identity"), security instructions and **job-interview sentences**.

## Why

I speak French and English fluently, Spanish and Italian well, and some German. IT jobs — especially remote ones and support desks — often need the technical vocabulary in several languages, which general apps don't teach. This is the tool I wanted for my own job search.

## Tech

Plain HTML / CSS / JavaScript, Web Speech API, localStorage. All content in [`data.js`](data.js); tests with `node --test` check that every entry exists in the 5 languages, that categories are valid, that there are no duplicates, and that questions stay questions in every language.

**Contributions welcome**: corrections from native speakers, new terms (one line per term in `data.js`).

---

**Author:** Antoine Ricci — Systems & Network Technician in training · AI × cybersecurity · FR · EN · ES · IT · DE · [GitHub](https://github.com/t800lostinhumanity-svg) · [LinkedIn](https://www.linkedin.com/in/antoine-ricci-389471452/) · MIT licence

🇫🇷 *Le vocabulaire de l'informatique et de la cybersécurité en 5 langues, avec la prononciation, des cartes de révision, un quiz et des phrases utiles pour le support et les entretiens.*
