/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Behind the Camera',
      words: [
        ['Prose machinery', 'invisible narrative choices of perspective, time, setting and syntax shaping reader perception'],
        ['Literary Non-Fiction', 'the fourth official IB Literature form crafting lived fact through literary art'],
        ['Constructed persona', 'deliberately shaped textual voice in non-fiction, distinct from raw biographical reality'],
        ['Dynamic shifts', 'changes in psychic distance, pace, tone or syntax driving Criterion B analysis']
      ],
      qs: [
        { q: 'Why does IB English A: Literature reject calling an unseen personal essay or memoir "just opinions and facts with no literary devices"?', o: ['Literary non-fiction is only assessed at HL and never appears on Paper 1', 'Literary non-fiction is the fourth official IB form and uses metaphor, arc, irony and structural turns', 'Memoirs and essays are always fictional short stories disguised as journalism', 'Examiners only grade factual accuracy rather than stylistic choices in non-fiction'], a: 1, e: 'Prose: Non-Fiction is the fourth official IB Literature form; writers shape lived experience using the full artistic toolkit of literature.' },
        { q: 'Which bundle of common IB errors did Claire pack into her opening prose draft?', o: ['Distinguishing voice from focalisation and tracing an evolving symbol across time', 'Claiming third-person is always objective, calling ellipsis three dots, and reducing a symbol to one word', 'Identifying a structural turn in a personal essay and quoting short micro-phrases', 'Separating the experiencing self from the retrospective self in a memoir'], a: 1, e: 'Third-person internal focalisation can be deeply biased, narratological ellipsis means skipped story time, and symbols evolve rather than equal one static word.' }
      ]
    },
    lens: {
      title: '5.1 Perspective, focalisation & FID',
      words: [
        ['Voice vs Focalisation', 'Genette separates who speaks (grammatical person) from who sees and perceives'],
        ['Free indirect discourse', 'third-person past tense fused with character idiom and questions without quotes or tags'],
        ['Psychic distance', 'John Gardner’s 1-to-5 continuum from panoramic detachment to raw stream of consciousness'],
        ['External focalisation', 'camera-eye narration reporting only observable surfaces, speech and gesture outside minds'],
        ['Unreliable narrator', 'narrator whose claims clash with textual fissures like euphemism, omission or reaction gaps'],
        ['V-F-D-R', '20-second Paper 1 prose scan: Voice, Focalisation, Distance and Reliability']
      ],
      qs: [
        { q: 'In the Arthur extract ("Seven minutes late, yet surely a man of his seniority… After all, hadn’t the committee waited three winters for his signature?"), what proves this is free indirect discourse rather than direct interior monologue?', o: ['It uses first-person "I" and present tense inside quotation marks', 'It retains third-person past tense while blending Arthur’s unquoted idiom, modals and question without reporting tags', 'It uses a distant panoramic narrator who never enters any character’s awareness', 'It relies strictly on observable external dialogue spoken aloud to the committee'], a: 1, e: 'Free indirect discourse removes quotation marks and reporting verbs ("he thought") while keeping third-person pronouns and past tense.' },
        { q: 'In the locked cedar-chest extract, how is the first-person narrator’s unreliability proven rigorously for IB Criterion B?', o: ['By asserting that all first-person narrators are automatically biased compared with third-person narrators', 'By noting that the narrator uses third-person pronouns instead of first-person pronouns', 'By pairing euphemistic claims ("housekeeping", "practical") against destroyed letters and Clara weeping on the landing', 'By arguing that the narrator’s sentences are too short and simple to be trustworthy'], a: 2, e: 'Unreliability is demonstrated through concrete textual fissures: euphemistic reframing and the jarring gap between Clara’s visible grief and the narrator’s smug dismissal.' }
      ]
    },
    time: {
      title: '5.2 Narrative time, pace & framing',
      words: [
        ['Fabula vs Syuzhet', 'chronological story-world event order versus the text’s artful discourse order and framing'],
        ['In medias res', 'opening directly inside ongoing crisis or action without comforting orientation'],
        ['Analepsis and Prolepsis', 'analepsis leaps backward (flashback); prolepsis leaps forward (flashforward) in story time'],
        ['Frame narrative', 'outer witness enclosing an inner tale, foregrounding mediation, hearsay and competing truths'],
        ['Temporal ellipsis', 'unspoken leap in story time between paragraphs, distinct from punctuation dots'],
        ['E-S-S-P', 'pacing speeds from fastest to slowest: Ellipsis, Summary, Scene, Pause or Stretch']
      ],
      qs: [
        { q: 'In Dev’s harbour extract, the prose leaps from "For seven quiet years the ledger balanced to the halfpenny…" to "In the three seconds before the steel cable struck the pier…". Which pacing shift occurs?', o: ['From real-time scene into silent temporal ellipsis', 'From compressed summary into dilated stretch or pause enacting hyper-vigilant shock', 'From prolepsis back into a frame narrative told forty years later', 'From external focalisation into distant panoramic summary'], a: 1, e: 'Compressing seven quiet years into one sentence is summary; expanding three seconds across detailed sensory perception is stretch/dilation.' },
        { q: 'How does enclosing a story inside a frame narrative (as in Mary Shelley’s "Frankenstein" or Emily Brontë’s "Wuthering Heights" [Example texts]) shape literary meaning?', o: ['It guarantees every embedded speaker is completely objective and reliable', 'It eliminates all analepsis and forces strict chronological order', 'It foregrounds mediation, hearsay, historical distance and competing versions of truth', 'It converts prose fiction into a stage play with no narrator'], a: 2, e: 'Frame narratives filter inner testimony through outer witnesses, making memory, reliability and mediated truth central thematic concerns.' }
      ]
    },
    world: {
      title: '5.3 Setting, foils & evolving symbols',
      words: [
        ['Liminal space', 'threshold locations like doorways, bridges or coastlines staging transition or hesitation'],
        ['Pathetic fallacy', 'attributing human temperament to weather or landscape, such as a brooding estuary'],
        ['Ironic environmental contrast', 'serene or indifferent surroundings paired with distress to intensify human isolation'],
        ['Foil character', 'character placed in structural parallel whose contrasting traits illuminate another figure'],
        ['Motif vs Symbol', 'recurring image or phrase versus a concrete object condensing complex shifting ideas'],
        ['Evolving symbol', 'symbol whose meaning mutates, fractures or turns ironic under contextual pressure']
      ],
      qs: [
        { q: 'In the Jonas and Eli extract, how does the father’s brass compass function as an evolving symbol rather than a static equation?', o: ['It consistently equals family love from beginning to end with no change', 'It mutates from disciplined heritage ("glass shone like ice") into a compromised relic spinning wildly near the border’s iron barricade', 'It proves that Eli was wrong to rely on sensory intuition at the checkpoint', 'It acts purely as a background weather detail illustrating pathetic fallacy'], a: 1, e: 'Top-band IB symbol analysis traces mutation under pressure: geopolitical iron disables Jonas’s inherited compass, inverting the brothers’ foil contrast.' },
        { q: 'Why does IB prose analysis advise testing for "ironic environmental contrast" alongside pathetic fallacy?', o: ['Because weather in literature must always mirror a character’s sadness', 'Because serene sunlight or cheerful surroundings can sharpen isolation or exposure rather than signal hope', 'Because setting should only be summarised in the introduction as background', 'Because pathetic fallacy is forbidden in modern prose fiction'], a: 1, e: 'Avoid flat assumptions like "light = hope"; indifferent or bright landscapes frequently heighten a focaliser’s vulnerability and alienation.' }
      ]
    },
    nonfic: {
      title: '5.4 Literary non-fiction & its arc',
      words: [
        ['Personal essay', 'exploratory, associative prose weighing lived detail outward (Montaigne’s "essayer", to try)'],
        ['Memoir vs Autobiography', 'selective, thematic interrogation of memory versus broad chronological life-span account'],
        ['Observer’s gaze', 'who holds the pen and frames place or people in travel writing and reportage'],
        ['Anchoring anecdote', 'brief vivid real-life scene grounding wider cultural or philosophical reflection'],
        ['Structural turn (Prose volta)', 'pivotal paragraph shifting an essay from nostalgia or reportage into sharp critique'],
        ['A-E-T-R', 'non-fiction arc: Concrete Anecdote, Lyrical Expansion, Structural Turn, Open Resonance']
      ],
      qs: [
        { q: 'In the salt-flats travelogue ("armed with three guidebooks… By noon, however… my notebooks felt heavier than his iron spade"), what achieves the decisive shift in tone and power?', o: ['A closing summary stating that travel writing is always more relatable because it is true', 'Self-ironising military diction ("armed"), the structural turn ("By noon, however"), and the local worker’s vocal agency', 'Deleting all sensory imagery so the passage reads like a neutral encyclopaedia entry', 'Opening with an abstract thesis instead of a grounded physical encounter'], a: 1, e: 'The travel writer mocks their own extractive tourist gaze, pivots sharply at "By noon, however", and turns physical weight into ethical self-critique.' },
        { q: 'Which distinction accurately separates a memoir from an autobiography in IB Literary Non-Fiction?', o: ['Memoir invents fictional characters while autobiography uses only verified photographs', 'Memoir is selective and thematic, openly interrogating how memory works; autobiography traces a broader chronological life arc', 'Memoir always avoids first-person pronouns while autobiography uses free indirect discourse', 'Autobiography is strictly for speeches whereas memoir is strictly for travel writing'], a: 1, e: 'Memoir focuses selectively on a specific period, relationship or wound and foregrounds memory’s craft, unlike comprehensive chronological autobiography.' }
      ]
    },
    rhetoric: {
      title: '5.5 Persona, rhetoric, syntax & truth',
      words: [
        ['Experiencing vs Retrospective I', 'immersed younger self inside the past versus older narrating persona armed with hindsight'],
        ['Ethos, Pathos, Logos', 'credibility deepened by candour, emotion sharpened by restraint, and reasoned architecture'],
        ['Parataxis', 'side-by-side equal clauses without subordination creating shock, clarity or stoic restraint'],
        ['Hypotaxis', 'nested subordinate clauses ("although", "because") enacting nuance, hesitation or qualification'],
        ['Anaphora and Antithesis', 'repeated clause openings building momentum, and balanced parallel opposites crystallising conflict'],
        ['Epistemic hedging', 'markers like "perhaps" or "as I remember it" interrogating memory while building candid ethos']
      ],
      qs: [
        { q: 'In the unseen speech closing with "Action is expensive; neglect is terminal.", which pairing of syntactic architecture and rhetorical scheme produces the stark climax?', o: ['Hypotaxis and epistrophe', 'Parataxis and antithesis', 'Direct interior monologue and pathetic fallacy', 'Temporal ellipsis and prolepsis'], a: 1, e: 'Stripping away earlier hypotactic subordination into two equal parallel clauses (parataxis) with balanced opposites (antithesis) creates unanswerable urgency.' },
        { q: 'In the kitchen-table memoir ("Memory enlarges what fear measured… terror has its own accurate geometry"), how does admitting factual distortion affect the writer’s ethos?', o: ['It ruins the writer’s authority and proves the memoir cannot be studied as literature', 'It strengthens candid ethos while asserting through metaphor that subjective emotional perception holds its own truth', 'It eliminates the gap between the experiencing child and the retrospective adult', 'It proves that parataxis is simpler and less mature than hypotaxis'], a: 1, e: 'Openly interrogating memory’s limits builds ethical honesty (ethos) while validating the child’s lived emotional scale through precise figurative craft.' }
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
