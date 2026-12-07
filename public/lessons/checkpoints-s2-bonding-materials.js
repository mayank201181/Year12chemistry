/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Structure 2 Overview",
    "words": [
      [
        "Electrostatic attraction",
        "Force between opposite electrical charges that underlies every type of chemical bond."
      ],
      [
        "Mobile ions",
        "Free-moving cations and anions carrying electric current in molten or aqueous salts."
      ],
      [
        "Intermolecular forces",
        "Attractions between discrete molecules, overcome during boiling without breaking covalent bonds."
      ],
      [
        "Bonding continuum",
        "Van Arkel–Ketelaar spectrum linking ionic, metallic, polar covalent, and covalent bonding."
      ]
    ],
    "qs": [
      {
        "q": "What carries electric current in molten sodium chloride, NaCl(l)?",
        "o": [
          "Delocalized free electrons",
          "Mobile Na⁺ and Cl⁻ ions",
          "Intact neutral NaCl molecules",
          "Shared covalent electron pairs"
        ],
        "a": 1,
        "e": "Molten and aqueous ionic compounds conduct via mobile ions, never free electrons."
      },
      {
        "q": "Which attractions are overcome when liquid water boils at 100 °C?",
        "o": [
          "Strong intramolecular O–H covalent bonds",
          "Electrostatic ionic lattice forces",
          "Intermolecular hydrogen bonds between H₂O molecules",
          "Metallic bonds between oxygen nuclei"
        ],
        "a": 2,
        "e": "Boiling liquid water overcomes intermolecular hydrogen bonds while keeping O–H covalent bonds intact."
      }
    ]
  },
  "ionic": {
    "title": "S2.1 & S2.3 Ionic & Metallic Lattices",
    "words": [
      [
        "Ionic bond",
        "Strong electrostatic attraction between oppositely charged ions in a giant 3D crystal lattice."
      ],
      [
        "Lattice enthalpy",
        "Energy needed to separate one mole of solid ionic compound into gaseous ions."
      ],
      [
        "Metallic bond",
        "Electrostatic attraction between positive metal cations and a sea of delocalized valence electrons."
      ],
      [
        "Malleability",
        "Ability of metals to deform as cation layers slide within the electron sea."
      ],
      [
        "d-electron delocalization [HL]",
        "Transition metals delocalize both 4s and unpaired 3d electrons, strengthening metallic bonding."
      ]
    ],
    "qs": [
      {
        "q": "Which order correctly ranks NaCl, NaF, and MgO from lowest to highest melting point?",
        "o": [
          "MgO < NaF < NaCl",
          "NaF < NaCl < MgO",
          "NaCl < MgO < NaF",
          "NaCl < NaF < MgO"
        ],
        "a": 3,
        "e": "MgO has +2/−2 ions (highest, 2852 °C); F⁻ is smaller than Cl⁻, so NaF (993 °C) beats NaCl (801 °C)."
      },
      {
        "q": "Why do ionic crystals shatter when struck with a hammer, whereas pure metals bend?",
        "o": [
          "Shifted ionic layers align like charges and repel; metallic bonding is non-directional",
          "Ionic solids contain weak London forces while metals contain covalent chains",
          "Metals have lower densities than every ionic salt",
          "Hammering transfers free electrons into ionic anions"
        ],
        "a": 0,
        "e": "Shifting an ionic plane aligns like charges causing repulsion and cleavage, whereas delocalized electrons cushion sliding metal planes."
      }
    ]
  },
  "vsepr": {
    "title": "S2.2 Covalent, VSEPR (2–4) & Polarity",
    "words": [
      [
        "Coordinate (dative) bond",
        "A covalent bond where both shared electrons originate from the same donor atom."
      ],
      [
        "Electron domain",
        "Any single, double, or triple bond, or any lone pair on the central atom."
      ],
      [
        "VSEPR theory",
        "Electron domains repel and arrange as far apart as possible in 3D space."
      ],
      [
        "Molecular geometry",
        "The 3D shape defined only by atom positions, ignoring lone-pair lobes when naming."
      ],
      [
        "Molecular polarity",
        "Requires polar bonds arranged asymmetrically so individual bond dipoles do not cancel."
      ]
    ],
    "qs": [
      {
        "q": "What are the electron domain geometry, molecular geometry, and bond angle of ammonia (NH₃)?",
        "o": [
          "Trigonal planar; trigonal planar; 120°",
          "Tetrahedral; trigonal pyramidal; 107°",
          "Tetrahedral; bent; 104.5°",
          "Trigonal pyramidal; tetrahedral; 109.5°"
        ],
        "a": 1,
        "e": "NH₃ has 4 domains (3 BP, 1 LP): tetrahedral electron geometry, trigonal pyramidal shape, compressed to 107°."
      },
      {
        "q": "Why is carbon dioxide (CO₂) non-polar even though each C=O bond is polar (Δχ = 0.8)?",
        "o": [
          "Carbon and oxygen have identical electronegativities",
          "CO₂ contains two lone pairs on carbon",
          "Its 180° linear geometry causes equal and opposite bond dipoles to cancel",
          "Double bonds cannot create bond dipoles"
        ],
        "a": 2,
        "e": "Linear 180° symmetry cancels both equal and opposite C=O dipoles, giving zero net dipole."
      }
    ]
  },
  "imfs": {
    "title": "S2.2 IMFs, Carbon Allotropes & TLC",
    "words": [
      [
        "London dispersion forces",
        "Temporary instantaneous-to-induced dipole attractions in all molecules, rising with electrons and surface area."
      ],
      [
        "Dipole–dipole attraction",
        "Electrostatic attraction between permanent δ⁺ and δ⁻ ends of neighbouring polar molecules."
      ],
      [
        "Hydrogen bonding",
        "Strong attraction between H bonded directly to F, O, or N and a lone pair."
      ],
      [
        "Buckminsterfullerene (C₆₀)",
        "Discrete 60-carbon molecular cages held by weak London forces, not a giant network."
      ],
      [
        "Retention factor (R_f)",
        "Distance travelled by a spot divided by solvent-front distance, always between 0 and 1."
      ]
    ],
    "qs": [
      {
        "q": "At similar molar mass (~58–60 g mol⁻¹), why does propan-1-ol (97 °C) boil much higher than propanal (49 °C) and butane (−1 °C)?",
        "o": [
          "Propan-1-ol has strong intramolecular C–C bonds",
          "Propan-1-ol forms intermolecular hydrogen bonds via its −OH group",
          "Butane has no London dispersion forces at all",
          "Propanal forms ionic lattices in the liquid state"
        ],
        "a": 1,
        "e": "With similar London forces, butane has LDF only, propanal adds dipole–dipole, and propan-1-ol adds strong hydrogen bonding."
      },
      {
        "q": "Why does graphite conduct electricity parallel to its layers while diamond is an insulator?",
        "o": [
          "Graphite contains mobile carbon cations between layers",
          "Diamond forms discrete C₆₀ molecules with weak LDF",
          "Each C in graphite bonds to 3 C leaving 1 delocalized electron; diamond bonds to 4",
          "Graphite has stronger covalent bonds than diamond"
        ],
        "a": 2,
        "e": "Each carbon in graphite bonds to 3 others with 1 delocalized electron per carbon; diamond uses all 4 valence electrons in localized bonds."
      }
    ]
  },
  "expanded": {
    "title": "S2.2 [HL] Expanded Octets & Formal Charge",
    "words": [
      [
        "Expanded octet [HL]",
        "Period 3+ atoms accommodating 10 or 12 valence electrons across 5 or 6 domains."
      ],
      [
        "Equatorial site [HL]",
        "The 120° waist of a trigonal bipyramid, preferred by lone pairs (only two 90° neighbours)."
      ],
      [
        "Square planar [HL]",
        "6-domain 4:2 shape (90°) with trans 180° lone pairs, making XeF₄ non-polar."
      ],
      [
        "Formal charge [HL]",
        "V − N − ½B; preferred Lewis structures minimize formal charge magnitudes on atoms."
      ]
    ],
    "qs": [
      {
        "q": "[HL] Where do lone pairs sit in 5-domain SF₄ (4 BP, 1 LP), and what is its molecular geometry?",
        "o": [
          "Axial; trigonal pyramidal",
          "Equatorial; seesaw",
          "Axial; square planar",
          "Equatorial; T-shaped"
        ],
        "a": 1,
        "e": "In 5 domains, lone pairs always take spacious equatorial sites (only two 90° neighbours), giving SF₄ a seesaw shape."
      },
      {
        "q": "[HL] Between N₂O Structure A (:N≡N−O:, FCs 0, +1, −1) and Structure B (:N=N=O:, FCs −1, +1, 0), which is preferred?",
        "o": [
          "Structure B, because terminal N is less electronegative",
          "Both are equally unstable because their formal charges sum to zero",
          "Structure A, because −1 sits on the more electronegative oxygen (χ = 3.4)",
          "Structure B, because double bonds are shorter than triple bonds"
        ],
        "a": 2,
        "e": "Both have charges (−1, +1, 0), so Structure A wins by placing the −1 formal charge on oxygen (χ = 3.4 > N 3.0)."
      }
    ]
  },
  "resonance": {
    "title": "S2.2 [HL] Resonance, Ozone & Hybridization",
    "words": [
      [
        "Resonance hybrid [HL]",
        "One permanent delocalized structure with equal intermediate bonds, never flipping between forms."
      ],
      [
        "Bond order [HL]",
        "Total shared electron pairs divided by equivalent positions (CO₃²⁻ 1.33, O₃ 1.5)."
      ],
      [
        "Sigma (σ) bond [HL]",
        "Head-on orbital overlap along the internuclear axis, allowing free bond rotation."
      ],
      [
        "Pi (π) bond [HL]",
        "Sideways overlap of parallel unhybridized p orbitals above and below the axis, restricting rotation."
      ],
      [
        "Hybridization [HL]",
        "Mixing s and p orbitals to match electron domains: 4 sp³, 3 sp², 2 sp."
      ]
    ],
    "qs": [
      {
        "q": "[HL] Why does ozone (O₃) absorb lower-energy, longer-wavelength UV-B (<330 nm) than oxygen (O₂, <242 nm)?",
        "o": [
          "O₃ has weaker delocalized bonds (BO 1.5) than O₂ double bonds (BO 2.0)",
          "O₃ has stronger triple bonds than O₂",
          "O₂ contains ionic bonds while O₃ is metallic",
          "O₃ absorbs radiation only in the infrared region"
        ],
        "a": 0,
        "e": "Delocalization gives O₃ weaker 1.5-order bonds (~364 kJ mol⁻¹) than O₂ double bonds (498 kJ mol⁻¹), requiring lower-energy longer-λ UV-B."
      },
      {
        "q": "[HL] How many σ and π bonds are in acrylonitrile (CH₂=CH−C≡N), and what are its carbon hybridizations left to right?",
        "o": [
          "3 σ, 3 π; sp³, sp², sp",
          "6 σ, 2 π; sp², sp², sp²",
          "5 σ, 3 π; sp³, sp², sp",
          "6 σ, 3 π; sp², sp², sp"
        ],
        "a": 3,
        "e": "Counting all 3 C−H bonds plus C=C, C−C, and C≡N gives 6 σ and 3 π bonds; domains (3, 3, 2) give sp², sp², sp."
      }
    ]
  },
  "materials": {
    "title": "S2.4 Bonding Triangle, Alloys & Polymers",
    "words": [
      [
        "Van Arkel–Ketelaar triangle",
        "Continuum map plotting average electronegativity (χ_avg) against electronegativity difference (Δχ)."
      ],
      [
        "Alloy",
        "Homogeneous mixture of a metal with foreign atoms that distort layers and block slip."
      ],
      [
        "Addition polymerization",
        "Alkene C=C bonds open end-to-end with 100% atom economy and no by-product."
      ],
      [
        "Condensation polymerization [HL]",
        "Bifunctional monomers eliminate H₂O or HCl to form ester (−COO−) or amide (−CONH−) links."
      ],
      [
        "Hydrolysis [HL]",
        "Adding water back to cleave polar ester or amide linkages and regenerate monomers."
      ]
    ],
    "qs": [
      {
        "q": "Using χ_Al = 1.6 and χ_Cl = 3.2, where does AlCl₃ sit on the Van Arkel–Ketelaar triangle?",
        "o": [
          "Pure metallic (χ_avg = 1.6, Δχ = 0)",
          "Pure ionic (χ_avg = 2.4, Δχ = 3.2)",
          "Polar covalent (χ_avg = 2.4, Δχ = 1.6)",
          "Pure non-polar covalent (χ_avg = 3.2, Δχ = 0)"
        ],
        "a": 2,
        "e": "χ_avg = (1.6 + 3.2)/2 = 2.4 and Δχ = 3.2 − 1.6 = 1.6 (<1.8), placing AlCl₃ in the polar covalent region."
      },
      {
        "q": "[HL] Why are condensation polymers like PET and nylon-6,6 chemically recyclable, unlike addition poly(ethene)?",
        "o": [
          "Condensation polymers have stronger non-polar C−C chains",
          "Their polar ester (−COO−) and amide (−CONH−) links can be cleaved by hydrolysis (+H₂O)",
          "Addition polymers eliminate water during formation",
          "Condensation polymers are held together only by ionic bonds"
        ],
        "a": 1,
        "e": "Polar ester and amide bonds undergo hydrolysis with water to recover monomers, whereas inert C−C backbones resist breakdown."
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
