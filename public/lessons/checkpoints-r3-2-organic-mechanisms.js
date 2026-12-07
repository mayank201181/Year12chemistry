/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Pair to Poor",
    "words": [
      [
        "Curly full-arrow",
        "Double-headed arrow showing an electron pair moving from lone pair or bond to δ⁺/⁺"
      ],
      [
        "Fish-hook half-arrow",
        "Single-headed arrow showing movement of one unpaired electron during homolytic fission"
      ],
      [
        "Pair to Poor",
        "Golden rule: curly arrows always start on electron pairs, never on positive charges"
      ],
      [
        "Leaving-group rate trend [HL]",
        "Hydrolysis speed runs R−I > R−Br > R−Cl > R−F as C−I is weakest"
      ],
      [
        "SN2 vs SN1 [HL]",
        "SN2 is one concerted step with inversion; SN1 is two steps via planar carbocation"
      ]
    ],
    "qs": [
      {
        "q": "Which direction MUST a full double-headed curly arrow point in an organic mechanism?",
        "o": [
          "From a δ⁺ carbon atom toward a negative hydroxide ion",
          "From an electron pair (lone pair or bond) toward an electron-deficient atom",
          "From a free radical toward a UV photon",
          "From a proton toward a neutral alkane C−H bond"
        ],
        "a": 1,
        "e": "Pair to Poor: every full curly arrow tracks two electrons moving from a lone pair, negative charge, or bond toward a δ⁺ or ⁺ atom."
      },
      {
        "q": "Which halogenoalkane hydrolyses fastest with NaOH(aq), and why?",
        "o": [
          "Fluoroalkanes (R−F) because C−F is the most polar bond",
          "Chloroalkanes (R−Cl) because Cl is in Period 3",
          "Iodoalkanes (R−I) because the C−I bond enthalpy is weakest",
          "All four hydrolyse at identical rates because OH⁻ is unchanged"
        ],
        "a": 2,
        "e": "C−X bond enthalpy controls the rate: weak C−I (228 kJ mol⁻¹) cleaves fastest, whereas strong C−F (492 kJ mol⁻¹) is slowest."
      }
    ]
  },
  "radicals": {
    "title": "R3.3 Free-radical substitution",
    "words": [
      [
        "Homolytic fission",
        "Equal bond split giving one electron to each atom, forming neutral free radicals"
      ],
      [
        "Free radical",
        "Electrically neutral reactive species containing an unpaired electron, shown by a dot"
      ],
      [
        "Initiation (0 → 2)",
        "UV light splits a weak halogen bond homolytically to create two free radicals"
      ],
      [
        "Propagation (1 → 1)",
        "Self-sustaining chain steps consuming reactants while regenerating the halogen radical"
      ],
      [
        "Termination (2 → 0)",
        "Two free radicals collide and pair electrons to form a stable bond, ending chains"
      ]
    ],
    "qs": [
      {
        "q": "What are the correct propagation steps for monochlorination of methane (CH₄ + Cl₂) in UV light?",
        "o": [
          "CH₄ + Cl• → CH₃Cl + H•, then H• + Cl₂ → HCl + Cl•",
          "CH₄ + Cl• → •CH₃ + HCl, then •CH₃ + Cl₂ → CH₃Cl + Cl•",
          "Cl₂ → 2 Cl•, then •CH₃ + •CH₃ → C₂H₆",
          "CH₄ + Cl₂ → CH₃⁺ + Cl⁻ + HCl"
        ],
        "a": 1,
        "e": "Cl• abstracts H to make HCl and •CH₃ (exothermic −17 kJ mol⁻¹, never H•!), then •CH₃ reacts with Cl₂ to regenerate Cl•."
      },
      {
        "q": "How does orange-brown bromine distinguish an alkene from an alkane in the dark?",
        "o": [
          "Both decolourize rapidly in the dark with misty HBr fumes",
          "The alkane decolourizes rapidly in the dark while the alkene stays orange-brown",
          "The alkene decolourizes rapidly in the dark while the alkane stays orange-brown",
          "Neither reacts in the dark or under UV light"
        ],
        "a": 2,
        "e": "Alkenes undergo rapid electrophilic addition in the dark; alkanes require UV light for slow free-radical substitution producing HBr."
      }
    ]
  },
  "nucleo": {
    "title": "R3.4 Nucleophiles, electrophiles & alkenes",
    "words": [
      [
        "Heterolytic fission",
        "Unequal bond split sending both shared electrons onto one atom, forming ions"
      ],
      [
        "Nucleophile",
        "Electron-rich species donating an electron pair to an electron-deficient atom (HL Lewis base)"
      ],
      [
        "Electrophile",
        "Electron-deficient species accepting an electron pair from a bond or lone pair"
      ],
      [
        "Electrophilic addition",
        "Alkene π bond breaks to add a reagent into one product (100% atom economy)"
      ],
      [
        "Induced dipole",
        "Alkene π cloud repels Br₂ electrons, creating temporary Brδ⁺−Brδ⁻ for electrophilic attack"
      ]
    ],
    "qs": [
      {
        "q": "How are NH₃, NO₂⁺, and BF₃ correctly classified by electronic behaviour?",
        "o": [
          "NH₃ is an electrophile; NO₂⁺ and BF₃ are nucleophiles",
          "NH₃ is a nucleophile; NO₂⁺ and BF₃ are electrophiles",
          "All three are nucleophiles because each contains non-metal atoms",
          "All three are free radicals with unpaired electrons"
        ],
        "a": 1,
        "e": "NH₃ has a lone pair (nucleophile / Lewis base); NO₂⁺ has a positive charge and BF₃ has only 6 valence electrons (electrophiles / Lewis acids)."
      },
      {
        "q": "What are the industrial conditions for hydrating ethene with steam to form ethanol?",
        "o": [
          "Ni catalyst at 150 °C and 1 atm",
          "UV light at room temperature in the dark",
          "H₃PO₄ catalyst at 300 °C and 60–70 atm",
          "Warm aqueous NaOH heated under reflux"
        ],
        "a": 2,
        "e": "Industrial hydration reacts ethene with steam H₂O(g) over an H₃PO₄ catalyst at 300 °C and 60–70 atm with 100% atom economy."
      }
    ]
  },
  "substitution": {
    "title": "R3.4 [HL] SN1 vs SN2 mechanisms",
    "words": [
      [
        "SN2 mechanism [HL]",
        "One-step bimolecular substitution on 1° RX: rate = k[RX][Nu⁻], 5-coordinate transition state"
      ],
      [
        "SN1 mechanism [HL]",
        "Two-step unimolecular substitution on 3° RX: rate = k[RX], planar carbocation intermediate"
      ],
      [
        "Walden inversion [HL]",
        "Complete 3D umbrella flip of configuration caused by 180° SN2 backside attack"
      ],
      [
        "Racemic mixture [HL]",
        "Optically inactive 50:50 enantiomer mix from equal attack on planar SN1 carbocation"
      ],
      [
        "Polar aprotic solvent [HL]",
        "Solvent without O−H/N−H bonds like propanone or DMSO, keeping SN2 nucleophiles reactive"
      ]
    ],
    "qs": [
      {
        "q": "Tertiary 2-chloro-2-methylpropane hydrolyses via SN1. If [RX] is tripled and [OH⁻] is quadrupled, by what factor does the initial rate increase?",
        "o": [
          "Factor of 12 (3 × 4)",
          "Factor of 4 (depends only on [OH⁻])",
          "Factor of 3 (rate = k[RX], zero order in OH⁻)",
          "Factor of 1 (rate does not change)"
        ],
        "a": 2,
        "e": "For SN1, rate = k[(CH₃)₃CCl] is first order in RX and zero order in OH⁻, so tripling [RX] multiplies the rate by 3."
      },
      {
        "q": "Which combination accurately describes an SN2 hydrolysis of a chiral primary halogenoalkane?",
        "o": [
          "Two steps, planar carbocation intermediate, 50:50 racemic product, polar protic solvent",
          "One concerted step, bracketed 5-coordinate transition state, Walden inversion, polar aprotic solvent",
          "Two steps, bracketed 5-coordinate intermediate, Walden inversion, polar protic solvent",
          "One step, rate = k[RX], racemic product, polar aprotic solvent"
        ],
        "a": 1,
        "e": "SN2 is a single concerted bimolecular step via [HO···C···X]⁻ causing 100% Walden inversion, favoured by polar aprotic solvents."
      }
    ]
  },
  "markbenz": {
    "title": "R3.4 [HL] Markovnikov & benzene nitration",
    "words": [
      [
        "Markovnikov's rule [HL]",
        "In HX addition, hydrogen bonds to the C=C carbon already holding more hydrogens"
      ],
      [
        "Positive inductive effect (+I) [HL]",
        "Alkyl groups push electron density through σ bonds, stabilizing 3° > 2° > 1° carbocations"
      ],
      [
        "Nitronium ion (NO₂⁺) [HL]",
        "Electrophile generated by conc. HNO₃ and conc. H₂SO₄ at 50 °C for benzene nitration"
      ],
      [
        "Arenium ion [HL]",
        "Delocalized benzene intermediate drawn as a 5-carbon broken horseshoe facing the sp³ carbon"
      ],
      [
        "Resonance stability [HL]",
        "Benzene's ~150 kJ mol⁻¹ delocalization energy favours substitution over ring-breaking addition"
      ]
    ],
    "qs": [
      {
        "q": "What is the major product when 2-methylbut-2-ene, (CH₃)₂C=CHCH₃, reacts with HCl, and why?",
        "o": [
          "2-chloro-3-methylbutane via a primary carbocation",
          "2-chloro-2-methylbutane via the more stable tertiary (3°) carbocation",
          "1-chloro-2-methylbutane via free-radical substitution",
          "2-chloro-3-methylbutane via a secondary carbocation"
        ],
        "a": 1,
        "e": "H⁺ adds to C-3 (holding 1 H) to form a 3° carbocation stabilized by three +I alkyl groups, then Cl⁻ attacks C-2."
      },
      {
        "q": "When generating NO₂⁺ from conc. HNO₃ and conc. H₂SO₄ at 50 °C, what role does HNO₃ play and why is temperature kept at 50 °C?",
        "o": [
          "HNO₃ acts as the stronger acid; 50 °C prevents benzene from freezing",
          "HNO₃ acts as a catalyst; 50 °C stops phenylamine forming",
          "HNO₃ acts as a Brønsted–Lowry base; 50 °C prevents further nitration to 1,3-dinitrobenzene",
          "HNO₃ acts as a nucleophile; 50 °C converts substitution into addition"
        ],
        "a": 2,
        "e": "Conc. H₂SO₄ is the stronger acid and protonates HNO₃ (which acts as a base); keeping T ≈ 50 °C prevents dinitration."
      }
    ]
  },
  "synthesis": {
    "title": "R3.4 [HL] Organic synthesis & retrosynthesis",
    "words": [
      [
        "Retrosynthesis (⇒) [HL]",
        "Working backwards from target molecule to starting material via single functional-group steps"
      ],
      [
        "Distillation vs reflux [HL]",
        "Acidified dichromate with 1° alcohol: distil gives aldehyde; excess oxidant under reflux gives acid"
      ],
      [
        "NaBH₄ [HL]",
        "Mild hydride reducing agent in aqueous ethanol; reduces aldehydes and ketones only"
      ],
      [
        "LiAlH₄ [HL]",
        "Powerful hydride reagent in dry ether then H⁺(aq); reduces carboxylic acids, aldehydes, ketones"
      ],
      [
        "Two-stage aniline route [HL]",
        "Nitrobenzene reduction needs Sn/conc. HCl reflux first, then NaOH(aq) to liberate phenylamine"
      ]
    ],
    "qs": [
      {
        "q": "Which reagent and conditions directly reduce butanoic acid (CH₃CH₂CH₂COOH) to butan-1-ol?",
        "o": [
          "NaBH₄ in aqueous ethanol at room temperature",
          "LiAlH₄ dissolved in water under reflux",
          "LiAlH₄ in dry ether, followed by aqueous acid H⁺(aq) work-up",
          "Acidified K₂Cr₂O₇ heated under immediate distillation"
        ],
        "a": 2,
        "e": "NaBH₄ is too mild for carboxylic acids, and LiAlH₄ reacts violently with water, so dry ether followed by H⁺(aq) is mandatory."
      },
      {
        "q": "Why MUST aqueous NaOH be added after refluxing nitrobenzene with Sn and concentrated HCl?",
        "o": [
          "To oxidize unreacted benzene into nitrobenzene",
          "To deprotonate phenylammonium ions (C₆H₅NH₃⁺) and liberate free phenylamine (C₆H₅NH₂)",
          "To prevent explosive hydrolysis of tin metal",
          "To convert phenylamine into a carboxylic acid"
        ],
        "a": 1,
        "e": "Basic phenylamine is protonated to water-soluble C₆H₅NH₃⁺ in concentrated HCl; adding NaOH(aq) neutralizes it to free C₆H₅NH₂."
      }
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
