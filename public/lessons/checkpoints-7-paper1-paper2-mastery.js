/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Beat the Clock',
      words: [
        ['External exam weight', '70% of SL grade (P1 35%, P2 35%) and 60% of HL'],
        ['C-A-M-T', '15-minute Paper 1 plan: Cold read, Annotate, Map 3 moves, Thesis'],
        ['65 · 65 · 5 [HL]', 'HL Paper 1 hard stop at 65 minutes plus 5-minute buffer'],
        ['Non-Overlap Rule', 'zero shared literary works across IO, HL Essay and Paper 2']
      ],
      qs: [
        { q: 'What share of your final IB DP English A: Literature grade comes from external exams (Paper 1 + Paper 2)?', o: ['50% at SL and 50% at HL', '70% at SL (35% + 35%) and 60% at HL (35% + 25%)', '60% at SL and 70% at HL', '80% at SL and 40% at HL'], a: 1, e: 'External exams account for 70% of the SL grade (Paper 1: 35%, Paper 2: 35%) and 60% of the HL grade (Paper 1: 35%, Paper 2: 25%, alongside the 20% HL Essay).' },
        { q: 'Why does starting to write Paper 1 at minute 2 usually cap an essay in Band 3?', o: ['Examiners deduct marks for finishing early', 'Skipping the 15-minute conceptual plan pushes writing into chronological paraphrase and weak Criterion C cohesion', 'Paper 1 forbids annotating the unseen extract', 'Candidates must spend at least 30 minutes copying the full passage first'], a: 1, e: 'Unplanned Paper 1 scripts drift into stanza-by-stanza summary ("First... then..."), capping Criterion C and preventing whole-passage synthesis.' }
      ]
    },
    plan: {
      title: '7.1 Paper 1: SL blueprint & 15-min plan',
      words: [
        ['SL Paper 1', '1h 15m (75 min), 1 of 2 unseen passages, 20 marks, 35% SL'],
        ['Craft anchor', 'the formal or technical how inside a Paper 1 guiding question'],
        ['Conceptual inquiry', 'the thematic, tonal or psychological so what of a guiding question'],
        ['Conceptual movements', '3 non-chronological analytical sections linking opening and closing craft'],
        ['Micro-quotation', 'crisp 2 to 5 word phrase embedded grammatically into analytical syntax']
      ],
      qs: [
        { q: 'In a 75-minute SL Paper 1 using 15 minutes for C-A-M-T planning and 5 minutes for proofreading, how many minutes go strictly to writing?', o: ['45 minutes', '50 minutes', '55 minutes', '60 minutes'], a: 2, e: 'Total SL Paper 1 duration is 75 minutes: 75 − 15 (planning) − 5 (proofreading) = 55 minutes strictly for writing.' },
        { q: 'In The Harbour Clerk’s Ledger, why does Candidate B’s 3-movement conceptual outline beat Candidate A’s Line 1–4 chronological outline on Criterion C?', o: ['Chronological paragraphs are banned by IB formatting rules', 'Grouping by conceptual tension lets Candidate B cross-link Line 4 cedar bark directly back to Line 1 clerical columns', 'Candidate B ignores the guiding question completely', 'Candidate B avoids quoting any words from Lines 1 to 3'], a: 1, e: 'Organising around 3 conceptual movements lets you cross-reference opening and closing echoes — unlocking Band 5 on Criteria A and C.' }
      ]
    },
    hlswitch: {
      title: '7.2 HL Paper 1: 65+65+5 & form switch',
      words: [
        ['HL Paper 1 [HL]', '2h 15m (135 min), BOTH unseen passages (2 forms), 40 marks, 35%'],
        ['Minute-65 hard stop', 'stopping Essay 1 at 65m to protect Essay 2 planning and balance'],
        ['Proxemics', 'physical distance and spatial positioning between actors on a live stage'],
        ['Subtext', 'unspoken emotional tension hidden beneath surface dramatic dialogue'],
        ['Form-toolkit switch', 'shedding Essay 1 vocabulary at minute 65 for Passage 2 conventions']
      ],
      qs: [
        { q: 'An HL Paper 1 exam starts at 09:00 using the strict 65 + 65 + 5 protocol. How many minutes after 09:00 should you finish Essay 2’s planning phase and begin writing Essay 2?', o: ['65 minutes (10:05)', '75 minutes (10:15)', '80 minutes (10:20)', '90 minutes (10:30)'], a: 2, e: 'Essay 1 hits hard stop at minute 65 (10:05), then Essay 2 receives its full 15-minute conceptual plan: 65 + 15 = 80 minutes (10:20).' },
        { q: 'Why does Candidate Y (16/20 + 17/20 = 33/40) beat Candidate X (85m → 18/20 + 50m unplanned → 11/20 = 29/40) on HL Paper 1?', o: ['Passage 2 is weighted twice as heavily as Passage 1', 'Diminishing returns: spending 20 extra minutes for +2 marks on Essay 1 wrecks Essay 2 planning and forfeits 5–7 marks', 'HL candidates receive a 4-mark bonus for stopping early', 'Drama essays automatically score higher than poetry essays'], a: 1, e: 'Both HL passages carry an identical 20 marks; overrunning Essay 1 destroys Essay 2’s 15-minute conceptual plan and collapses Criteria A, B and C.' }
      ]
    },
    rules: {
      title: '7.3 Paper 2: rules, non-overlap & C-A-F-E',
      words: [
        ['Paper 2 (May 2026)', '1h 45m closed book, 1 of 4 prompts, 2 works, 25 marks'],
        ['Criteria B1 & B2', '5 marks analysis plus 5 marks comparative craft — 40% of Paper 2'],
        ['C-A-F-E', 'Command term, Assumptions, Form divergence T-matrix, and closed-book Evidence'],
        ['Closed-Book Toolkit', '12 to 15 micro-quotes (2 to 6 words), structural pivots, craft signatures'],
        ['Paper 2 pacing', '15m unpack and T-matrix, 80m integrated writing, 10m final audit']
      ],
      qs: [
        { q: 'An HL Literature student studies 13 works, locking 2 for the Individual Oral and 1 different work for the HL Essay. What is the maximum number of remaining works eligible for Paper 2?', o: ['7 works', '9 works', '10 works', '11 works'], a: 2, e: 'Under the strict IB non-overlap rule, neither the 2 IO works nor the 1 HL Essay work may be reused in Paper 2: 13 − 2 − 1 = 10 eligible works.' },
        { q: 'Under the May 2026 Paper 2 rubric (25 marks total), why are Criteria B1 (5) and B2 (5) decisive?', o: ['They reward copying memorised soliloquies word-for-word', 'Together they form 40% (10/25) of Paper 2, rewarding evaluative analysis and direct craft comparison across both works', 'They replace Criterion A so plot accuracy is no longer needed', 'They apply only to SL candidates'], a: 1, e: 'From May 2026, Paper 2 allocates 5 marks each to A, B1, B2, C and D — making craft analysis (B1) and comparative craft analysis (B2) 40% of the paper.' }
      ]
    },
    weave: {
      title: '7.4 Paper 2: integrated A↔B weave',
      words: [
        ['Integrated comparison', 'putting both studied works in dialogue inside every movement (50/50)'],
        ['Block-by-block trap', 'writing all of Work 1 then Work 2, capping Criteria A, B2, C'],
        ['Precision connectives', 'whereas, conversely, by contrast, analogously and yet while linking works'],
        ['Elegiac', 'mournful, wistful and reflective tone lingering in unresolved loss'],
        ['Form divergence', 'showing how contrasting mediums (e.g. drama vs prose) reshape reader impact']
      ],
      qs: [
        { q: 'Why does integrated point-by-point structure consistently outscore a block-by-block essay (Pages 1–3 Work 1, then Pages 4–6 Work 2) on Paper 2?', o: ['Block essays are illegal under IB non-overlap rules', 'Integrated sections weave both works in ~50/50 balance on every page, directly sustaining Criteria A, B1, B2 and C', 'Examiners stop reading after page 3 of a block essay', 'Integrated essays only require analysing one work in detail'], a: 1, e: 'Point-by-point integration puts both works in continuous dialogue across every movement, directly fulfilling Criteria B1, B2 and C.' },
        { q: 'In the worked comparison of public performance vs private selfhood (Ibsen’s A Doll’s House vs Ishiguro’s The Remains of the Day, example texts), what makes Movement 3 Band 5?', o: ['Claiming both works end identically with happy liberation', 'Contrasting how Ibsen’s offstage slamming door provokes bourgeois critique whereas Ishiguro’s dusk bench leaves elegiac unease', 'Retelling every chapter of Ishiguro’s novel chronologically', 'Arguing that drama is always superior to prose fiction on Paper 2'], a: 1, e: 'Band 5 Paper 2 essays evaluate nuanced divergence within similarity — showing how differing forms and endings shape distinct audience effects.' }
      ]
    },
    rubric: {
      title: '7.5 Criteria A–D: Band 3 to Band 5',
      words: [
        ['Criterion A (Band 5)', 'insightful interpretation of larger implications, tonal tensions and ambiguity'],
        ['C-M-E Engine', 'Authorial Choice to Mechanism to psychological or conceptual Effect'],
        ['Technique-spotting', 'naming isolated devices with empty filler like makes the reader read on'],
        ['Evaluation (Crit B)', 'judging how effectively craft achieves aesthetic, ethical or psychological impact'],
        ['Surgical verbs (Crit D)', 'exposes, dramatises, externalises, juxtaposes, destabilises and ironises replacing shows']
      ],
      qs: [
        { q: 'An IB examiner writes: "You identify metaphors, enjambment, and caesura accurately, but you rarely explain how effectively these choices construct the speaker’s ironic tone." Which single Criterion letter does this target?', o: ['Criterion A', 'Criterion B', 'Criterion C', 'Criterion D'], a: 1, e: 'Criterion B assesses Analysis and evaluation — how effectively you analyse and evaluate how interlocking authorial choices construct meaning.' },
        { q: 'On "The porcelain clock ticked louder than the guests", what moves a response from Band 3 to Band 5?', o: ['Counting five rhetorical terms and adding "creates a tense atmosphere"', 'Linking magnified mechanical "ticked" with fragile "porcelain" to show polite social ritual is brittle and close to shattering', 'Explaining what time the dinner party started', 'Using "shows" and "makes the reader feel" in every sentence'], a: 1, e: 'Band 5 moves past empty technique-spotting by synthesising two interlocking details (auditory magnification + fragile diction) into a psychological and social implication.' }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
