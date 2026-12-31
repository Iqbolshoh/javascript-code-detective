/*
 * JS Code Detective (itfast.uz/games/code) — what does this Python print?
 * Four answers, a clock and three hearts; 36 questions in 8 levels, 3 stages.
 * The game code is the site's, unchanged; only the boot at the bottom is
 * new (a static page: language switch, ?level=N routing).
 */
(function () {
    'use strict';

    var GM = window.GM;
    var t = GM.t, el = GM.el, store = GM.store, icon = GM.icon, stars = GM.stars, Sound = GM.Sound;
    var escapeHtml = GM.escapeHtml, modal = GM.modal, howTo = GM.howTo, lessonBoard = GM.lessonBoard, setRoute = GM.setRoute;

    /* ────────────────────────── JS Code Detective ─────────────────────────── */

    // A short Python program; what does it print? Four answers, a clock, three hearts.
    // The answers were produced by running every snippet (tools/verify_questions.py re-runs them), never typed by hand.
    var CODE_QUESTIONS = [{"s": 1, "code": "print(2 + 3 * 4)", "a": "14", "w": ["20", "24", "9"]}, {"s": 1, "code": "x = 5\nx = x + 2\nprint(x)", "a": "7", "w": ["5", "2", "52"]}, {"s": 1, "code": "print(10 // 3)", "a": "3", "w": ["3.33", "4", "1"]}, {"s": 1, "code": "print(10 % 3)", "a": "1", "w": ["3", "0", "3.3"]}, {"s": 1, "code": "print(\"ab\" * 3)", "a": "ababab", "w": ["ab3", "ab ab ab", "6"]}, {"s": 1, "code": "a = 7\nb = a\na = 1\nprint(b)", "a": "7", "w": ["1", "8", "a"]}, {"s": 1, "code": "print(len(\"salom\"))", "a": "5", "w": ["4", "6", "salom"]}, {"s": 1, "code": "print(2 ** 3)", "a": "8", "w": ["6", "9", "23"]}, {"s": 1, "code": "s = \"IT\" + \"House\"\nprint(s)", "a": "ITHouse", "w": ["IT House", "IT+House", "ITHouse!"]}, {"s": 1, "code": "x = 3\nx += 4\nx *= 2\nprint(x)", "a": "14", "w": ["11", "10", "7"]}, {"s": 1, "code": "print(7 / 2)", "a": "3.5", "w": ["3", "3.0", "4"]}, {"s": 1, "code": "print(\"5\" + \"5\")", "a": "55", "w": ["10", "5 5", "25"]}, {"s": 2, "code": "x = 8\nif x > 5:\n    print(\"katta\")\nelse:\n    print(\"kiçik\")", "a": "katta", "w": ["kiçik", "8", "True"]}, {"s": 2, "code": "n = 15\nif n % 2 == 0:\n    print(\"juft\")\nelse:\n    print(\"toq\")", "a": "toq", "w": ["juft", "15", "1"]}, {"s": 2, "code": "print(3 > 2 and 2 > 5)", "a": "False", "w": ["True", "2", "None"]}, {"s": 2, "code": "print(not (4 == 4))", "a": "False", "w": ["True", "4", "None"]}, {"s": 2, "code": "a = 10\nif a > 20:\n    print(\"A\")\nelif a > 5:\n    print(\"B\")\nelse:\n    print(\"C\")", "a": "B", "w": ["A", "C", "AB"]}, {"s": 2, "code": "x = 0\nif x:\n    print(\"ha\")\nelse:\n    print(\"yöq\")", "a": "yöq", "w": ["ha", "0", "False"]}, {"s": 2, "code": "t = 25\nprint(\"issiq\" if t > 20 else \"salqin\")", "a": "issiq", "w": ["salqin", "25", "True"]}, {"s": 2, "code": "print(5 == 5.0)", "a": "True", "w": ["False", "5", "Error"]}, {"s": 2, "code": "x = 7\ny = 3\nif x > y and y > 1:\n    print(x - y)\nelse:\n    print(x + y)", "a": "4", "w": ["10", "3", "21"]}, {"s": 2, "code": "print(\"a\" < \"b\")", "a": "True", "w": ["False", "a", "1"]}, {"s": 3, "code": "s = 0\nfor i in range(4):\n    s += i\nprint(s)", "a": "6", "w": ["10", "4", "3"]}, {"s": 3, "code": "for i in range(1, 4):\n    print(i, end=\" \")", "a": "1 2 3", "w": ["0 1 2 3", "1 2 3 4", "123"]}, {"s": 3, "code": "a = [3, 1, 2]\na.sort()\nprint(a[0])", "a": "1", "w": ["3", "2", "[1, 2, 3]"]}, {"s": 3, "code": "a = [5, 6, 7]\nprint(a[-1])", "a": "7", "w": ["5", "-1", "6"]}, {"s": 3, "code": "print(\"python\"[1:4])", "a": "yth", "w": ["pyt", "ytho", "ython"]}, {"s": 3, "code": "n = 1\nwhile n < 20:\n    n *= 3\nprint(n)", "a": "27", "w": ["9", "20", "81"]}, {"s": 3, "code": "def f(x):\n    return x * 2 + 1\nprint(f(4))", "a": "9", "w": ["10", "8", "9.0"]}, {"s": 3, "code": "a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))", "a": "4", "w": ["3", "5", "1"]}, {"s": 3, "code": "c = 0\nfor ch in \"banana\":\n    if ch == \"a\":\n        c += 1\nprint(c)", "a": "3", "w": ["2", "6", "1"]}, {"s": 3, "code": "print(sum([i * i for i in range(4)]))", "a": "14", "w": ["16", "6", "30"]}, {"s": 3, "code": "w = \"salom dunyo\"\nprint(w.split()[1].upper())", "a": "DUNYO", "w": ["SALOM", "dunyo", "Dunyo"]}, {"s": 3, "code": "d = {\"a\": 1, \"b\": 2}\nd[\"a\"] += 5\nprint(d[\"a\"] + d[\"b\"])", "a": "8", "w": ["3", "7", "6"]}, {"s": 3, "code": "def g(n):\n    if n == 0:\n        return 1\n    return n * g(n - 1)\nprint(g(4))", "a": "24", "w": ["4", "10", "16"]}, {"s": 3, "code": "x = [i for i in range(10) if i % 3 == 0]\nprint(x)", "a": "[0, 3, 6, 9]", "w": ["[3, 6, 9]", "[0, 3, 6]", "[1, 4, 7]"]}];
    var CODE_KEYWORDS = /^(def|return|if|elif|else|for|in|while|and|not|or|True|False|None)$/;
    var CODE_BUILTINS = /^(print|range|len|sum|sorted|upper|split|append|sort)$/;

    function highlightPython(code) {
        return code.split('\n').map(function (line) {
            var html = '';
            var re = /("[^"]*"|\b[A-Za-z_]\w*\b|\b\d+(?:\.\d+)?\b|#.*$)/g;
            var last = 0, m;
            while ((m = re.exec(line))) {
                html += escapeHtml(line.slice(last, m.index));
                var tok = m[0], cls = '';
                if (tok.charAt(0) === '"') cls = 'str';
                else if (tok.charAt(0) === '#') cls = 'cmt';
                else if (/^\d/.test(tok)) cls = 'num';
                else if (CODE_KEYWORDS.test(tok)) cls = 'kw';
                else if (CODE_BUILTINS.test(tok)) cls = 'fn';
                html += cls ? '<span class="gm-py-' + cls + '">' + escapeHtml(tok) + '</span>' : escapeHtml(tok);
                last = m.index + tok.length;
            }
            return html + escapeHtml(line.slice(last));
        }).join('\n');
    }

    function shuffled(list) {
        var a = list.slice();
        for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = a[i]; a[i] = a[j]; a[j] = tmp; }
        return a;
    }

    var CODE_LEVELS = [
        { from: 0, to: 6, title: 'code_level_1' },
        { from: 6, to: 12, title: 'code_level_2' },
        { from: 12, to: 17, title: 'code_level_3' },
        { from: 17, to: 22, title: 'code_level_4' },
        { from: 22, to: 27, title: 'code_level_5' },
        { from: 27, to: 32, title: 'code_level_6' },
        { from: 32, to: 36, title: 'code_level_7' },
        { from: 0, to: 36, title: 'code_level_8', endless: true }
    ];

    function CodeGame(root) {
        this.root = root;
        this.timer = null;
        this.render();
    }

    CodeGame.prototype.progress = function () {
        return store.get('code_levels', { unlocked: 0, stars: {} });
    };

    CodeGame.prototype.stop = function () {
        clearInterval(this.timer);
        clearTimeout(this.nextTimer);
        this.timer = null;
        if (this.onKey) document.removeEventListener('keydown', this.onKey);
    };

    CodeGame.prototype.render = function () {
        this.stop();
        setRoute('code', null);
        var self = this;
        var prog = this.progress();
        var best = store.get('code_best', 0);
        var items = CODE_LEVELS.map(function (lv, i) {
            return {
                title: t(lv.title),
                short: t('level_n', { n: i + 1 }),
                open: i <= prog.unlocked,
                stars: prog.stars[i] || 0
            };
        });
        var nodes = lessonBoard({
            items: items, unitLabel: t('unit_levels'),
            stages: [
                { from: 0, to: 2, name: t('code_stage_1_name') },
                { from: 2, to: 4, name: t('code_stage_2_name') },
                { from: 4, to: CODE_LEVELS.length, name: t('code_stage_3_name') }
            ],
            extra: el('p', { class: 'gm-sub text-center my-2', html: icon('trophy', 'gm-ic gm-ic-sm') + ' ' + escapeHtml(t('bin_best')) + ': <strong>' + best + '</strong>' }),
            onOpen: function (i) { self.start(i); },
            onReset: function () { store.del('code_levels'); self.render(); }
        });
        this.root.replaceChildren.apply(this.root, [howTo('code')].concat(nodes));
    };

    CodeGame.prototype.start = function (index) {
        var self = this;
        this.stop();
        if (typeof index !== 'number' || index < 0 || index >= CODE_LEVELS.length) index = 0;
        this.levelIndex = index;
        setRoute('code', index + 1);
        store.set('last_level_code', index + 1);

        var lv = CODE_LEVELS[index];
        var questionsSlice = CODE_QUESTIONS.slice(lv.from, lv.to);
        this.queue = lv.endless ? shuffled(CODE_QUESTIONS) : shuffled(questionsSlice);
        this.i = 0; this.score = 0; this.right = 0; this.lives = 3; this.streak = 0; this.bestStreak = 0;

        var top = el('div', { class: 'gm-play-head' }, [
            el('button', { type: 'button', class: 'gm-icon-btn', 'aria-label': t('back'), html: icon('list'), onclick: function () { Sound.play('click'); self.render(); } }),
            el('div', { class: 'gm-play-title' }, [
                el('p', { class: 'gm-kicker', text: t('level_n', { n: index + 1 }) }),
                el('p', { class: 'gm-play-name', text: t(lv.title) })
            ]),
            el('button', { type: 'button', class: 'gm-icon-btn', 'aria-label': t('retry'), html: icon('rotate'), onclick: function () { Sound.play('click'); self.start(index); } })
        ]);

        this.hud = { score: el('strong', { text: '0' }), stage: el('strong', { text: String(index + 1) }), streak: el('strong', { text: '0' }), hearts: el('span', { class: 'gm-race-hearts' }) };
        var hud = el('div', { class: 'gm-stats' }, [
            el('div', { class: 'gm-stat' }, [this.hud.score, el('span', { text: t('bin_score') })]),
            el('div', { class: 'gm-stat' }, [this.hud.stage, el('span', { text: t('bin_level') })]),
            el('div', { class: 'gm-stat' }, [this.hud.streak, el('span', { text: t('code_streak') })]),
            el('div', { class: 'gm-stat gm-race-hearts-box' }, [this.hud.hearts])
        ]);
        this.bar = el('span', { class: 'gm-bar-fill' });
        this.counter = el('p', { class: 'gm-kicker' });
        this.codeEl = el('pre', { class: 'gm-code' });
        this.answers = el('div', { class: 'gm-answers' });
        this.feedback = el('p', { class: 'gm-code-feedback', 'aria-live': 'polite' });
        this.root.replaceChildren(top, hud, el('div', { class: 'gm-bar' }, [this.bar]),
            el('div', { class: 'gm-code-q' }, [this.counter, el('p', { class: 'gm-code-ask', text: t('code_question') }), this.codeEl]),
            this.answers, this.feedback, el('p', { class: 'gm-hint', text: t('code_hint') }));

        this.onKey = function (e) {
            if (e.ctrlKey || e.metaKey || e.altKey) return; // keep Ctrl/Cmd+1..4 tab switching
            var n = parseInt(e.key, 10);
            if (n >= 1 && n <= 4 && self.buttons && self.buttons[n - 1] && !self.locked) { e.preventDefault(); self.buttons[n - 1].click(); }
        };
        document.addEventListener('keydown', this.onKey);
        this.paintHearts();
        this.ask();
    };

    CodeGame.prototype.paintHearts = function () {
        var html = '';
        for (var i = 0; i < 3; i++) html += '<span class="gm-heart' + (i < this.lives ? ' is-on' : '') + '">' + icon('heart', 'gm-ic') + '</span>';
        this.hud.hearts.innerHTML = html;
    };

    CodeGame.prototype.ask = function () {
        var self = this;
        // Hearts first: losing the last heart on the last question is a loss, not a win.
        if (this.lives <= 0) { this.over(); return; }
        if (this.i >= this.queue.length) { this.win(); return; }
        var q = this.q = this.queue[this.i];
        this.locked = false;
        this.counter.textContent = t('code_counter', { n: this.i + 1, total: this.queue.length });
        this.codeEl.innerHTML = highlightPython(q.code);
        this.feedback.textContent = '';
        this.feedback.className = 'gm-code-feedback';
        this.buttons = shuffled([q.a].concat(q.w)).map(function (opt, k) {
            return el('button', { type: 'button', class: 'gm-answer', onclick: function () { self.pick(opt, this); } }, [
                el('span', { class: 'gm-answer-n', text: String(k + 1) }),
                el('code', { text: opt })
            ]);
        });
        this.answers.replaceChildren.apply(this.answers, this.buttons);

        this.limit = { 1: 20, 2: 25, 3: 30 }[q.s || 1] * 1000;
        this.deadline = Date.now() + this.limit;
        clearInterval(this.timer);
        this.timer = setInterval(function () {
            var left = Math.max(0, self.deadline - Date.now());
            self.bar.style.width = (left / self.limit * 100) + '%';
            if (left <= 0) self.pick(null, null);
        }, 100);
    };

    CodeGame.prototype.pick = function (opt, btn) {
        var self = this;
        if (this.locked) return;
        this.locked = true;
        clearInterval(this.timer);
        Sound.play('click');
        var q = this.q;
        var ok = opt === q.a;
        this.buttons.forEach(function (b) {
            var val = b.querySelector('code').textContent;
            if (val === q.a) b.classList.add('is-right');
            else if (b === btn) b.classList.add('is-wrong');
            b.disabled = true;
        });
        if (ok) {
            Sound.play('correct');
            var bonus = Math.ceil(Math.max(0, this.deadline - Date.now()) / 1000);
            this.streak++;
            this.bestStreak = Math.max(this.bestStreak, this.streak);
            this.right++;
            this.score += (q.s || 1) * 10 + bonus + (this.streak >= 3 ? 5 : 0);
            this.feedback.textContent = t(this.streak >= 3 ? 'code_right_streak' : 'code_right', { n: this.streak });
            this.feedback.classList.add('is-good');
        } else {
            Sound.play('error');
            this.streak = 0;
            this.lives--;
            this.paintHearts();
            this.feedback.textContent = (opt === null ? t('code_timeout') + ' ' : '') + t('code_answer_was', { a: q.a });
            this.feedback.classList.add('is-bad');
        }
        this.hud.score.textContent = String(this.score);
        this.hud.streak.textContent = String(this.streak);
        this.i++;
        this.nextTimer = setTimeout(function () { self.ask(); }, ok ? 900 : 2000);
    };

    CodeGame.prototype.win = function () {
        var self = this;
        this.stop();
        var best = store.get('code_best', 0);
        if (this.score > best) store.set('code_best', this.score);
        var s = this.right === this.queue.length ? 3 : (this.right >= this.queue.length - 1 ? 2 : 1);
        var prog = this.progress();
        prog.stars[this.levelIndex] = Math.max(prog.stars[this.levelIndex] || 0, s);
        prog.unlocked = Math.max(prog.unlocked, Math.min(this.levelIndex + 1, CODE_LEVELS.length - 1));
        store.set('code_levels', prog);

        var hasNext = this.levelIndex + 1 < CODE_LEVELS.length;
        modal({
            top: '<div class="gm-result-stars">' + stars(s, 'gm-ic gm-ic-xl') + '</div>',
            kicker: t('level_n', { n: this.levelIndex + 1 }),
            title: t('code_win_title'),
            text: escapeHtml(t('code_win_desc', { total: this.queue.length, n: this.right })),
            tone: 'win',
            stats: [
                [this.score, t('bin_score')],
                [this.right + ' / ' + this.queue.length, t('code_correct')],
                [this.bestStreak, t('code_streak')]
            ],
            actions: [
                hasNext ? { label: t('next_level'), icon: 'arrowRight', after: true, primary: true, run: function () { self.start(self.levelIndex + 1); } } : null,
                { label: t('retry'), icon: 'rotate', primary: !hasNext, run: function () { self.start(self.levelIndex); } },
                { label: t('back'), icon: 'list', run: function () { self.render(); } }
            ]
        });
    };

    CodeGame.prototype.over = function () {
        var self = this;
        this.stop();
        var best = store.get('code_best', 0);
        if (this.score > best) store.set('code_best', this.score);

        modal({
            top: '<div class="gm-result-stars gm-gold">' + icon('timer', 'gm-ic gm-ic-xl') + '</div>',
            kicker: t('level_n', { n: this.levelIndex + 1 }),
            title: t('code_over'),
            text: escapeHtml(t('code_win_desc', { total: this.queue.length, n: this.right })),
            tone: 'low',
            stats: [
                [this.score, t('bin_score')],
                [this.right + ' / ' + this.queue.length, t('code_correct')],
                [this.bestStreak, t('code_streak')]
            ],
            actions: [
                { label: t('retry'), icon: 'rotate', primary: true, run: function () { self.start(self.levelIndex); } },
                { label: t('back'), icon: 'list', run: function () { self.render(); } }
            ]
        });
    };

    /* ──────────────────────────────── Boot ──────────────────────────────── */

    function boot() {
        GM.initHeaderControls();
        GM.paintStatic();

        var stage = document.getElementById('gm-stage');
        if (!stage) return;

        // Normalise the address once: ?lang= is remembered, #N becomes ?level=N.
        var initialLevel = GM.requestedLevel();
        setRoute('code', initialLevel, true);

        var box = el('div', { class: 'gm-game gm-game-code' });
        stage.replaceChildren(box);
        var game = new CodeGame(box);
        window._itfActiveGame = game;
        if (initialLevel) game.start(initialLevel - 1);

        // A new language redraws the current screen (a level starts over).
        document.addEventListener('gm:lang', function () {
            var open = document.querySelector('.gm-modal');
            if (open) open.remove();
            if (GM.requestedLevel()) game.start(game.levelIndex || 0);
            else game.render();
        });

        window.addEventListener('popstate', function () {
            var lvl = GM.requestedLevel();
            var open = document.querySelector('.gm-modal');
            if (open) open.remove();
            if (lvl) game.start(lvl - 1);
            else game.render();
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
