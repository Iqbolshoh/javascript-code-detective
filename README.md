# Code detective

**What does this Python print?** A small browser game that trains the most basic
programmer skill: reading code and predicting its output.

Each question shows a short Python snippet and four possible outputs. Pick one
with the mouse or the `1`–`4` keys before the clock runs out. You have three
hearts; three or more right answers in a row earn a bonus.

- **36 questions** in **8 levels** and **3 stages**:
  1. Python basics and arithmetic (variables, operators, strings)
  2. Conditions and logic (`if` / `elif` / `else`, `and` / `or` / `not`)
  3. Loops and functions (`for`, `while`, lists, dicts, recursion) — plus an endless level with all 36 questions
- A timer per question (20 / 25 / 30 s by stage), 3 hearts, streak bonus, stars and a best score
- Syntax-highlighted code, the right answer shown after a mistake
- Progress saved in the browser (`localStorage`), nothing is sent anywhere
- Uzbek, Russian and English interface

Every answer was produced by actually running the snippet, never typed by hand;
`tools/verify_questions.py` re-runs all 36 to keep it that way.

## Run it

No build step and no dependencies: plain HTML, CSS and JavaScript.

- Open `index.html` in a browser, or
- serve the folder and open http://localhost:8000/:

  ```sh
  python3 -m http.server 8000
  ```

It works on GitHub Pages or any static host as is.

Open a level directly with `?level=N` (or `#N`), for example `index.html?level=3`.
Choose the language with the UZ / RU / EN switch in the top bar or with `?lang=uz|ru|en`;
the choice is remembered.

## Structure

```
index.html               page: top bar (exit, title, language, sound, fullscreen) and the game stage
css/style.css            design tokens, buttons and the game's own styles
js/core.js               shared helpers: strings, DOM, storage, icons, sounds, top bar, result window, level board
js/code-detective.js     the game: questions, levels, timer, hearts, scoring, routing
js/i18n.js               generated bundle of i18n/*.json (loaded as a script, so file:// works)
i18n/uz.json ru.json en.json   interface strings
tools/build_i18n.py      rebuilds js/i18n.js after editing i18n/*.json (--check verifies it)
tools/verify_questions.py      runs every question with python3 and checks the answers
favicon.ico
```

Icons are inline [Lucide](https://lucide.dev) SVGs; the fonts (Inter, JetBrains Mono)
come from Google Fonts and fall back to system fonts offline.

## Languages

| Code | Language |
|------|----------|
| `uz` | O'zbekcha (default) |
| `ru` | Русский |
| `en` | English |

To change a string, edit `i18n/<lang>.json` and run `python3 tools/build_i18n.py`.

## Adding a question

Add an entry to `CODE_QUESTIONS` in `js/code-detective.js`
(`s` = stage 1–3, `code`, `a` = the exact output, `w` = three wrong answers),
then run `python3 tools/verify_questions.py`. Never type the answer by hand:
run the code and copy its output.

## Credits

Part of IT House ([itfast.uz](https://itfast.uz/games)) games.

## License

[MIT](LICENSE) © 2026 Iqbolshoh
