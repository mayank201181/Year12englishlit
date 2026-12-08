/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Heard and Embodied',
      words: [
        ['Heard and embodied', 'poetry acts through rhythm and sound; drama acts through 3D live performance'],
        ['Lyrical persona', 'constructed speaker inside a poem, distinct from the biographical poet'],
        ['Stage directions', 'playwright craft cues for space, light, props and silence, never a narrator'],
        ['Non-prescriptive craft', 'medium-specific IB Literature tools transferring across Paper 1, Paper 2, IO and HL Essay']
      ],
      qs: [
        { q: 'Why does IB English A: Literature warn against reading a play script as if it were a prose novel made only of dialogue?', o: ['Play scripts contain fewer figurative devices than short stories', 'Drama is a 3D performance blueprint where stage directions, proxemics, lighting, props and silence generate meaning', 'Examiners only mark quotations taken from stage directions in Paper 1', 'Plays always use an onstage narrator to explain every character’s motive'], a: 1, e: 'A play is an architectural score for live bodies, light, objects and silence; ignoring stagecraft misses half the playwright’s artistry.' },
        { q: 'Which error occurs when a student writes "sibilance always creates a sinister atmosphere" and "the play’s narrator says he is alone in a monologue"?', o: ['Applying Brechtian Verfremdungseffekt accurately to modern drama', 'Combining fixed-sound fallacy, calling stage directions a narrator, and confusing a soliloquy with a monologue', 'Using the C-M-T formula with embedded 2–6 word micro-quotations', 'Distinguishing the biographical poet from the lyrical persona'], a: 1, e: 'Sound devices have no fixed dictionary meaning, plays rarely have a narrator, and speaking thoughts aloud while alone onstage is a soliloquy.' }
      ]
    },
    form: {
      title: '4.1 Form, metre, lineation & volta',
      words: [
        ['Iambic pentameter', 'five rising unstressed-stressed feet per line, ten syllables, mirroring speech or heartbeat'],
        ['Trochee and spondee', 'falling stress-unstressed beat for shock, or two heavy stresses slowing tempo'],
        ['Enjambment', 'syntax spilling across a line break without punctuation for urgency or double meaning'],
        ['Caesura', 'deliberate internal pause inside a line staging hesitation, grief or rupture'],
        ['Volta', 'structural and tonal turn at Line 9 (Petrarchan) or Line 13 (Shakespearean)'],
        ['Villanelle', '19-line form of five ABA tercets and one ABAA quatrain with two refrains']
      ],
      qs: [
        { q: 'In the unseen Petrarchan sonnet "The Cartographer’s Widow", how does Line 9 ("Still—salt endures beneath her wedding ring") mark the volta?', o: ['It maintains unbroken regular iambs to confirm the speaker’s permanent domestic paralysis', 'An emphatic spondee and em-dash caesura on "Still—salt" jolt the steady octave open into outward motion', 'It ends the poem with a Shakespearean GG rhyming couplet at Line 9', 'It removes all rhyme scheme to convert the poem into formless free verse'], a: 1, e: 'The spondaic caesura "Still—salt" (doubling "yet" and "motionless") breaks the steady ABBAABBA octave and launches alternating CDCDCD sestet rhymes.' },
        { q: 'How does Version B ("The harbour froze before the ferries / left—and winter locked...") alter reader experience compared with end-stopped Version A?', o: ['It changes the literal plot so the ferries manage to escape before winter', 'Enjambment across "ferries / left" and the dash caesura create hesitation and abrupt syntactic fracture', 'It demonstrates that free verse has no structural organisation or rhythm', 'It proves that regular iambic pentameter simply makes any poem flow smoothly'], a: 1, e: 'Identical words feel radically different when enjambment dangles "ferries / left" and a mid-line caesura cuts the sentence sharply.' }
      ]
    },
    sound: {
      title: '4.2 Imagery, soundscapes & persona',
      words: [
        ['Metonymy', 'substituting an associated emblem for a concept, such as the Crown for monarchy'],
        ['Synecdoche', 'substituting a physical part for the whole, such as gloved hands for workers'],
        ['Synesthesia', 'fusing two distinct sensory channels, such as sour gold or breath tastes tin'],
        ['Half-rhyme (pararhyme)', 'matching consonants with shifting vowels to frustrate harmony and withhold closure'],
        ['Sibilance and plosives', 'context-dependent /s, ʃ/ hush or hiss, and explosive /p, b, t, d, k, g/ impact'],
        ['C-M-T Engine', 'precise Choice plus micro-quote to sensory Mechanism to central thematic Tension']
      ],
      qs: [
        { q: 'In "Night Shift at the Glassworks", calling workers "twenty pairs of gloved hands" and "each bent back" uses which precise figurative device?', o: ['Metonymy, because gloves are an external royal emblem of management', 'Synecdoche, using physical bodily parts to dramatise industrial reduction of human beings', 'Verbal irony, because the workers are actually wearing no protective clothing', 'A Petrarchan volta pivoting from work to morning leisure'], a: 1, e: 'Synecdoche replaces the whole worker with physical parts ("gloved hands", "bent back"), exposing dehumanising industrial labour.' },
        { q: 'Why does comparing "Soft snow settles silently across the sleeping sill" with "Slick steel slices swiftly through the scorched silk" debunk fixed sound symbolism?', o: ['Only the second line actually contains sibilant consonant sounds', 'Both rely on heavy sibilance yet produce opposite moods because sound always partners with diction and tone', 'Plosives rather than sibilance create the hushed sanctuary in Line 1', 'IB Criterion B forbids analysing acoustic devices in unseen poetry'], a: 1, e: 'Acoustic devices have zero fixed dictionary meaning; soft diction and long vowels make sibilance hushed, while sharp diction makes it violent.' }
      ]
    },
    stage: {
      title: '4.3 Drama as 3D live performance',
      words: [
        ['Proxemics', 'meaningful physical distance, orientation and stage zones expressing power or estrangement'],
        ['Chiaroscuro', 'sharp contrast between light and shadow sculpting mood and moral borders'],
        ['Diegetic sound', 'sound heard by onstage characters, distinct from non-diegetic theatrical cues'],
        ['Symbolic prop', 'tangible stage object handled live to anchor themes of autonomy, legacy or guilt'],
        ['Verfremdungseffekt', 'Brechtian alienation breaking the fourth wall to provoke critical social reflection'],
        ['S-P-L-P-S', 'Space, Proxemics, Lighting, symbolic Props and Silence for 3D drama reading']
      ],
      qs: [
        { q: 'In "The Auction Room", how do proxemics and lighting dramatise generational rift before Clara and Arthur even argue?', o: ['Both characters stand warmly beneath a kitchen lamp sliding a brass key together', 'Harsh winter light isolates Arthur upstage beside the cracked clock while Clara stops downstage-left in "slate shadow"', 'An onstage narrator steps in front of the curtain to summarise their family history', 'Brechtian placards announce the final auction price of every armchair'], a: 1, e: 'The wide diagonal gulf between upstage centre and downstage-left doorway, plus Clara stopping "short of the light", visually stages estrangement.' },
        { q: 'What is the primary theatrical goal of Bertolt Brecht’s Verfremdungseffekt (Epic Theatre)?', o: ['Preserving an intact fourth wall for seamless domestic illusion and weeping pathos', 'Projecting a character’s dreamy nostalgia onto translucent walls as in plastic theatre', 'Breaking illusion with direct address, placards, visible rigs and songs to prompt critical detachment', 'Replacing all spoken dialogue with mime and silent naturalism'], a: 2, e: 'Brecht deliberately estranges spectators from passive emotional absorption so they critically interrogate social and political structures.' }
      ]
    },
    subtext: {
      title: '4.4 Subtext, dialogue & interior speech',
      words: [
        ['Subtext', 'unspoken motive, guilt or power bid pulsing beneath literal spoken dialogue'],
        ['Stichomythia', 'rapid alternating single lines of dialogue creating verbal fencing or escalating panic'],
        ['Pinteresque pause', 'charged halt where characters recalculate strategy, escalating from beat to silence'],
        ['Soliloquy', 'character speaks thoughts aloud while alone onstage, heard by audience only'],
        ['Aside', 'brief remark to audience while others stay onstage, conventionally unheard by them'],
        ['Dramatic irony', 'audience knows a crucial truth that one or more onstage characters lack']
      ],
      qs: [
        { q: 'In "The Ledger", Vera and Julian trade four rapid alternating lines before Vera turns slightly downstage to murmur to the audience while Julian remains onstage. Which two devices occur?', o: ['Dramatic monologue and situational irony', 'Stichomythia and an aside', 'Soliloquy and vaudevillian bathos', 'Enjambment and verbal irony'], a: 1, e: 'Rapid single-line verbal fencing is stichomythia, and a brief audience remark delivered while another character remains onstage is an aside.' },
        { q: 'How do a soliloquy, an aside, and a dramatic monologue differ onstage?', o: ['They are identical terms for any speech lasting longer than five lines', 'Soliloquy: speaker is alone; aside: others are onstage but do not hear; dramatic monologue: addressed to a silent onstage listener', 'Soliloquy occurs only in poetry; aside occurs only in tragedy; monologue occurs only in comedy', 'In an aside every character onstage hears the remark and answers immediately'], a: 1, e: 'Track both onstage presence and who hears the speech so you never blur soliloquy, aside and dramatic monologue.' }
      ]
    },
    arcs: {
      title: '4.5 Aristotelian tragedy & critical comedy',
      words: [
        ['Hubris', 'excessive pride blinding a tragic protagonist to moral, mortal or social limits'],
        ['Hamartia', 'tragic error of judgement or fateful miscalculation, literally missing the mark'],
        ['Peripeteia', 'sudden reversal of fortune where intended precaution triggers the catastrophe'],
        ['Anagnorisis', 'devastating flash of recognition moving from ignorance to painful self-knowledge'],
        ['Catharsis', 'audience emotional purgation and moral clarification through pity and fear'],
        ['Bathos', 'sudden comic plunge from elevated seriousness into trivial absurdity']
      ],
      qs: [
        { q: 'Why does IB Literature correct translating Aristotle’s "hamartia" simply as a "fatal personality flaw"?', o: ['Because hamartia actually refers to the audience’s emotional release at the final curtain', 'Because in Aristotle’s Poetics hamartia literally means "missing the mark"—a tragic error of judgement or miscalculation', 'Because hamartia applies exclusively to Oscar Wilde’s comedies of manners', 'Because modern domestic tragedies never include protagonists making fateful errors'], a: 1, e: 'Hamartia denotes an active tragic misjudgement triggering peripeteia (reversal) and anagnorisis (recognition), not merely a cartoon bad trait.' },
        { q: 'How do Satirical Comedy (e.g. Wilde) and Theatre of the Absurd (e.g. Beckett) perform serious thematic work?', o: ['By avoiding any linguistic craft so audiences relax without critical thought', 'Satire uses witty repartee and inversion to expose hypocrisy; Absurdism uses cyclical stasis, bathos and stalemate to confront existential uncertainty', 'Both strictly follow Aristotle’s five-step royal tragic catastrophe and catharsis', 'Both require naturalistic fourth-wall box-sets with zero irony'], a: 1, e: 'Comedy is never lightweight filler: satirical and absurdist playwrights deploy sharp formal and linguistic craft for social and philosophical critique.' }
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
