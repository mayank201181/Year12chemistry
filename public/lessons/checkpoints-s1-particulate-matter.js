/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "4s Leaves First",
    "words": [
      [
        "FIFO-4s rule",
        "4s fills before 3d and empties before 3d when forming cations"
      ],
      [
        "Melting plateau",
        "Flat temperature while supplied heat increases potential energy to break attractions"
      ],
      [
        "IB 2025 STP",
        "273 K and 100 kPa, giving molar gas volume 22.7 dm³ mol⁻¹"
      ],
      [
        "Convergence",
        "Hydrogen spectral lines crowd together at high frequency and short wavelength"
      ],
      [
        "Gaseous state (g)",
        "Mandatory state symbol in every IB ionization energy equation"
      ]
    ],
    "qs": [
      {
        "q": "What is the correct condensed electron configuration of an iron(II) ion, Fe²⁺ (Z = 26)?",
        "o": [
          "[Ar] 3d⁴ 4s²",
          "[Ar] 3d⁶",
          "[Ar] 3d⁵ 4s¹",
          "[Ar] 3d⁶ 4s²"
        ],
        "a": 1,
        "e": "Once 3d holds electrons, 4s sits higher in energy, so 4s² leaves first: Fe²⁺ is [Ar] 3d⁶."
      },
      {
        "q": "What is the molar volume of an ideal gas at IB FA2025 STP (273 K, 100 kPa)?",
        "o": [
          "22.4 dm³ mol⁻¹",
          "24.0 dm³ mol⁻¹",
          "22.7 dm³ mol⁻¹",
          "27.3 dm³ mol⁻¹"
        ],
        "a": 2,
        "e": "At IUPAC/IB standard pressure of 100 kPa and 273 K, V_m = 22.7 dm³ mol⁻¹ (22.4 is obsolete)."
      }
    ]
  },
  "matter": {
    "title": "S1.1 Matter, separation & heating curves",
    "words": [
      [
        "Pure substance",
        "Element or compound with fixed composition and sharp melting/boiling points"
      ],
      [
        "Homogeneous mixture",
        "Single uniform phase with no visible boundaries, like NaCl(aq) or air"
      ],
      [
        "Heterogeneous mixture",
        "Non-uniform mixture with visible phase boundaries, like sand in water"
      ],
      [
        "Kelvin scale",
        "Absolute temperature T(K) = t(°C) + 273.15, proportional to average kinetic energy"
      ],
      [
        "Heating plateau",
        "Constant temperature during phase change as heat raises potential energy"
      ]
    ],
    "qs": [
      {
        "q": "Which technique best separates a miscible mixture of ethanol (b.p. 78 °C) and water (b.p. 100 °C)?",
        "o": [
          "Filtration",
          "Paper chromatography",
          "Evaporation to dryness",
          "Fractional distillation"
        ],
        "a": 3,
        "e": "Fractional distillation separates miscible liquids with relatively close boiling points."
      },
      {
        "q": "Pure crushed ice is heated steadily at 100 kPa, yet its temperature stays flat at 0.0 °C while melting. Why?",
        "o": [
          "Thermal energy increases potential energy to overcome attractions while average KE stays constant",
          "The hotplate stops transferring thermal energy once ice reaches 0.0 °C",
          "Average kinetic energy decreases while potential energy decreases",
          "Temperature changes in kelvin only, not in degrees Celsius"
        ],
        "a": 0,
        "e": "Temperature tracks average kinetic energy; melting heat becomes potential energy breaking intermolecular attractions."
      }
    ]
  },
  "isotopes": {
    "title": "S1.2 Nuclear atom, isotopes & mass spec",
    "words": [
      [
        "Nuclear symbol",
        "ᴬ_Z X^q gives Z protons, A − Z neutrons, and Z − q electrons"
      ],
      [
        "Isotopes",
        "Atoms of the same element (same Z) with different neutron numbers"
      ],
      [
        "Relative atomic mass (A_r)",
        "Weighted average isotope mass relative to 1/12 of carbon-12; dimensionless"
      ],
      [
        "Mass spectrometer [HL]",
        "Ionizes atoms to X⁺ and separates ions by mass-to-charge ratio m/z"
      ],
      [
        "Molecular Cl₂ peaks [HL]",
        "m/z 70, 72, 74 in 9:6:1 ratio because two combos give 72"
      ]
    ],
    "qs": [
      {
        "q": "How many electrons are in an aluminium ion, Al³⁺ (Z = 13), and a sulfide ion, S²⁻ (Z = 16)?",
        "o": [
          "Al³⁺ has 16 electrons; S²⁻ has 14 electrons",
          "Al³⁺ has 10 electrons; S²⁻ has 18 electrons",
          "Al³⁺ has 13 electrons; S²⁻ has 16 electrons",
          "Al³⁺ has 10 electrons; S²⁻ has 14 electrons"
        ],
        "a": 1,
        "e": "Using e⁻ = Z − q: Al³⁺ has 13 − 3 = 10 electrons, and S²⁻ has 16 − (−2) = 18 electrons."
      },
      {
        "q": "Naturally occurring boron is 19.9% ¹⁰B and 80.1% ¹¹B. What is its relative atomic mass A_r (2 d.p.)?",
        "o": [
          "10.50",
          "10.20",
          "10.80",
          "10.90"
        ],
        "a": 2,
        "e": "A_r = (10 × 19.9 + 11 × 80.1) / 100 = (199.0 + 881.1) / 100 = 10.801 ≈ 10.80."
      }
    ]
  },
  "orbitals": {
    "title": "S1.3 Spectra & electron configurations",
    "words": [
      [
        "Line emission spectrum",
        "Discrete bright lines emitted as excited electrons fall between quantized levels"
      ],
      [
        "L-B-P = 1-2-3 = U-V-I",
        "Lyman to n=1 (UV), Balmer to n=2 (visible), Paschen to n=3 (IR)"
      ],
      [
        "Atomic orbital",
        "Probability region holding at most two electrons with opposite spins (Pauli)"
      ],
      [
        "Hund's rule",
        "Electrons fill degenerate orbitals singly with parallel spins before pairing"
      ],
      [
        "Cr & Cu exceptions",
        "Cr is [Ar] 3d⁵ 4s¹ and Cu is [Ar] 3d¹⁰ 4s¹"
      ]
    ],
    "qs": [
      {
        "q": "In hydrogen's visible Balmer series, how do n = 5 → 2 and n = 3 → 2 compare?",
        "o": [
          "5 → 2 emits higher frequency (blue); 3 → 2 emits longer wavelength (red)",
          "3 → 2 emits higher frequency (violet); 5 → 2 emits longer wavelength (red)",
          "Both emit the same frequency because both land on n = 2",
          "Spectral lines converge toward the red (long wavelength) end"
        ],
        "a": 0,
        "e": "5 → 2 has a larger ΔE so higher frequency (short λ); 3 → 2 has smaller ΔE so longer wavelength (656 nm red)."
      },
      {
        "q": "Which row gives the correct neutral configuration of Cu (Z = 29) and ion configuration of Fe³⁺ (Z = 26)?",
        "o": [
          "Cu = [Ar] 3d⁹ 4s²; Fe³⁺ = [Ar] 3d³ 4s²",
          "Cu = [Ar] 3d¹⁰ 4s¹; Fe³⁺ = [Ar] 3d³ 4s²",
          "Cu = [Ar] 3d⁹ 4s²; Fe³⁺ = [Ar] 3d⁵",
          "Cu = [Ar] 3d¹⁰ 4s¹; Fe³⁺ = [Ar] 3d⁵"
        ],
        "a": 3,
        "e": "Cu promotes one 4s electron for full 3d¹⁰; Fe³⁺ loses 4s² first then one 3d electron to give [Ar] 3d⁵."
      }
    ]
  },
  "ionization": {
    "title": "S1.3 Convergence & ionization energy",
    "words": [
      [
        "Lyman convergence limit [HL]",
        "Transition n = 1 → ∞ gives hydrogen's IE₁ = (hf N_A)/1000"
      ],
      [
        "First ionization energy [HL]",
        "Energy to remove 1 mol e⁻ from gaseous atoms: X(g) → X⁺(g) + e⁻"
      ],
      [
        "Be → B dip [HL]",
        "B outer electron enters higher-energy 2p sublevel, shielded by 2s²"
      ],
      [
        "N → O dip [HL]",
        "Paired electrons in one 2p orbital experience extra electron–electron repulsion"
      ],
      [
        "Successive IE jump [HL]",
        "First huge ratio jump shows removal from an inner shell; reveals group"
      ]
    ],
    "qs": [
      {
        "q": "[HL] Why is oxygen's first ionization energy (1314 kJ mol⁻¹) lower than nitrogen's (1402 kJ mol⁻¹)?",
        "o": [
          "Oxygen has fewer protons in its nucleus than nitrogen",
          "Oxygen's outermost electron enters the n = 3 main energy level",
          "Two paired electrons in one 2p orbital of oxygen create extra electron–electron repulsion",
          "Oxygen is a solid at standard conditions while nitrogen is a gas"
        ],
        "a": 2,
        "e": "IB mark schemes require citing extra electron–electron repulsion between paired electrons in one 2p orbital of O (2p⁴)."
      },
      {
        "q": "[HL] A Period 3 element X has successive IEs of 738, 1451, 7733, 10543 kJ mol⁻¹. Identify X.",
        "o": [
          "Sodium (Group 1)",
          "Magnesium (Group 2)",
          "Aluminium (Group 13)",
          "Silicon (Group 14)"
        ],
        "a": 1,
        "e": "The largest ratio jump (5.33×) lies between IE₂ and IE₃, indicating 2 valence electrons: Group 2, Period 3 = Mg."
      }
    ]
  },
  "moles": {
    "title": "S1.4 Moles, formulas & solutions",
    "words": [
      [
        "Avogadro constant (N_A)",
        "6.02 × 10²³ elementary particles per mole (N = n × N_A)"
      ],
      [
        "Empirical formula",
        "Simplest whole-number ratio of atoms of each element in a compound"
      ],
      [
        "Molecular formula",
        "Actual atom count in one molecule, scaled by k = M / M_emp"
      ],
      [
        "Molar concentration",
        "Moles of solute per dm³: c = n/V (1 dm³ = 1000 cm³)"
      ],
      [
        "Dilution (c₁V₁ = c₂V₂)",
        "Conserves solute moles; V₂ is total final volume, not water added"
      ]
    ],
    "qs": [
      {
        "q": "A compound has empirical formula CH₂O (M_emp = 30.03 g mol⁻¹) and molar mass 180.18 g mol⁻¹. What is its molecular formula?",
        "o": [
          "C₂H₄O₂",
          "C₃H₆O₃",
          "C₆H₁₂O₆",
          "C₁₂H₂₄O₁₂"
        ],
        "a": 2,
        "e": "k = 180.18 / 30.03 = 6, so multiply CH₂O by 6 to get C₆H₁₂O₆ (glucose)."
      },
      {
        "q": "What volume of distilled water must be added to dilute 25.0 cm³ of 2.00 mol dm⁻³ HCl to 0.500 mol dm⁻³?",
        "o": [
          "75.0 cm³",
          "100.0 cm³",
          "50.0 cm³",
          "125.0 cm³"
        ],
        "a": 0,
        "e": "c₁V₁ = c₂V₂ gives V₂ = (2.00 × 25.0) / 0.500 = 100.0 cm³ total; water added = 100.0 − 25.0 = 75.0 cm³."
      }
    ]
  },
  "gases": {
    "title": "S1.5 Ideal gases & real gas deviations",
    "words": [
      [
        "Avogadro's law",
        "Equal gas volumes at the same T and p hold equal molecule counts"
      ],
      [
        "Ideal gas equation",
        "pV = nRT (R = 8.31) using (Pa, m³, K) or (kPa, dm³, K)"
      ],
      [
        "PLIGHT conditions",
        "Real gases behave most ideally at low pressure and high temperature"
      ],
      [
        "Negative deviation (pV/nRT < 1)",
        "At low T or moderate p, intermolecular attractions lower wall pressure"
      ],
      [
        "Positive deviation (pV/nRT > 1)",
        "At very high pressure, finite particle volume reduces free compressibility"
      ]
    ],
    "qs": [
      {
        "q": "Which pair of pressure and volume units works directly with R = 8.31 J K⁻¹ mol⁻¹ in pV = nRT?",
        "o": [
          "kPa and cm³ (with T in °C)",
          "Pa and dm³ (with T in K)",
          "kPa and m³ (with T in K)",
          "kPa and dm³ (with T in K)"
        ],
        "a": 3,
        "e": "1 kPa × 1 dm³ = 10³ Pa × 10⁻³ m³ = 1 J, matching R = 8.31 J K⁻¹ mol⁻¹ with T in kelvin."
      },
      {
        "q": "Under which conditions do real gases like CO₂ and NH₃ deviate MOST from ideal gas behaviour?",
        "o": [
          "Low pressure and high temperature",
          "High pressure and low temperature",
          "Low pressure and low molar mass",
          "High temperature and zero intermolecular forces"
        ],
        "a": 1,
        "e": "High pressure makes finite particle volume significant (pV/nRT > 1), while low temperature magnifies attractions (pV/nRT < 1)."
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
