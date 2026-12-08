/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Talking Back',
      words: [
        ['AoE 3', 'Intertextuality: how literary works connect across eras, cultures and forms'],
        ['Horizon of expectations', 'Hans Robert Jauss’s shared framework of genre rules readers bring to texts'],
        ['Intertextuality', 'Julia Kristeva’s insight that every text is a mosaic of quotations'],
        ['Integrated comparison', 'braiding two works inside every conceptual paragraph instead of isolated blocks']
      ],
      qs: [
        { q: 'Why does Dr Rao flag Claire’s Paper 2 draft ("two paragraphs on Work A, two on Work B, Both texts are about power")?', o: ['Paper 2 forbids writing more than two paragraphs in total', 'Block-by-block silos and flat similarity slogans weaken comparative synthesis across Criteria A, B and C', 'Paper 2 requires quoting an entire scene verbatim from memory', 'Play and poem pairings are banned under IB Literature rules'], a: 1, e: 'Writing isolated mini-essays glued by a vague thematic slogan caps Criteria A, B and C; Band 5 essays braid both works point-by-point.' },
        { q: 'Under the May 2026 IB DP English A: Literature weighting, how much is Paper 2 worth at SL versus HL?', o: ['SL 25% and HL 35% (out of 30 marks)', 'SL 35% and HL 25% (out of 25 marks: A5, B1 5, B2 5, C5, D5)', 'SL 30% and HL 20% (out of 40 marks)', 'SL 50% and HL 50% (out of 20 marks)'], a: 1, e: 'Paper 2 carries 35% at SL and 25% at HL, lasting 1 hour 45 minutes and marked out of 25 from May 2026 (A5, B1 5, B2 5, C5, D5).' }
      ]
    },
    genre: {
      title: '3.1 Genre & horizon of expectations',
      words: [
        ['Horizon of expectations', 'Hans Robert Jauss’s mental framework of genre rules, arcs and tonal patterns'],
        ['Genre adherence', 'working faithfully inside conventions to harness ritual familiarity and emotional weight'],
        ['Genre subversion', 'signalling familiar rules first then overturning them for sharp thematic critique'],
        ['Anti-Bildungsroman', 'coming-of-age subversion where social integration brings disillusionment or self-erasure'],
        ['Magical realism', 'matter-of-fact impossible events woven into ordinary historical and political reality']
      ],
      qs: [
        { q: 'In the unseen orchard stanza, why does Line 4 ("Sign Column Four to authorise the blight.") land with such jarring force?', o: ['It uses archaic Shakespearean metre that confuses modern readers', 'Lines 1–3 first activate a pastoral love-lyric horizon, making the bureaucratic diction and "light / blight" rhyme a violent rupture', 'Subversion works best when a writer avoids signalling any recognisable genre first', 'It proves the poem is a literal business memo rather than literature'], a: 1, e: 'Subversion requires recognition: establishing the pastoral horizon first makes the sudden bureaucratic intrusion shock the reader.' },
        { q: 'How does the Acacia Close extract ("no crumbling turret… sunlit kitchen… sealed crypt… three slightly mismatched panes") subvert Gothic conventions?', o: ['It proves supernatural ghosts only haunt suburban kitchens on Sundays', 'It abandons claustrophobic terror entirely to celebrate clean white driveways', 'It negates ruined castles to relocate Gothic entrapment and the uncanny double inside spotless suburbia', 'It parodies Jane Austen by adding comical medieval knights'], a: 2, e: 'Invoking and negating "no crumbling turret" migrates Gothic dread ("sealed crypt") and fractured identity ("mismatched panes") into domestic uniformity.' }
      ]
    },
    dialogue: {
      title: '3.2 Intertextual dialogue & allusion',
      words: [
        ['Dialogism', 'Mikhail Bakhtin’s principle that language always carries voices of earlier speakers'],
        ['Explicit allusion', 'brief targeted mythic, biblical or literary reference inside one charged moment'],
        ['Structural allusion', 'entire plot arc, cast or architecture modelled on an earlier precursor text'],
        ['Motif', 'recurring concrete image, sound or object mutating across a text’s arc'],
        ['Archetype', 'universal cross-cultural character role, symbol or mythic plot pattern'],
        ['N-T-E', 'Name the precursor echo, show Transformation, evaluate Conceptual Effect']
      ],
      qs: [
        { q: 'What distinguishes a structural allusion (like Joyce’s Ulysses echoing Homer’s The Odyssey) from an explicit local allusion?', o: ['Structural allusion must explicitly name the ancient author on every page', 'Explicit allusion compresses a reference into one brief line, whereas structural allusion shapes an entire work’s plot blueprint', 'Structural allusion applies only to drama and never to novels or poetry', 'Explicit allusion always mocks its source while structural allusion never uses irony'], a: 1, e: 'Local allusions pack symbolic density into a single image or phrase, while structural allusions mirror a precursor’s whole architecture.' },
        { q: 'Applying N-T-E to the corporate Icarus poem ("Wax-neat his collar, waxed his borrowed wings… silent ledgers drizzle down the sky"), what is the conceptual effect?', o: ['Simple name-dropping that earns full marks once you write "Icarus"', 'Pure elevation turning a corporate executive into a noble classical hero', 'Ironic deflation exposing how slick modern corporate jargon masks timeless hubris', 'Neutral pastiche copying Greek hexameter without commenting on finance'], a: 2, e: 'Mapping Icarus onto "glass lift", "forecasts" and "silent ledgers" deflates corporate self-deception as age-old arrogance.' }
      ]
    },
    rewriting: {
      title: '3.3 Parody, pastiche & writing back',
      words: [
        ['Parody', 'imitating a style with critical, satirical or ironic distance to puncture authority'],
        ['Pastiche', 'imitating or collaging earlier styles neutrally or affectionately without satirical mockery'],
        ['Homage', 'openly honouring an admired precursor while extending its ideas into a new era'],
        ['Writing back', 're-imagining a canonical work from a previously silenced or marginalised viewpoint'],
        ['A-S-M-P-W', 'Allusion, Structural blueprint, Motif/Archetype, Parody vs Pastiche, Writing back']
      ],
      qs: [
        { q: 'How does pastiche fundamentally differ from parody in IB Literature analysis?', o: ['Pastiche imitates earlier styles neutrally or affectionately as tribute or collage, whereas parody uses ironic satirical critique', 'Pastiche only rewrites postcolonial classics, whereas parody only rewrites sonnets', 'Pastiche is always unintentional plagiarism, whereas parody is always respectful', 'Pastiche and parody mean the exact same thing: copying another author’s style'], a: 0, e: 'Parody packs mocking or critical ironic distance; pastiche borrows styles affectionately or neutrally without biting satire.' },
        { q: 'What crucial retrospective effect does revisionary writing back (such as Jean Rhys’s Wide Sargasso Sea or the unseen ferryman monologue) achieve?', o: ['It replaces the original text so students no longer need to study craft', 'It re-centres silenced figures, exposing hidden ideological erasures and permanently altering how we read the canonical original', 'It proves canonical authors never used motifs or archetypes', 'It turns tragic narratives into purely comedic pastiche'], a: 1, e: 'Writing back is never mere spin-off imitation: once you hear the marginalised voice, the canonical precursor can never look innocent again.' }
      ]
    },
    crossform: {
      title: '3.4 Comparing across forms & eras',
      words: [
        ['Functional equivalence', 'pairing medium-specific craft across different forms serving a shared conceptual focus'],
        ['Proxemics', 'meaningful physical distance and spatial arrangement between actors on stage'],
        ['Limited focalisation', 'prose narration filtering events through one character’s private interior consciousness'],
        ['Anachronistic flattening', 'imposing modern slogans onto texts from different eras, erasing historical context'],
        ['Works in translation', 'compare resilient imagery, structure, register and idioms rather than English-only puns']
      ],
      qs: [
        { q: 'In the unseen Clara and Tom sibling extracts, how do Drama and Prose Fiction achieve estrangement through distinct medium-specific craft?', o: ['Both rely exclusively on identical interior monologues explaining the father’s will', 'Drama externalises distance via proxemics, buttoned coat and five-second silence, whereas Prose uses limited focalisation and parenthetical irony', 'Drama avoids visual staging while Prose avoids psychological interiority', 'Both extracts prove you can only compare two works of the exact same literary form'], a: 1, e: 'Functional equivalence matches Drama’s live spatial proxemics and subtext against Prose Fiction’s focalised interior irony.' },
        { q: 'Which sentence commits anachronistic flattening when comparing a 19th-century realist domestic play with a 21st-century speculative novella?', o: ['"The realist play dramatises financial dependence inside a drawing room, whereas the speculative novella renders institutional surveillance through estranging focalisation."', '"Both writers show women hated being trapped in marriage."', '"While both works interrogate gendered confinement, differing contexts of production reshape how power polices the protagonist."', '"Whereas the playwright uses polite drawing-room subtext, the novella defamiliarises bodily regulation."'], a: 1, e: '"Both writers show women hated being trapped in marriage" flattens distinct eras, contexts of production and literary forms into a generic slogan.' }
      ]
    },
    synthesis: {
      title: '3.5 Integrated Paper 2 architecture',
      words: [
        ['Divergence within similarity', 'finding shared conceptual ground then contrasting craft, tone or moral resolution'],
        ['W-W-W thesis', 'While both share a tension, Work A crafts X, whereas Work B crafts Y'],
        ['C-A-P-B-S', 'Conceptual claim, Work A craft, Precision pivot, Work B craft, Prompt synthesis'],
        ['Two-Work Check', 'ensuring every topic sentence frames both works around one conceptual argument'],
        ['50/50 equilibrium', 'giving both Paper 2 works comparable analytical depth and crisp 2–6 word micro-quotes']
      ],
      qs: [
        { q: 'Which single-word contrastive adverb correctly completes this sentence after the semicolon? "The play externalises guilt through stark stage lighting; ____, the novel buries remorse inside fragmented interior monologue."', o: ['whereas', 'conversely', 'also', 'although'], a: 1, e: '"Conversely" (or "however") is a contrastive adverb that works grammatically after a semicolon, whereas "whereas" and "although" are subordinating conjunctions.' },
        { q: 'A Paper 2 body paragraph spends 140 words analysing Play A’s storm and closes with "Similarly, Novel B also has rain when the grandfather dies." (11 words). What two flaws damage the mark?', o: ['Too many short 2–6 word micro-quotations and excessive focus on Novel B', 'Severe imbalance (93% vs 7% token mention) and flat plot-telling similarity instead of contrasting authorial craft', 'Using integrated C-A-P-B-S structure instead of block-by-block silos', 'Comparing two works from different historical periods'], a: 1, e: 'Band 5 Paper 2 essays maintain ~50/50 equilibrium and contrast craft (theatrical tempest vs flat paratactic drizzle) rather than tacking on plot coincidences.' }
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
