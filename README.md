# 🕵️ Code Detective — What Does This Python Print?

A small browser game that trains the most basic programmer skill: **reading code and predicting its output.** Each question shows a short Python snippet and four possible outputs. Pick the right one before the clock runs out.

Plain **HTML, CSS and JavaScript** — no build step, no dependencies.

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Questions-Python-3776AB.svg?style=for-the-badge&logo=python&logoColor=white" alt="Python questions">
  <img src="https://img.shields.io/badge/Languages-UZ%20%7C%20RU%20%7C%20EN-blue.svg?style=for-the-badge" alt="UZ, RU, EN">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [How to Play](#-how-to-play)
- [Levels](#-levels)
- [Scoring and Stars](#-scoring-and-stars)
- [Getting Started](#️-getting-started)
- [Links](#-links)
- [Languages](#-languages)
- [Adding a Question](#-adding-a-question)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)
- [License](#-license)
- [Connect with Me](#-connect-with-me)

## 🚀 Features

- 🐍 **36 Python questions** in **8 levels** and **3 stages** — basics, conditions, loops and functions.
- ⏱ **A timer per question** (20 / 25 / 30 s by stage) and **3 hearts** per run.
- 🔥 **Streak bonus** — three or more right answers in a row earn extra points.
- 🎨 **Syntax-highlighted code** and the right answer shown after a mistake.
- ✅ **Verified answers** — every answer was produced by actually running the snippet; `tools/verify_questions.py` re-runs all 36 to keep it that way.
- ⌨️ Mouse or keys `1`–`4`, sound effects, fullscreen mode.
- 🗣 **Uzbek, Russian and English** interface.
- 🔒 **Private** — progress is kept in `localStorage`, nothing is sent anywhere.

## 👀 Screenshots

| Level board | A question |
| :---: | :---: |
| ![Level board](./screenshots/levels.png) | ![Question](./screenshots/question.png) |

| A wrong answer — the right one is shown | Mobile |
| :---: | :---: |
| ![Wrong answer](./screenshots/wrong-answer.png) | <img src="./screenshots/mobile.png" alt="Mobile view" width="260"> |

## 🕹 How to Play

1. Open the game and press **Continue** (or pick an unlocked level).
2. Read the code **line by line** — like a detective.
3. Pick what it prints from the four answers: click it or press `1`–`4`.
4. A right answer turns green and adds points; a wrong one turns red, shows the right answer and costs a ❤️.
5. Answer every question of the level to finish it and unlock the next one. Lose all three hearts or run out of time and the run ends.

## 🏆 Levels

| Stage | Level | Topic | Questions |
| --- | :-: | --- | :-: |
| 1 · Python basics & arithmetic | 1 | Arithmetic & variables | 6 |
| | 2 | Strings & types | 6 |
| 2 · Conditions & logic | 3 | If / Else conditions | 5 |
| | 4 | Logical operations (`and` / `or` / `not`) | 5 |
| 3 · Loops & functions | 5 | For & While loops | 5 |
| | 6 | Lists & methods | 5 |
| | 7 | Functions & algorithms (incl. recursion) | 4 |
| | 8 | Endless quiz — all 36 questions | 36 |

## ⭐ Scoring and Stars

Each right answer gives **stage × 10** points, plus **one point per second left** on the timer, plus **+5** while your streak is 3 or more.

| Right answers when the level ends | Stars |
| --- | :-: |
| all of them | ⭐⭐⭐ |
| all but one | ⭐⭐ |
| fewer | ⭐ |

## 🛠️ Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Iqbolshoh/js-code-detective.git
cd js-code-detective
```

### 2️⃣ Run it

Open `index.html` in a browser — it works straight from disk.

Or serve the folder with any static web server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

It works on GitHub Pages or any static host as is. Fonts (Inter, JetBrains Mono) come from Google Fonts and fall back to system fonts offline.

## 🔗 Links

| Address | Opens |
| --- | --- |
| `index.html` | the level board |
| `?level=3` (or `#3`) | level 3 directly |
| `?lang=uz` / `ru` / `en` | the interface in that language (default `uz`, remembered) |

## 🗣 Languages

| Code | Language |
| --- | --- |
| `uz` | O'zbekcha (default) |
| `ru` | Русский |
| `en` | English |

To change a string, edit `i18n/<lang>.json` and rebuild the bundle:

```bash
python3 tools/build_i18n.py          # regenerate js/i18n.js
python3 tools/build_i18n.py --check  # fail if js/i18n.js is out of date
```

## ➕ Adding a Question

Add an entry to `CODE_QUESTIONS` in `js/code-detective.js`:

| Key | Meaning |
| --- | --- |
| `s` | stage, 1–3 |
| `code` | the Python snippet |
| `a` | the exact output |
| `w` | three wrong answers |

Then verify every answer by really running the code:

```bash
python3 tools/verify_questions.py
```

Never type an answer by hand — run the code and copy its output.

## 📂 Project Structure

```
js-code-detective/
├── index.html               # Page: top bar (exit, title, language, sound, fullscreen) + game stage
├── favicon.ico
├── css/
│   └── style.css            # Design tokens, buttons and the game's own styles
├── js/
│   ├── core.js              # Shared helpers: strings, DOM, storage, icons, sounds, top bar, result window, level board
│   ├── code-detective.js    # The game: questions, levels, timer, hearts, scoring, routing
│   └── i18n.js              # Generated bundle of i18n/*.json
├── i18n/
│   ├── uz.json              # Uzbek strings (default)
│   ├── ru.json              # Russian strings
│   └── en.json              # English strings
├── tools/
│   ├── build_i18n.py        # Rebuilds js/i18n.js (--check verifies it)
│   └── verify_questions.py  # Runs every question with python3 and checks the answers
├── screenshots/             # Pictures used in this README
├── LICENSE
└── README.md
```

## 🤝 Contributing

Contributions are welcome! A few ideas:

- more questions (slicing, dict comprehension, exceptions);
- a JavaScript question pack;
- an explanation shown after each answer.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-idea`.
3. Run `python3 tools/verify_questions.py` after adding questions.
4. Commit, push and open a pull request.

## 📜 License

[MIT](LICENSE) © 2026 Iqbolshoh. Part of the IT House games at [itfast.uz/games](https://itfast.uz/games). Icons: [Lucide](https://lucide.dev) (ISC), inlined as SVG.

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
