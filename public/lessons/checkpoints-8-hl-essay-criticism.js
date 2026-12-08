/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Line of Inquiry (HL Only)',
      words: [
        ['HL Essay [HL]', 'externally assessed 1,200 to 1,500 word essay worth 20% of HL'],
        ['1,500-word hard wall', 'examiners stop reading beyond word 1,500, leaving conclusions unread'],
        ['Non-Overlap Rule', 'zero shared literary works across IO, HL Essay and Paper 2'],
        ['C-F-T-E', 'Concept, Form, Tension and Entire Work inquiry filter']
      ],
      qs: [
        { q: 'What are the official weighting, mark total, and word-count limit for the IB DP English A: Literature HL Essay?', o: ['10% of HL, 15 marks, 1,000–1,200 words', '20% of HL, 20 marks (A5/B5/C5/D5), 1,200–1,500 words', '25% of HL, 25 marks, 1,500–2,000 words', '35% of HL, 40 marks, 1,200–1,500 words'], a: 1, e: 'The HL Essay is HL-only external coursework worth 20% of the HL grade, marked out of 20 (A5, B5, C5, D5) within 1,200–1,500 words.' },
        { q: 'Why does Dr Rao slam "STOP AT 1,500!" on Claire’s 1,690-word draft titled "Power in My IO Novel"?', o: ['Examiners only permit essays under 1,000 words', 'It violates non-overlap, uses a static noun title, dumps jargon, and leaves 190 words unread past the 1,500-word wall', 'The HL Essay requires comparing two works instead of analysing one', 'Examiners require at least six named theorists in paragraph one'], a: 1, e: 'Reusing an IO work breaches non-overlap, static theme titles invite plot summary, and examiners stop reading strictly at 1,500 words.' }
      ]
    },
    specs: {
      title: '8.1 HL specs, non-overlap & scope',
      words: [
        ['Non-Overlap Partition', 'minimum 10 HL works split across 2 IO, 1 HLE, 7+ Paper 2'],
        ['Work in translation', 'fully permitted for the HL Essay if translator is credited'],
        ['Cohesive cluster', '2 to 4 poems or 2 to 3 stories treated as one work'],
        ['Learner Portfolio', 'ongoing personal course archive tracking works, tensions and integrity'],
        ['External coursework', 'independently written HL Essay marked externally out of 20']
      ],
      qs: [
        { q: 'An HL student has studied 13 works, locking 2 for their Individual Oral and 1 distinct work for their HL Essay. How many studied works remain legally eligible for Paper 2?', o: ['7 works', '9 works', '10 works', '11 works'], a: 2, e: 'Under the strict IB non-overlap rule, subtract both IO works and the HL Essay work: 13 − 2 − 1 = 10 eligible works remain for Paper 2.' },
        { q: 'In the worked example on Wisława Szymborska’s translated View with a Grain of Sand (example text), why should the student narrow from 11 poems to 3 linked poems?', o: ['IB rules forbid mentioning more than 3 poems in any assessment', '1,100 body words across 11 poems leaves only 100 words per poem, whereas 3 poems allow ~365 words each for deep micro craft', 'Translated poetry is not permitted for the HL Essay', 'Narrowing to 3 poems removes the need for an introduction or conclusion'], a: 1, e: 'Dividing ~1,100 body words across 11 poems yields just 100 words per poem (guaranteed superficiality); 3 cohesive poems allow ~365 words per movement.' }
      ]
    },
    inquiry: {
      title: '8.2 Sharpening a line of inquiry',
      words: [
        ['Line of Inquiry', 'narrow, arguable literary question fusing Concept, Form, Tension and Entire Work'],
        ['7 Central Concepts', 'Identity, Culture, Creativity, Communication, Perspective, Transformation and Representation'],
        ['Free indirect discourse', 'third-person narration blending seamlessly with a character’s inner thoughts'],
        ['Delete the Author Test', 'rewrite any question answerable in History or Sociology without quoting craft'],
        ['Proxemics', 'meaningful physical spacing and movement between actors on stage']
      ],
      qs: [
        { q: 'Why does Draft B ("How does shifting free indirect discourse represent domestic isolation as both a protective sanctuary and a mechanism of self-delusion across the novel?") outscore Draft A ("The Theme of Isolation in the Novel")?', o: ['Draft B avoids mentioning literary form or technique', 'Draft B fuses a Course Concept (Representation), authorial craft, and an arguable tension instead of naming a static noun', 'Draft B can be answered cleanly with a yes or no', 'Draft B turns the essay into a sociological report on loneliness'], a: 1, e: 'Draft A names a static noun inviting plot summary, while Draft B anchors a Concept, formal mechanism, and productive tension across the whole work.' },
        { q: 'In the worked upgrade on Henrik Ibsen’s A Doll’s House (example text), what transforms "Money and Power in A Doll’s House" into a Band 5 Line of Inquiry?', o: ['Replacing Ibsen’s play with a biography of nineteenth-century Norway', 'Foregrounding transactional diction, domestic stage props and proxemics across a tension between infantilisation and self-awakening', 'Listing every coin mentioned in Act I in chronological order', 'Deleting all reference to dramatic craft and focusing purely on economics'], a: 1, e: 'A Band 5 Line of Inquiry passes C-F-T-E by anchoring a Concept to form-specific theatrical craft and an evolving interpretive tension through Act III.' }
      ]
    },
    lenses: {
      title: '8.3 Critical lenses without jargon',
      words: [
        ['Optional secondary critics', 'not required for 20/20; cap optional quotes under 15–20w and 5%'],
        ['Semantic field', 'cluster of linked words building a coherent pattern of meaning'],
        ['Epistemic violence', 'erasing or overriding another person’s voice, language and knowledge'],
        ['The uncanny', 'domestic familiarity rendered eerie, strange or alien through craft'],
        ['Focalisation', 'the narrative perspective or consciousness filtering what readers perceive'],
        ['Analepsis & prolepsis', 'narrative flashbacks and flash-forwards reshaping chronological order']
      ],
      qs: [
        { q: 'Which critical perspective primarily asks how focalisation, temporal order (analepsis/prolepsis), and narrative distance govern truth-claims and reader alignment?', o: ['Ecocritical', 'Marxist / Materialist', 'Narratological / Formalist', 'Psychoanalytic'], a: 2, e: 'A narratological (or formalist) perspective examines how narrative architecture — focalisation, order, framing and psychic distance — manipulates truth.' },
        { q: 'Why does Draft 2 (analysing a semantic field of ledgers, debts and appraisal) earn Band 5 while Draft 1 (reciting Althusser’s Ideological State Apparatuses and Gramsci’s hegemony) drops to Band 2–3?', o: ['Examiners ban Marxist perspectives in the HL Essay', 'Draft 2 translates the lens into close reading of authorial diction rather than dumping abstract jargon detached from the text', 'Draft 1 forgot to cite six additional theorists', 'Draft 2 diagnoses the protagonist like a clinical patient'], a: 1, e: 'Critical lenses work best as sharp analytical questions that illuminate primary prose — never as abstract vocabulary checklists crowding out close reading.' }
      ]
    },
    helix: {
      title: '8.4 Micro–macro arc & citations',
      words: [
        ['Micro–Macro Double Helix', 'braiding 2–8 word embedded quotes with whole-work structural shifts'],
        ['C-E-M-M Engine', 'Claim, Embedded Micro-quote, stylistic Mechanism and Macro Shift'],
        ['Highlighter Audit', 'checking every body movement shows both micro craft and macro arc'],
        ['Stichomythia', 'rapid alternating single-line dialogue creating sharp dramatic friction'],
        ['Epistolary frame', 'nested narrative structure told through letters mediating another voice'],
        ['MLA poetry slash', 'spaced forward slash ( / ) marking inline poetic line breaks']
      ],
      qs: [
        { q: 'Under MLA citation conventions, how should you embed a short two-line poetry quote and cite a translated poem inside an HL Essay?', o: ['Use a comma between lines, cite page numbers, and omit the translator', 'Weave phrases syntactically with a spaced forward slash ( / ) for line breaks, cite line numbers with the full stop after the parenthesis, and credit the translator in Works Cited', 'Drop a 50-word standalone block quote with no parenthetical citation', 'Put the full stop inside the quotation marks and skip Works Cited for translations'], a: 1, e: 'MLA requires grammatical integration, spaced slashes ( / ) for inline line breaks, line numbers with sentence-ending punctuation after the parenthesis, and explicit translator attribution.' },
        { q: 'Why does an HL Essay with dazzling close reading of Chapters 1 and 2 — yet zero mention of the novel’s turning point or ending — stall around Band 3?', o: ['Chapter 1 quotations cannot be cited in an HL Essay', 'Criterion A requires perceptive understanding of the work as a whole and Criterion C rewards a developing inquiry from opening to resolution', 'Examiners only grade commentary on the final chapter', 'Close reading must avoid analysing diction or syntax'], a: 1, e: 'Band 5 HL Essays braid micro textual craft with macro structural trajectory across opening premise, turning point, counter-reading node and ending.' }
      ]
    },
    budget: {
      title: '8.5 Word budget, rubric & redraft',
      words: [
        ['Band 5 Sweet Spot', '1,350 to 1,480 counted words safely beneath the 1,500w wall'],
        ['Counted words rule', 'includes all embedded quotations; excludes title, parentheticals and Works Cited'],
        ['~1,400w Budget Split', 'Intro ~150w, 3–4 progressive movements ~1,100w (78%), Conclusion ~150w'],
        ['A-V-W Protocol', '3-pass redraft: Architecture audit, surgical Verbs, Word Wall trim'],
        ['Literalises', 'turning an abstract tension into a concrete physical image or action'],
        ['One-draft feedback rule', 'teachers give general holistic guidance on one complete draft only']
      ],
      qs: [
        { q: 'An HL Essay file shows 1,560 total words, including an 18-word title, 22 words of in-text parenthetical citations, and a 75-word Works Cited section. What is the official IB counted word total?', o: ['1,560 words', '1,520 words', '1,445 words', '1,350 words'], a: 2, e: 'Exclude title (18), parenthetical citations (22) and Works Cited (75), keeping all embedded quotations inside the count: 1,560 − 115 = 1,445 counted words.' },
        { q: 'How does an IB examiner handle a 1,690-word HL Essay whose strongest synthesis and conclusion sit in the final 190 words?', o: ['Deducts 1 mark from Criterion D and grades the full conclusion normally', 'Stops reading strictly at 1,500 words, leaving the final 190 words unread and damaging Criteria A, B and C', 'Awards an automatic zero across all four criteria', 'Asks the student’s teacher to line-edit and resubmit it'], a: 1, e: 'IB examiners are strictly instructed to stop reading at 1,500 words — leaving the conclusion unread, directly harming Criterion C and robbing Criteria A and B of culminating synthesis.' }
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
