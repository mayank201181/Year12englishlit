/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Out of Context',
      words: [
        ['AoE 2: Time & Space', 'how historical, cultural and spatial contexts shape literary creation and reception'],
        ['Dual-Horizon Model', 'Context of Production flowing through fixed textual craft into shifting Contexts of Reception'],
        ['Works in translation', 'mandatory IB texts read as interpretive craft, never transparent glass'],
        ['History-Essay Dump', 'detached background summary sitting beside the text without analysing literary choices']
      ],
      qs: [
        { q: 'Why does opening Paper 2 with a 150-word Victorian history summary hurt an IB English A: Literature essay?', o: ['Examiners forbid mentioning any historical period on Paper 2', 'History facts are only permitted on Paper 1 unseen passages', 'A detached history-essay dump wastes time, weakens Criterion C focus and starves Criterion B of craft analysis', 'Victorian texts cannot be paired with works in translation'], a: 2, e: 'IB Literature assesses literary analysis, not textbook history. Context earns top-band marks only when woven directly into specific textual choices.' },
        { q: 'According to the Dual-Horizon Model, through which centre box must every credible IB contextual claim pass?', o: ['The literary text itself — its diction, voice, irony, form and silences', 'The author’s unpublished diaries and private correspondence', 'A monolithic claim about what all readers today automatically think', 'A literal description of weather and scenery as decorative wallpaper'], a: 0, e: 'Production shapes original codes and reception activates latent meanings, but all Band 5 claims stay anchored in concrete textual craft.' }
      ]
    },
    horizons: {
      title: '2.1 Production vs reception',
      words: [
        ['Context of production', 'historical, social, political, geographical and publishing conditions shaping a work’s creation'],
        ['Context of reception', 'cultural, moral and aesthetic conditions under which audiences later or elsewhere reinterpret it'],
        ['Diachronic reception', 'how interpretations of a literary work shift across different historical periods'],
        ['Synchronic reception', 'how different cultural communities interpret a work at the same historical moment'],
        ['Horizon of expectations', 'Hans Robert Jauss’s term for shared genre rules and moral norms readers bring']
      ],
      qs: [
        { q: 'In the 1848 merchant father’s letter ("not merely her own hearth, but the credit of her father’s ledger; yield quietly"), why can modern readers hear coercion without inventing unsupported ideas?', o: ['Because any modern reader may ignore historical language completely', 'Because the letter’s own phrasing already pairs domestic "hearth" with commercial "ledger" and the command "yield quietly"', 'Because the merchant explicitly confesses that his business is bankrupt', 'Because reception shifts only operate on drama performed after 1879'], a: 1, e: 'Great AoE 2 analysis connects shifting moral horizons directly back to lexical tensions already wired into the text’s language.' },
        { q: 'In the 1906 imperial travelogue ("even the river seemed to learn punctuality"), what does contemporary postcolonial reception uncover in the hedging verb "seemed"?', o: ['Proof that the river genuinely slowed down for railway timetables', 'Neutral geographical reporting free from any ideological framing', 'Biographical evidence that the author worked as a stationmaster', 'Ironic hubris exposing imperial anxiety that landscape and subjects exceed administrative control'], a: 3, e: 'While 1906 production echoes rail-and-clock "progress", "seemed to learn" subtly exposes the narrator’s projection and imperial arrogance.' }
      ]
    },
    spaces: {
      title: '2.2 Symbolic space & power',
      words: [
        ['Domestic space', 'home interiors like parlours, kitchens or attics staging intimacy, propriety or gendered confinement'],
        ['Borderland / liminal space', 'from Latin limen (threshold): bridges, frontiers or exile suspending hybrid cultural identities'],
        ['Cultural stance spectrum', 'how texts endorse, negotiate or subvert prevailing social values rather than preach simply'],
        ['Spatial Power Audit', 'three questions testing Access, Focalisation and Trajectory in any literary setting'],
        ['Proxemics', 'use of physical stage distance and spatial boundaries to dramatise power in drama']
      ],
      qs: [
        { q: 'In Mei-Ling’s service staircase miniature ("Upstairs, the map of the harbour hung framed in teak; downstairs, the tide-mark climbed the damp plaster"), how does architecture dramatise class?', o: ['As a vertical hierarchy contrasting abstract framed ownership upstairs against working bodies absorbing physical dampness downstairs, filtered by the baize door', 'As literal weather reporting showing that the building needs better roof repairs', 'As proof that the author disliked nautical cartography and wooden furniture', 'As an example of synchronic reception between two contemporary theatre audiences'], a: 0, e: 'Space works as an active diagram of power: the baize door halts laughter when labour enters, while framed map and creeping tide-mark split privilege from lived burden.' },
        { q: 'In the unseen stanza ("on the iron footbridge between the customs sheds … keys tied inside a handkerchief to a courtyard no street-sign remembers"), what spatial tension is staged?', o: ['Domestic harmony endorsed peacefully by supportive border officials', 'Urban hyper-proximity creating fast-paced industrial ambition', 'Bureaucratic cartographic erasure clashing against resilient intimate memory on a liminal threshold', 'Literal scenery showing that the grandmother forgot her house address'], a: 2, e: 'Placing the grandmother on a liminal footbridge clutching keys to an unmapped courtyard contrasts state erasure ("iron", "customs sheds") with enduring intergenerational memory.' }
      ]
    },
    translation: {
      title: '2.3 Venuti’s translation bridge',
      words: [
        ['SL work minimum (May 2026)', 'at least 7 works: 5 PRL (3 English, 2 translated) plus 2 free'],
        ['HL work minimum [HL]', 'at least 10 works: 7 PRL (4 English, 3 translated) plus 3 free'],
        ['Domestication (Venuti)', 'adapting foreign idioms into fluent target English, gaining readability while risking cultural flattening'],
        ['Foreignisation (Venuti)', 'retaining source-culture lexicon, syntax or distance so readers step toward the source culture'],
        ['Non-Overlap Reserve Rule', 'Paper 2 eligible works equal total works minus IO (2) minus HL Essay (1)']
      ],
      qs: [
        { q: 'Why is the claim "domestication is always bad and foreignisation is always good" a misconception on Lawrence Venuti’s spectrum?', o: ['Because IB Literature only permits studying domesticated translations', 'Because domestication and foreignisation mean exactly the same thing', 'Because translators never make interpretive choices when working with poetry or drama', 'Because both are strategic trade-offs: domestication can preserve flow or speakability while excessive foreignisation risks opacity'], a: 3, e: 'Band 5 readers avoid crude value labels and instead evaluate precisely what each translation strategy gains and loses in tone, rhythm and cultural texture.' },
        { q: 'Under IB DP English A: Literature rules at Higher Level [HL], may a student write their HL Essay on a work in translation?', o: ['No — the HL Essay must always use a work originally written in English', 'Yes — it may examine any ONE studied work (English or translated), provided it is not reused in the IO or Paper 2', 'Yes — and the same translated work may also be reused inside the Individual Oral', 'Only if the student can read the work fluently in its original source language'], a: 1, e: 'The HL Essay [HL] can focus on either an original English work or a work in translation, strictly subject to the non-overlap rule across IO, HL Essay and Paper 2.' }
      ]
    },
    nuance: {
      title: '2.4 Register, idioms & paratext',
      words: [
        ['Register & honorifics', 'formal versus intimate pronouns (vous/tu) or kinship titles flattened by modern English you'],
        ['Culturally loaded idioms', 'ethos-specific words like saudade, mono no aware or hiraeth lacking 1:1 English equivalents'],
        ['Acoustic craft & metre', 'rhyme, cadence, wordplay and poetic rhythm requiring strategic trade-offs across languages'],
        ['Paratext', 'framing apparatus — translator’s preface, introduction, footnotes and glossary — guiding interpretation'],
        ['Edition-Bound Rule', 'analyse your concrete English edition and paratext; never guess unknown source languages']
      ],
      qs: [
        { q: 'In the courtyard drama comparison, why does Translation B ("Elder Brother, your wide eaves shelter the rain, yet no bowl warms my palms") preserve richer dramatic subtext than Translation A?', o: ['It removes all figurative imagery so the sister shouts bluntly at her brother', 'It invents speculative claims about vocabulary in a language the reader cannot read', 'It keeps hierarchical address ("Elder Brother") and hospitality imagery ("wide eaves", cold "palms") so politeness sharpens the rebuke', 'It replaces every cultural reference with modern Anglophone slang for speed'], a: 2, e: 'Whereas Translation A domesticates the proverb into blunt accusation, Translation B’s deft foreignisation preserves kinship deference and theatrical subtext.' },
        { q: 'How did shifting Albert Camus’s opening of L’Étranger from Stuart Gilbert’s 1946 "Mother died today" to later "Maman died today" influence Anglophone reception?', o: ['Restoring the intimate French register complicated earlier judgements of Meursault as starkly clinical and formal', 'It proved that French and English share exact 1:1 equivalents for every family term', 'It turned the novel into an iambic pentameter epic like Emily Wilson’s Odyssey', 'It eliminated the need for students to check translator prefaces or footnotes'], a: 0, e: 'A single lexical translation choice altered decades of reader perception of Meursault’s emotional detachment.' }
      ]
    },
    fallacies: {
      title: '2.5 Context without fallacy',
      words: [
        ['Intentional fallacy (1946)', 'Wimsatt and Beardsley’s term for equating meaning with what the author privately intended'],
        ['Biographical fallacy', 'collapsing a constructed speaker, narrator or memoir persona into the historical author’s diary'],
        ['Presentism', 'anachronistic moralising that scolds older texts solely by twenty-first-century ethical norms'],
        ['Anchor-in-Craft Chain', 'Micro Textual Choice to Literary Mechanism and Effect to Cultural or Historical Tension'],
        ['C.R.A.F.T. over B.I.H.', 'lead with craft and active verbs; reject Biographical, Intentional and History dumps']
      ],
      qs: [
        { q: 'Which opening best rescues a fallacy-ridden paragraph on "The foundry whistle divided the morning into six-minute wages; even the sparrows paused on the soot-blackened lintel"?', o: ['In the Industrial Revolution, factory owners exploited workers terribly because the author grew up near factories and hated capitalism.', 'By carving morning into the metonymy "six-minute wages", the prose dramatises how industrial time-discipline colonises both human labour and organic life.', 'The writer clearly wanted to make modern readers feel angry about air pollution and unfair working hours.', 'This extract proves the real author suffered personally from factory noise every morning of his life.'], a: 1, e: 'Leading with specific textual craft ("six-minute wages") and an active analytical verb ("dramatises") integrates industrial context cleanly with zero biography or mind-reading.' },
        { q: 'During a Band 5 Verb Audit, which verb group keeps textual craft as the grammatical subject and protects you from the intentional fallacy?', o: ['wanted to prove · meant to show · privately felt · tried to teach', 'was born in · suffered financially · grew up near · personally hated', 'creates imagery · makes the reader read on · clearly intended · proves the author felt', 'enacts · interrogates · dramatises · unsettles · complicates · registers · subverts'], a: 3, e: 'Making the text, speaker or formal device the subject of precise analytical verbs keeps Criteria A, B and C tightly anchored in craft.' }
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
