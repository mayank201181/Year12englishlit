/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'How, Not What',
      words: [
        ['AoE 1', 'Readers, Writers and Texts — core foundation of IB DP English A: Literature'],
        ['C-M-E Engine', 'Authorial Choice plus micro-quote to Linguistic Mechanism to Conceptual Effect'],
        ['Technique-spotting', 'naming a literary device with a generic cliché, capped at Band 2 to 3'],
        ['Non-Overlap Rule', 'zero shared literary works between IO, HL Essay and Paper 2']
      ],
      qs: [
        { q: 'Why does pure plot summary cap an IB English A: Literature essay in Band 1–2?', o: ['Examiners dislike narratives about families and letters', 'It retells what happens instead of analysing how authorial choices construct meaning', 'It requires quoting entire paragraphs in block format', 'It violates the 40-line extract rule on Paper 1'], a: 1, e: 'IB Criteria A and B reward evaluative analysis of how language, form and perspective build conceptual meaning — not retelling events.' },
        { q: 'Which mistake happens when a student claims "the writer uses imagery, which shows the author feels sad"?', o: ['Applying Wolfgang Iser’s reader-response theory accurately', 'Combining empty technique-spotting with collapsing the speaker into the real author', 'Using seamless 1–6 word micro-quotations inside analytical syntax', 'Preserving productive ambiguity in Criterion A'], a: 1, e: 'Empty labels like "uses imagery" stall at Band 2–3, and mature IB essays never collapse a constructed speaker’s feelings into the real author.' }
      ]
    },
    ladder: {
      title: '1.1 Close reading: choice over plot',
      words: [
        ['Authorial choice', 'deliberate writer craft move in diction, syntax, imagery, structure or silence'],
        ['Plot summary', 'retelling surface events as if characters were real people (Band 1 to 2)'],
        ['Micro-quotation', 'short 1 to 6 word phrase woven grammatically into an analytical sentence'],
        ['Subject-Verb Audit', 'making the writer or craft move your sentence subject instead of characters'],
        ['Evaluative close reading', 'Band 5 commentary linking Choice, linguistic Mechanism and conceptual Effect']
      ],
      qs: [
        { q: 'In Mira’s crafted sentence ("crossed the threshold … lifted the twine-bound letters one by one, and fed their brittle edges to the grate"), how does "fed" construct meaning?', o: ['It proves Mira is cooking dinner after the funeral', 'It personifies the fire as an appetite, recasting grief as intentional, sacrificial erasure', 'It simply creates a vivid image to make the reader want to read on', 'It functions as pure plot summary with zero figurative charge'], a: 1, e: 'Paired with the ceremonial rhythm of "one by one", the predatory verb "fed" recasts grief as deliberate erasure rather than passive loss.' },
        { q: 'Which sentence best demonstrates seamless IB micro-quotation embedding?', o: ['The narrator feels judged. "The brass clock ticked like a magistrate tapping a pencil against a ledger." This shows guilt.', 'Comparing the clock’s rhythm to "a magistrate tapping a pencil" transforms domestic silence into a courtroom auditing her guilt.', 'The writer uses a simile about a magistrate to create strong imagery and emphasise the point.', 'In this extract, a brass clock ticks loudly while the narrator sits inside a quiet room.'], a: 1, e: 'Weaving a 1–6 word micro-quotation into your own syntax with an active verb ("transforms") eliminates dropped quotes and "This shows" filler.' }
      ]
    },
    craft: {
      title: '1.2 Five authorial craft levers',
      words: [
        ['Denotation', 'literal dictionary definition of a word'],
        ['Connotation', 'emotional, cultural and tonal associations surrounding a word'],
        ['Semantic field', 'cluster of words sharing a domain such as legal or liturgical language'],
        ['Parataxis', 'short unsubordinated clauses side by side conveying urgency, shock or restraint'],
        ['Hypotaxis', 'nested subordinate clauses mirroring tangled memory or obsessive self-justification'],
        ['Juxtaposition', 'placing contrasting elements side by side so each sharpens the other']
      ],
      qs: [
        { q: 'In the silver trophy extract, what craft move contrasts the gleaming "silver trophy" above with the concealed "yellowing" surgeon’s invoice in the drawer beneath?', o: ['Hypotactic subordination', 'Spatial juxtaposition', 'Verbal understatement', 'Dramatic irony'], a: 1, e: 'Placing the polished trophy directly above the hidden medical invoice creates stark spatial juxtaposition between curated nostalgia and physical decline.' },
        { q: 'How does parataxis typically differ in pacing and effect from hypotaxis?', o: ['Parataxis nests long subordinate clauses; hypotaxis uses single-word fragments only', 'Parataxis aligns short unsubordinated clauses (urgency or restraint); hypotaxis nests subordinate clauses (layered reflection or justification)', 'Parataxis applies only to poetry; hypotaxis applies only to drama', 'Parataxis means literal dictionary meaning; hypotaxis means emotional association'], a: 1, e: 'Short, unsubordinated paratactic clauses compress or slow tempo starkly, whereas nested hypotactic clauses trace tangled thought or self-justification.' }
      ]
    },
    voice: {
      title: '1.3 Voice, tone, irony & ambiguity',
      words: [
        ['Implied author', 'artistic intelligence inferred from a text’s overall craft and ironic design'],
        ['Poetic speaker', 'constructed persona speaking inside a text, distinct from the real author'],
        ['Tone', 'voice’s discernible attitude toward its subject, audience or itself'],
        ['Verbal irony', 'gap where what is said contrasts sharply with what is meant'],
        ['Dramatic irony', 'audience knows crucial truth that a speaking character lacks'],
        ['Productive ambiguity', 'deliberate unresolved tension where competing meanings coexist without flat morals']
      ],
      qs: [
        { q: 'In the dramatic monologue ("shutters that latch from the corridor side … keep a bright bird from the glass"), how does separating speaker from author unlock irony?', o: ['It proves the real author personally approves of locking birds indoors', 'The speaker frames confinement as protective care while the author’s exterior latch exposes captivity', 'It removes all ambiguity so the poem delivers one simple moral lesson', 'It shows situational irony caused by a sudden weather reversal'], a: 1, e: 'Irony lives in the gap between the speaker’s self-justifying claim and the chilling architectural evidence planted by the implied author.' },
        { q: 'In a play, a leader boasts his deputy will guard the treasury all night after the audience already watched that deputy pocket the spare key. Which mode of irony operates?', o: ['Verbal irony', 'Situational irony', 'Dramatic irony', 'Paratactic irony'], a: 2, e: 'Because the audience possesses crucial knowledge the boasting character lacks, every word of praise carries dramatic irony.' }
      ]
    },
    readers: {
      title: '1.4 Textual gaps & reader positions',
      words: [
        ['Textual gaps (Leerstelle)', 'Wolfgang Iser’s deliberate silences and omissions bridged by active readers'],
        ['Determinate cues', 'concrete fixed details on the page anchoring any valid interpretation'],
        ['Implied reader', 'imagined audience reading with the text’s grain and invited sympathies'],
        ['Resisting reader', 'Judith Fetterley’s term for reading against the grain to question silences'],
        ['Three-Point Evidence Test', 'Textual Anchoring, Counter-Evidence Nuance and Interpretive Yield']
      ],
      qs: [
        { q: 'In the grandfather’s orchard wall extract, what concrete textual detail drives a resisting reading against the nostalgic warmth of "like warm brick"?', o: ['The visitors praising the neat mortar around the orchard', 'The tossed-off clause "by hired boys whose names nobody thought to record" undercutting "built"', 'An imagined off-page backstory about a river flood years later', 'The word "chest" proving the narrator has a medical condition'], a: 1, e: 'A resisting reader anchors strictly in the text, seizing on the anonymous hired labourers to show how inherited prestige erases working-class labour.' },
        { q: 'Why does IB Literature reject the claim "he is rushing to catch a spaceship" for the silent breakfast scene?', o: ['Reader-response theory permits only one official interpretation per text', 'Plurality is not relativism: interpretations must pass the Evidence Test grounded in textual cues', 'Only resisting readers are allowed to interpret modern prose extracts', 'Textual gaps mean readers may never form hypotheses about characters’ motives'], a: 1, e: 'Both domestic power and mutual grief are anchored in concrete phrasing ("only his own plate", "her untouched tea"), whereas spaceships have zero textual warrant.' }
      ]
    },
    portfolio: {
      title: '1.5 Learner Portfolio & non-overlap',
      words: [
        ['IB Learner Portfolio', 'mandatory ungraded DP1 to DP2 research hub powering IO, HL Essay and Paper 2'],
        ['Minimum works (May 2026)', 'SL 7 works (at least 5 PRL) and HL 10 works (at least 7 PRL)'],
        ['Individual Oral (IA)', '15 min on 2 works (1 English, 1 translated), max 40-line extracts, 10 bullets'],
        ['HL Essay [HL only]', '1,200 to 1,500 word essay on 1 distinct work (20% HL, 20 marks)'],
        ['Non-Overlap Work Rule', 'zero shared works across IO (2), HL Essay [HL] (1) and Paper 2 (2)'],
        ['40 · G · C · Q', '40-line vault, Global Issue, Concept link and 8 to 10 closed-book micro-quotes']
      ],
      qs: [
        { q: 'An HL student with 13 studied works locks W2 (translated) and W7 (English) for their IO, and W9 for their HL Essay. Why is putting W2 in their Paper 2 reserve illegal, and how many works remain eligible?', o: ['W2 is translated so it cannot appear in Paper 2; 11 works remain', 'W2 violates the Iron Non-Overlap Rule because it is already locked in the IO; 13 − 3 = 10 works remain', 'HL students must reuse one IO work in Paper 2; 10 works remain', 'HL Essays require 2 works so only 9 works remain'], a: 1, e: 'Under the strict Non-Overlap Rule, no IO or HL Essay work may be reused in Paper 2. Three locked works leave 13 − 3 = 10 eligible works.' },
        { q: 'Under the May 2026 minimums, an SL student studies 7 works and locks 2 for the Individual Oral (each extract ≤ 40 lines). How many distinct studied works remain legally eligible for Paper 2?', o: ['3 works', '4 works', '5 works', '7 works'], a: 2, e: 'Locking 2 works for the Individual Oral leaves 7 − 2 = 5 distinct studied works legally eligible for closed-book Paper 2.' }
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
