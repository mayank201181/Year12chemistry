/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Wrong Side of the Ester",
    "words": [
      [
        "Ester naming",
        "Alkyl group from alcohol (−O−R') first, alkanoate from acid (R−COO) second"
      ],
      [
        "Primary (1°) amine",
        "Amine with only one carbon atom bonded directly to nitrogen, R−NH₂"
      ],
      [
        "Index of Hydrogen Deficiency (IHD)",
        "Total number of rings plus π bonds; divalent oxygen is excluded"
      ],
      [
        "Enantiomers [HL]",
        "Non-superimposable mirror-image stereoisomers that fit chiral receptors differently"
      ],
      [
        "n + 1 splitting [HL]",
        "¹H NMR multiplet rule counting non-equivalent protons on adjacent carbons only"
      ]
    ],
    "qs": [
      {
        "q": "What is the correct IUPAC name of the ester CH₃CH₂COOCH₃?",
        "o": [
          "Propyl ethanoate",
          "Methyl propanoate",
          "Ethyl methanoate",
          "Propyl methanoate"
        ],
        "a": 1,
        "e": "Slice after C=O: −O−CH₃ (alcohol side) gives methyl first, and 3-carbon CH₃CH₂COO− (acid side) gives propanoate."
      },
      {
        "q": "How is the amine (CH₃)₃C−NH₂ classified in IB Chemistry?",
        "o": [
          "Tertiary (3°) amine because the carbon carries three methyl groups",
          "Secondary (2°) amine because nitrogen bonds to two hydrogen atoms",
          "Primary (1°) amine because only one carbon bonds directly to nitrogen",
          "Quaternary ammonium ion because four atoms surround carbon"
        ],
        "a": 2,
        "e": "Amines are classified by carbons bonded directly to nitrogen; here N bonds to only one carbon, so it is a 1° amine."
      }
    ]
  },
  "groups": {
    "title": "S3.2 Homologous series & IUPAC naming",
    "words": [
      [
        "Homologous series",
        "Compound family sharing a general formula and functional group, stepping by −CH₂−"
      ],
      [
        "Skeletal formula",
        "Zig-zag carbon backbone omitting C−H hydrogens while keeping heteroatom hydrogens like −OH"
      ],
      [
        "Hydroxyl vs carboxyl",
        "Functional group names for alcohols (−OH) and carboxylic acids (−COOH)"
      ],
      [
        "α-carbon rule",
        "Classifies alcohols and halogenoalkanes 1°/2°/3° by carbons bonded to C−OH/C−X"
      ],
      [
        "Branching trend",
        "More spherical isomers have smaller surface area, weaker LDFs, and lower boiling points"
      ]
    ],
    "qs": [
      {
        "q": "Why does ethanol (CH₃CH₂OH, bp 78 °C) boil over 100 °C higher than its isomer methoxymethane (CH₃OCH₃, bp −24 °C)?",
        "o": [
          "Ethanol has a much larger relative molecular mass than methoxymethane",
          "Ethanol contains covalent C=O double bonds absent in methoxymethane",
          "Ethanol's hydroxyl (−OH) group forms strong intermolecular hydrogen bonds",
          "Methoxymethane is completely non-polar with zero dipole–dipole attractions"
        ],
        "a": 2,
        "e": "Both have M_r = 46 g mol⁻¹, but ethanol's −OH group forms strong hydrogen bonds whereas the ether only has weaker dipole and dispersion forces."
      },
      {
        "q": "Give the correct IUPAC name for CH₃CH(Br)CH(CH₂CH₃)CH₂CH₃.",
        "o": [
          "2-bromo-3-ethylpentane",
          "4-bromo-3-ethylpentane",
          "3-ethyl-2-bromopentane",
          "2-bromo-3-propylbutane"
        ],
        "a": 0,
        "e": "The longest chain has 5 carbons (pentane), numbering gives lower locants (2, 3) over (3, 4), and bromo precedes ethyl alphabetically."
      }
    ]
  },
  "isomers": {
    "title": "S3.2 Structural & stereoisomerism [HL]",
    "words": [
      [
        "Structural isomers",
        "Molecules sharing a molecular formula but having different atom connectivity"
      ],
      [
        "CIP priority rule [HL]",
        "Ranks each C=C carbon's groups by atomic number Z of directly bonded atoms"
      ],
      [
        "Chiral carbon (C∗) [HL]",
        "Tetrahedral sp³ carbon atom bonded to four different atoms or groups"
      ],
      [
        "Racemic mixture [HL]",
        "Equimolar 50:50 enantiomer mix that is optically inactive because rotations cancel"
      ],
      [
        "Diastereomers [HL]",
        "Non-mirror-image stereoisomers with different physical properties, separable by distillation"
      ]
    ],
    "qs": [
      {
        "q": "[HL] Under CIP priority rules on a C=C carbon, why does −OH outrank −CH₂CH₂CH₃?",
        "o": [
          "−OH has a larger total molar mass than a propyl chain",
          "Directly bonded oxygen (Z = 8) has a higher atomic number than carbon (Z = 6)",
          "−OH can form hydrogen bonds whereas alkyl chains cannot",
          "Shorter substituents always receive priority 1 over longer chains"
        ],
        "a": 1,
        "e": "CIP compares the atomic number (Z) of the first atom directly bonded to the C=C carbon first (O = 8 > C = 6), never total molar mass."
      },
      {
        "q": "[HL] How many total stereoisomers (E/Z and optical combined) exist for pent-3-en-2-ol, CH₃CH(OH)CH=CHCH₃?",
        "o": [
          "2",
          "3",
          "4",
          "6"
        ],
        "a": 2,
        "e": "Pent-3-en-2-ol has 1 E/Z double bond (m = 1) and 1 chiral carbon at C-2 (n = 1), giving 2^(1+1) = 4 stereoisomers."
      }
    ]
  },
  "ihdms": {
    "title": "S3.2 IHD & mass spectrometry [HL]",
    "words": [
      [
        "IHD formula",
        "(2C+2+N−H−X)/2, counting total rings plus π bonds (oxygen omitted)"
      ],
      [
        "Molecular ion peak (M⁺) [HL]",
        "Highest major m/z peak giving a compound's relative molecular mass M_r"
      ],
      [
        "Base peak [HL]",
        "Tallest peak at 100% intensity, formed by the most stable/abundant fragment ion"
      ],
      [
        "Fragment ion charge [HL]",
        "Every detected MS fragment is positively charged and must be written with +"
      ],
      [
        "Benzene ring IHD",
        "Contributes +4 to IHD: one ring plus three π bonds"
      ]
    ],
    "qs": [
      {
        "q": "Calculate the Index of Hydrogen Deficiency (IHD) of paracetamol, C₈H₉NO₂.",
        "o": [
          "3",
          "4",
          "5",
          "6"
        ],
        "a": 2,
        "e": "IHD = (2×8 + 2 + 1 − 9)/2 = 10/2 = 5 (one benzene ring = 4 plus one amide C=O = 1; oxygen is excluded)."
      },
      {
        "q": "[HL] Both butanone and butanal have M⁺ = 72. Which MS fragment pair uniquely confirms butanone (CH₃COCH₂CH₃)?",
        "o": [
          "Prominent m/z = 57 (C₂H₅CO⁺) and base peak m/z = 43 (CH₃CO⁺)",
          "Strong m/z = 44 (M − 28) and m/z = 29 (CHO⁺) with no 57",
          "A single peak at m/z = 77 (C₆H₅⁺) and loss of 18 (H₂O)",
          "Equal-height M and M+2 peaks at m/z = 72 and 74"
        ],
        "a": 0,
        "e": "Cleavage on either side of butanone's C=O gives C₂H₅CO⁺ (m/z = 57, loss 15) and CH₃CO⁺ (m/z = 43, loss 29)."
      }
    ]
  },
  "irspec": {
    "title": "S3.2 Infrared spectroscopy [HL]",
    "words": [
      [
        "IR selection rule [HL]",
        "A bond vibration absorbs IR only if it changes the molecule's dipole moment"
      ],
      [
        "Alcohol O−H band [HL]",
        "Strong, broad rounded trough at 3200–3600 cm⁻¹ caused by hydrogen bonding"
      ],
      [
        "Carboxylic acid O−H [HL]",
        "Very broad ragged trough at 2500–3000 cm⁻¹ overlapping the C−H stretch"
      ],
      [
        "Carbonyl C=O band [HL]",
        "Very strong, sharp spike at 1700–1750 cm⁻¹ in aldehydes, ketones, acids, esters"
      ],
      [
        "Fingerprint region [HL]",
        "Dense unique absorption pattern below 1500 cm⁻¹ matched against a reference library"
      ]
    ],
    "qs": [
      {
        "q": "[HL] Why are N₂ and O₂ IR-inactive while CO₂ and H₂O strongly absorb infrared radiation?",
        "o": [
          "N₂ and O₂ have triple or double bonds too strong to vibrate",
          "Homonuclear diatomics undergo no change in dipole moment during vibration",
          "CO₂ and H₂O only absorb inside the fingerprint region below 1500 cm⁻¹",
          "Only liquid compounds can absorb infrared photons"
        ],
        "a": 1,
        "e": "IR absorption requires a change in dipole moment during stretching or bending; symmetric homonuclear diatomics have zero dipole change."
      },
      {
        "q": "[HL] Compound X (C₃H₆O₂) shows sharp IR 1740 cm⁻¹, NO broad O−H above 2500 cm⁻¹, and MS peaks at 74, 59, and 43. What is X?",
        "o": [
          "Propanoic acid (CH₃CH₂COOH)",
          "Ethyl methanoate (HCOOCH₂CH₃)",
          "Methyl ethanoate (CH₃COOCH₃)",
          "Propan-1-ol (CH₃CH₂CH₂OH)"
        ],
        "a": 2,
        "e": "Sharp 1740 cm⁻¹ with no broad O−H proves an ester, and m/z = 43 (CH₃CO⁺, loss of 31 CH₃O•) uniquely identifies methyl ethanoate."
      }
    ]
  },
  "nmr": {
    "title": "S3.2 ¹H NMR & combined elucidation [HL]",
    "words": [
      [
        "TMS reference [HL]",
        "Si(CH₃)₄ sets δ = 0.0 ppm: 12 equivalent, strongly shielded, inert, volatile protons"
      ],
      [
        "D-D-L chemical shift [HL]",
        "Deshielded protons shift downfield to the left (higher δ in ppm)"
      ],
      [
        "Integration trace [HL]",
        "Area under each ¹H NMR signal gives the relative ratio of protons"
      ],
      [
        "Ethyl splitting motif [HL]",
        "3H triplet paired with a 2H quartet from −CH₂−CH₃ coupling"
      ],
      [
        "Isopropyl splitting motif [HL]",
        "6H doublet paired with a 1H septet from −CH(CH₃)₂ coupling"
      ]
    ],
    "qs": [
      {
        "q": "[HL] How does high-resolution ¹H NMR distinguish ethyl ethanoate (CH₃COOCH₂CH₃) from methyl propanoate (CH₃CH₂COOCH₃)?",
        "o": [
          "Ethyl ethanoate has 4 signals whereas methyl propanoate has only 2",
          "In ethyl ethanoate the 2H quartet (−O−CH₂−) sits at 4.1 ppm; in methyl propanoate the 3H singlet (−O−CH₃) sits at 3.7 ppm",
          "Only methyl propanoate shows a triplet and a quartet in its spectrum",
          "Ethyl ethanoate shows a broad carboxylic acid singlet near 11 ppm"
        ],
        "a": 1,
        "e": "Protons bonded to single-bonded ester oxygen (−O−R') appear downfield at 3.7–4.8 ppm: the 2H quartet (4.1 ppm) in ethyl ethanoate vs 3H singlet (3.7 ppm) in methyl propanoate."
      },
      {
        "q": "[HL] Why does 1,2-dichloroethane (ClCH₂−CH₂Cl) display only ONE singlet in its ¹H NMR spectrum?",
        "o": [
          "Chlorine atoms completely block spin–spin coupling across C−C bonds",
          "All four protons are chemically equivalent, and equivalent protons never split each other",
          "Each −CH₂− carbon carries zero hydrogen atoms on adjacent carbons",
          "Rapid proton exchange turns both −CH₂− signals into broad singlets"
        ],
        "a": 1,
        "e": "Due to molecular symmetry all four protons are in the same environment, and chemically equivalent protons never split each other."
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
