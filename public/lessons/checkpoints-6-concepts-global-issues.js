/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Focus the Lens',
      words: [
        ['7 Central Concepts', 'active analytical lenses asking how authorial craft builds conceptual tension'],
        ['5 Fields of Inquiry', 'broad IB brainstorming springboards, never ready-made Individual Oral Global Issues'],
        ['Individual Oral (IA)', '15-minute oral on 1 English plus 1 translated work (40 marks)'],
        ['IO Grade Weighting', 'worth 30% of final grade at SL and 20% at HL'],
        ['Non-Overlap Rule', 'zero shared literary works across IO, HL Essay and Paper 2']
      ],
      qs: [
        { q: 'Why does Dr Rao immediately stop Claire when she announces "Politics, power and justice" as her Individual Oral Global Issue?', o: ['Politics is forbidden on the IB Literature syllabus', 'It is a giant Field of Inquiry springboard, not a narrowed Global Issue', 'It applies only to HL students writing the HL Essay', 'Global Issues must always be one single word long'], a: 1, e: 'Politics, power and justice is one of the 5 official IB Fields of Inquiry — a starting umbrella that must be narrowed through all 3 Global Issue gates.' },
        { q: 'Which pairing and format complies with the official IB Individual Oral rules?', o: ['Two original English novels with 50-line highlighted extracts', 'One original English work and one translated work with clean extracts of up to 40 lines each', 'One work reused from Paper 2 with a 600-word scripted essay', 'Two translated plays presented for 7 minutes each with no teacher Q&A'], a: 1, e: 'The Individual Oral requires 1 original English work plus 1 translated work, clean unmarked extracts of ≤40 lines, ≤10 outline bullets, 10 min talk + 5 min Q&A, and zero overlap.' }
      ]
    },
    concepts: {
      title: '6.1 The 7 Central Concepts as lenses',
      words: [
        ['Identity', 'how literary choices construct, fracture, perform or resist personal or collective selfhood'],
        ['Culture', 'shared customs, idiom, heritage, rituals and social norms shaping experience'],
        ['Perspective', 'camera angle: whose vantage point, focalisation or bias filters the text'],
        ['Representation', 'painted canvas: how language selectively constructs, foregrounds or erases reality'],
        ['Transformation', 'irreversible change via structural volta, tragic peripeteia, adaptation or translation'],
        ['HL Essay [HL]', '1,200 to 1,500 word essay anchored to one concept on one work']
      ],
      qs: [
        { q: 'How do Perspective and Representation differ when a story depicts rural domestic workers only through wealthy employers’ clipped remarks?', o: ['Perspective applies only to poetry while Representation applies only to prose', 'Perspective probes the restricted filtering lens and blind spots; Representation probes structural erasure and visibility', 'Both concepts ask the exact same plot-summary question about employers', 'Perspective counts metaphors while Representation counts characters'], a: 1, e: 'Perspective interrogates the filtering consciousness (camera angle), whereas Representation interrogates how form renders voices visible, audible or erased (painted canvas).' },
        { q: 'Which upgrade best turns the flat draft "This play deals with Communication and Representation" into a Band-5 inquiry question?', o: ['"Does this play talk about communication and representation?"', '"How does the playwright juxtapose amplified state broadcasts with clipped whispered dialogue and stage silences to expose communication as coercion and resistance?"', '"This play uses lots of metaphors to explore Identity, Culture and Communication."', '"Why do citizens whisper while waiting in queues during Act Two?"'], a: 1, e: 'Selecting ONE anchor concept (Communication) plus concrete dramatic choices (aural staging, clipped stichomythia, stage silences) creates an arguable Band-5 how-question.' }
      ]
    },
    fields: {
      title: '6.2 The 5 IB Fields of Inquiry',
      words: [
        ['Culture, identity & community', 'Field 1: belonging, migration, gender, family, class, race and language'],
        ['Beliefs, values & education', 'Field 2: faith, doubt, moral hypocrisy, honour codes and schooling'],
        ['Politics, power & justice', 'Field 3: rights, law, censorship, propaganda, corruption and resistance'],
        ['Art, creativity & imagination', 'Field 4: aesthetic freedom, storytelling, memory and artistic dissent'],
        ['Science, tech & environment', 'Field 5: ecology, scientific hubris, industrialisation and digital surveillance'],
        ['Field intersection', 'bridging two overlapping Fields to build a richer Global Issue']
      ],
      qs: [
        { q: 'A candidate explores how rigid patriarchal schooling systems teach young girls to equate silence with moral virtue. Which numbered IB Field of Inquiry is the PRIMARY anchor?', o: ['Field 1: Culture, identity and community', 'Field 2: Beliefs, values and education', 'Field 4: Art, creativity and the imagination', 'Field 5: Science, technology and the environment'], a: 1, e: 'Institutional schooling systems and moral virtue codes anchor directly in Field 2 (Beliefs, values and education), while productively intersecting Field 1.' },
        { q: 'Why does pairing an English memoir of a banned journalist with exiled poetry preserving cultural memory anchor best in Field 4?', o: ['Because examiners award bonus marks whenever candidates recite Field 4 aloud', 'Because both texts foreground how creative storytelling and poetic form function as resistance and survival', 'Because Field 4 is the only Field allowed for translated poetry collections', 'Because IB rules forbid combining political themes with artistic works'], a: 1, e: 'Field 4 (Art, creativity and the imagination) spotlights the work of artistic expression itself, automatically fuelling Criterion B analysis of metaphor, form and testimony.' }
      ]
    },
    funnel: {
      title: '6.3 Narrowing funnel & 3 IB gates',
      words: [
        ['Wide-scale significance', 'Gate 1: affects large populations, never a quirky private plot detail'],
        ['Transnational reach', 'Gate 2: crosses national borders, cultures and eras without country lock-in'],
        ['Everyday local contexts', 'Gate 3: felt intimately in daily homes, classrooms, workplaces and speech'],
        ['Two-Continent Swap Test', 'checks whether your Global Issue fits works from two different continents'],
        ['Kitchen-Table Test', 'checks whether the tension appears inside ordinary daily conversation or space'],
        ['Over-narrowing trap', 'plot-locking a Global Issue to one character, city or year']
      ],
      qs: [
        { q: 'A student proposes "The collapse of the 1929 Wall Street stock market in New York" as their IO Global Issue. Which mandatory IB property does it MOST directly violate?', o: ['It uses too many literary devices in the phrasing', 'Transnational reach, because it is locked to one country and single historical year', 'It is too broad to mention any historical period', 'It fails because economic issues are banned from IB Literature'], a: 1, e: 'Locking an issue to one nation and date (1929 New York) breaks transnational reach; a valid Global Issue must travel across borders, cultures and eras.' },
        { q: 'Why does "How social pressure to maintain outward moral respectability drives individuals to conceal trauma within tight-knit communities" pass all three IB gates?', o: ['It names one specific nineteenth-century play and protagonist', 'It has wide-scale significance, stays transnational across cultures, and manifests in everyday local speech and homes', 'It simply repeats the title of Field 2 word for word', 'It requires both studied works to preach the exact same moral conclusion'], a: 1, e: 'It passes Wide-Scale, Transnational and Everyday Local tests simultaneously, staying transferable across diverse works while fuelling close analysis of gossip, euphemism and silence.' }
      ]
    },
    extracts: {
      title: '6.4 Pairing works, extracts & rules',
      words: [
        ['Stylistic density', 'extract packed with imagery, subtext, rhythm, proxemics or structural shifts'],
        ['Proxemics', 'physical spacing and positioning of actors on stage to convey power'],
        ['Aural staging', 'deliberate sound cues like clinking cutlery amplifying dramatic silence'],
        ['40-line extract rule', 'two clean, unmarked, line-numbered extracts of up to 40 lines each'],
        ['Translation sensitivity', 'analysing translator diction, idiom and register rather than transparent English'],
        ['10-bullet outline', 'maximum 10 concise conceptual cues, never scripted full paragraphs']
      ],
      qs: [
        { q: 'An HL student studies 13 works, locks 2 for their Individual Oral and 1 separate work for their HL Essay. Under the IB non-overlap rule, what is the MAXIMUM number of remaining works eligible for Paper 2?', o: ['7 works', '10 works', '11 works', '13 works'], a: 1, e: 'Under the strict non-overlap rule, neither the 2 IO works nor the 1 HL Essay work may be reused in Paper 2: 13 − 2 − 1 = 10 distinct works remain.' },
        { q: 'Why does the 34-line silent dinner scene (rigid seating, clinking cutlery, unanswered question, lighting shift) outscore the 38-line funeral-recap extract on Criterion B?', o: ['Because 38 lines violates the 40-line IB ceiling', 'Because dense dramatic craft cues fuel evaluative Criterion B analysis instead of flat plot summary', 'Because dialogue is banned inside drama extracts', 'Because shorter extracts automatically receive full marks on Criterion D'], a: 1, e: 'Both extracts are ≤40 lines, but Extract 2 overflows with form-specific craft (proxemics, aural staging, subtext, lighting) rather than literal plot exposition.' }
      ]
    },
    balance: {
      title: '6.5 15-minute IO balance & Q&A',
      words: [
        ['40-mark IO rubric', 'Criterion A (10), B (10), C (10) and D (10), 25% each'],
        ['15-minute IO clock', '10 minutes uninterrupted prepared presentation plus 5 minutes teacher Q&A'],
        ['Double Balance', '50/50 split across both works and 60/40 extract-to-whole-work inside each'],
        ['Symmetrical 10 bullets', '1+3+1+3+1+1 outline: Intro, Work 1 Extract/Whole, Work 2 Extract/Whole, Synthesis'],
        ['5:05 stopwatch rule', 'if rehearsal passes 5:05 on Work 1, tighten immediately to protect Work 2'],
        ['5-minute Q&A round', 'open teacher questions designed to help deepen Criteria A and B live']
      ],
      qs: [
        { q: 'What is the ideal target pacing for a 10-minute prepared Individual Oral to protect Double Balance?', o: ['7:00 on Work 1 extract only + 3:00 on Work 2 extract only', '0:45 Intro + ~4:15 Work 1 (2:30 extract / 1:45 whole) + ~4:15 Work 2 (2:30 extract / 1:45 whole) + 0:45 Synthesis', '5:00 on author biography + 5:00 alternating sentences between both books', '10:00 purely on the two 40-line extracts without mentioning the whole works'], a: 1, e: 'Splitting 0:45 + 4:15 + 4:15 + 0:45 = 10:00 protects both 50/50 work parity and ~60/40 extract-to-whole-work depth across Criteria A, B and C.' },
        { q: 'How does the Individual Oral differ from Paper 2 in structure, and how should candidates use the 5-minute teacher Q&A?', o: ['The IO demands sentence-by-sentence comparison and Q&A is a trick test that deducts marks', 'Clear symmetrical Work 1 → Work 2 framing scores Band 5 on Criterion C, and Q&A is a bonus round to deepen Criteria A & B live', 'Candidates should give one-word answers in Q&A to stay under time', 'Only HL students take the 5-minute teacher Q&A'], a: 1, e: 'Unlike Paper 2, the IO rewards balanced work-by-work examination with crisp conceptual framing, and teachers ask open Q&A probes specifically to unlock missed A & B credit.' }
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
