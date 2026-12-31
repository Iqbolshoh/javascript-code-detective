#!/usr/bin/env python3
"""Run every JS Code Detective question and check its answer.

The answers in js/code-detective.js were produced by running each snippet,
never typed by hand. This script keeps it that way: it runs each snippet with
the local python3 and checks that

  * the program's output is exactly the answer `a` (trailing newline and the
    trailing space left by print(..., end=" ") aside),
  * there are three distractors, all different from each other and from `a`
    as the player sees them (leading/trailing spaces do not count).

    python3 tools/verify_questions.py
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def load_questions() -> list:
    src = (ROOT / "js" / "code-detective.js").read_text(encoding="utf-8")
    m = re.search(r"var CODE_QUESTIONS = (\[.*?\]);\n", src)
    if not m:
        sys.exit("CODE_QUESTIONS not found in js/code-detective.js")
    return json.loads(m.group(1))


def main() -> None:
    questions = load_questions()
    failures = 0
    for i, q in enumerate(questions, 1):
        run = subprocess.run([sys.executable, "-I", "-c", q["code"]], capture_output=True, text=True, timeout=10)
        out = run.stdout.rstrip("\n").rstrip(" ")
        problems = []
        if run.returncode != 0:
            problems.append(f"exit code {run.returncode}: {run.stderr.strip()}")
        if out != q["a"]:
            problems.append(f"prints {out!r}, answer says {q['a']!r}")
        shown = [x.strip() for x in [q["a"]] + q["w"]]  # a button hides leading/trailing spaces
        if len(q["w"]) != 3 or len(set(shown)) != 4:
            problems.append(f"distractors {q['w']!r} are not three distinct wrong answers")
        if q.get("s") not in (1, 2, 3):
            problems.append(f"stage {q.get('s')!r} is not 1, 2 or 3")
        status = "ok  " if not problems else "FAIL"
        print(f"{status} #{i:2d} (stage {q.get('s')}) -> {q['a']}")
        for p in problems:
            print(f"       {p}")
        failures += bool(problems)
    print(f"\n{len(questions) - failures}/{len(questions)} questions verified")
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()
