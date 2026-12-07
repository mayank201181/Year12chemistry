/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Divide by a Thousand",
    "words": [
      [
        "System vs surroundings",
        "Reacting chemical bonds versus the solution, cup, and thermometer"
      ],
      [
        "Exothermic (ΔH < 0)",
        "Heat flows out of the system, warming the surroundings"
      ],
      [
        "Combustion Hess cycle",
        "Arrows point down to CO₂ and H₂O: reactants minus products"
      ],
      [
        "J to kJ unit trap [HL]",
        "Divide ΔS (J K⁻¹ mol⁻¹) by 1000 before computing ΔG"
      ]
    ],
    "qs": [
      {
        "q": "When 4.00 g of solid NaOH dissolves in 100 cm³ of water, the thermometer rises from 22.0 °C to 32.5 °C. What is the sign of ΔH?",
        "o": [
          "Positive, because the NaOH gained energy from the thermometer",
          "Negative, because heat flowed from the system into the surroundings",
          "Zero, because dissolving is only a physical process",
          "Positive, because ΔT is positive"
        ],
        "a": 1,
        "e": "The thermometer measures the surroundings (water); warming water means the chemical system lost heat (exothermic, ΔH < 0)."
      },
      {
        "q": "For limestone decomposition, ΔH⊖ = +178 kJ mol⁻¹ and ΔS⊖ = +161 J K⁻¹ mol⁻¹ at 298 K. What is ΔG⊖?",
        "o": [
          "−47,800 kJ mol⁻¹",
          "−130 kJ mol⁻¹",
          "+130 kJ mol⁻¹",
          "+226 kJ mol⁻¹"
        ],
        "a": 2,
        "e": "Divide ΔS by 1000 first (+0.161 kJ K⁻¹ mol⁻¹): ΔG = +178 − (298 × 0.161) = +130 kJ mol⁻¹ (non-spontaneous)."
      }
    ]
  },
  "calorimetry": {
    "title": "R1.1 Enthalpy & calorimetry",
    "words": [
      [
        "Standard conditions (⊖)",
        "298 K, 100 kPa, and 1.00 mol dm⁻³ for solutions"
      ],
      [
        "Calorimetry (q = mcΔT)",
        "Heat transferred to water or solution using c = 4.18 J g⁻¹ K⁻¹"
      ],
      [
        "Molar ΔH (−q / n)",
        "Convert q to kJ, divide by limiting moles, reverse sign"
      ],
      [
        "Cooling-curve extrapolation",
        "Extend linear cooling region back to t_mix for true ΔT"
      ],
      [
        "ΔH_f⊖ of elements",
        "Strictly 0 kJ mol⁻¹ for elements in standard states"
      ]
    ],
    "qs": [
      {
        "q": "50.0 cm³ of 1.00 mol dm⁻³ HCl is mixed with 50.0 cm³ of 1.20 mol dm⁻³ NaOH (ΔT = +6.8 K). Which mass m and moles n give ΔH_neut?",
        "o": [
          "m = 100.0 g and n = 0.0500 mol (limiting HCl)",
          "m = 50.0 g and n = 0.0600 mol (excess NaOH)",
          "m = 100.0 g and n = 0.0600 mol (excess NaOH)",
          "m = 50.0 g and n = 0.0500 mol (limiting HCl)"
        ],
        "a": 0,
        "e": "Both 50.0 cm³ solutions warm up (m = 100.0 g), and HCl (0.0500 mol) is the limiting reactant forming 0.0500 mol H₂O."
      },
      {
        "q": "Why do you extrapolate the linear cooling curve back to the time of mixing (t_mix)?",
        "o": [
          "To correct for heat absorbed from the room before mixing",
          "To avoid converting q from joules to kilojoules",
          "To find the molar mass of the limiting reactant",
          "To obtain a larger, truer ΔT by correcting for heat lost during mixing"
        ],
        "a": 3,
        "e": "Heat leaks to the room during finite reaction time; back-extrapolation to t_mix recovers the theoretical maximum temperature T_max."
      }
    ]
  },
  "hess": {
    "title": "R1.2 Hess's Law & bond enthalpies",
    "words": [
      [
        "Hess's Law",
        "Total ΔH is independent of the route taken"
      ],
      [
        "Formation cycle (P − R)",
        "Arrows point up from elements: ΣΔH_f(products) − ΣΔH_f(reactants)"
      ],
      [
        "Combustion cycle (R − P)",
        "Arrows point down to CO₂ + H₂O: ΣΔH_c(reactants) − ΣΔH_c(products)"
      ],
      [
        "Average bond enthalpy",
        "Endothermic energy to break 1 mol gaseous covalent bonds"
      ],
      [
        "BENDO / MEXO",
        "Breaking bonds is endothermic (+); making bonds is exothermic (−)"
      ]
    ],
    "qs": [
      {
        "q": "Given ΔH_c⊖ (kJ mol⁻¹): C(s) = −394, H₂(g) = −286, C₂H₅OH(l) = −1367, calculate ΔH_f⊖ of liquid ethanol.",
        "o": [
          "+279 kJ mol⁻¹",
          "−279 kJ mol⁻¹",
          "−3013 kJ mol⁻¹",
          "−687 kJ mol⁻¹"
        ],
        "a": 1,
        "e": "Using ΣΔH_c(R) − ΣΔH_c(P): [2(−394) + 3(−286)] − (−1367) = −1646 + 1367 = −279 kJ mol⁻¹."
      },
      {
        "q": "Estimate ΔH for C₂H₄(g) + H₂(g) → C₂H₆(g) using C=C = 614, C−C = 346, C−H = 414, H−H = 436 kJ mol⁻¹.",
        "o": [
          "+124 kJ mol⁻¹",
          "−290 kJ mol⁻¹",
          "−124 kJ mol⁻¹",
          "+290 kJ mol⁻¹"
        ],
        "a": 2,
        "e": "Cancel 4 unchanged C−H bonds: broken = 614 + 436 = 1050; formed = 346 + 2(414) = 1174; ΔH = 1050 − 1174 = −124 kJ mol⁻¹."
      }
    ]
  },
  "fuels": {
    "title": "R1.3 Fuels, energy density & fuel cells",
    "words": [
      [
        "Complete combustion",
        "Excess oxygen yields CO₂, H₂O, and maximum heat output"
      ],
      [
        "Specific energy",
        "Energy released per unit mass: |ΔH_c| / M (kJ g⁻¹)"
      ],
      [
        "Energy density",
        "Energy released per unit volume: specific energy × density"
      ],
      [
        "Biofuels",
        "Plant-derived bioethanol or biodiesel; closer to carbon neutral"
      ],
      [
        "PEM fuel cell",
        "Converts H₂ + O₂ directly to electricity (~50–60% efficient)"
      ]
    ],
    "qs": [
      {
        "q": "Why does hydrogen dominate aerospace while liquid petrol dominates compact car fuel tanks?",
        "o": [
          "Hydrogen has higher specific energy (per mass), while liquid petrol has higher energy density (per volume)",
          "Hydrogen has higher energy density (per volume), while liquid petrol has higher specific energy (per mass)",
          "Hydrogen undergoes incomplete combustion to release more heat",
          "Liquid petrol has a higher H : C ratio than hydrogen gas"
        ],
        "a": 0,
        "e": "H₂ leads by mass (~142 kJ g⁻¹), whereas liquid hydrocarbons pack far more energy per unit volume."
      },
      {
        "q": "What is the cathode (reduction) half-equation in an acidic PEM hydrogen–oxygen fuel cell?",
        "o": [
          "H₂(g) → 2H⁺(aq) + 2e⁻",
          "2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻",
          "O₂(g) + 2e⁻ → O²⁻(aq)",
          "O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l)"
        ],
        "a": 3,
        "e": "At the acidic PEM cathode, oxygen is reduced with protons and electrons to form liquid water: O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l)."
      }
    ]
  },
  "bornhaber": {
    "title": "R1.2 Born–Haber, lattice & solution",
    "words": [
      [
        "IB lattice enthalpy [HL]",
        "Endothermic dissociation of 1 mol ionic solid into gaseous ions"
      ],
      [
        "Second electron affinity [HL]",
        "Always endothermic (+) due to repulsion between anion and electron"
      ],
      [
        "Covalent character [HL]",
        "Cation polarises large soft anion, making experimental ΔH_lat larger"
      ],
      [
        "Enthalpy of solution [HL]",
        "ΔH_sol⊖ = ΔH_lat⊖ + ΣΔH_hyd⊖, balancing lattice and hydration"
      ],
      [
        "Hydration enthalpy [HL]",
        "Exothermic ion–dipole attraction between gaseous ions and water"
      ]
    ],
    "qs": [
      {
        "q": "In a Born–Haber cycle for CaCl₂(s), how should you scale E(Cl−Cl) and EA₁(Cl)?",
        "o": [
          "Multiply both E(Cl−Cl) and EA₁(Cl) by 2",
          "Use 1 × E(Cl−Cl) and multiply EA₁(Cl) by 2",
          "Multiply E(Cl−Cl) by 2 and use 1 × EA₁(Cl)",
          "Use 1 × E(Cl−Cl) and 1 × EA₁(Cl)"
        ],
        "a": 1,
        "e": "Breaking 1 mol Cl−Cl already yields 2 mol Cl(g) atoms, whereas converting 2 Cl(g) to 2 Cl⁻(g) requires 2 × EA₁(Cl)."
      },
      {
        "q": "Why is the experimental (Born–Haber) ΔH_lat⊖ of AgI much larger than the theoretical pure-ionic value?",
        "o": [
          "Silver iodide contains two iodide ions per formula unit",
          "Iodide ions have a smaller ionic radius than chloride ions",
          "Ag⁺ polarises the large, soft I⁻ electron cloud, adding covalent character",
          "The second electron affinity of iodine is strongly exothermic"
        ],
        "a": 2,
        "e": "Polarisation of the large, soft I⁻ cloud by Ag⁺ introduces covalent character and extra bond strength beyond the pure ionic model."
      }
    ]
  },
  "entropy": {
    "title": "R1.4 Entropy & Gibbs free energy",
    "words": [
      [
        "Entropy (S) [HL]",
        "Dispersal of energy and matter in J K⁻¹ mol⁻¹"
      ],
      [
        "Element entropy [HL]",
        "S⊖ is always positive at 298 K; zero only at 0 K"
      ],
      [
        "Gas-mole rule (Δn_gas) [HL]",
        "More product gas moles strongly makes ΔS⊖ positive"
      ],
      [
        "Gibbs free energy [HL]",
        "ΔG⊖ = ΔH⊖ − TΔS⊖; negative means thermodynamically spontaneous"
      ],
      [
        "Crossover temperature [HL]",
        "Temperature T = ΔH / ΔS where ΔG equals zero"
      ]
    ],
    "qs": [
      {
        "q": "Which statement about standard entropy S⊖ and entropy change ΔS⊖ is correct?",
        "o": [
          "Elements have S⊖ > 0 at 298 K, and Δn_gas dominates the sign of ΔS⊖",
          "Elements in their standard states have S⊖ = 0 J K⁻¹ mol⁻¹ at 298 K",
          "Standard entropy is quoted in kJ K⁻¹ mol⁻¹, matching ΔH⊖",
          "Decreasing the moles of gas always makes ΔS⊖ positive"
        ],
        "a": 0,
        "e": "Only ΔH_f⊖ and ΔG_f⊖ are zero for elements; absolute entropy S⊖ is positive at 298 K, and Δn_gas dominates ΔS⊖."
      },
      {
        "q": "For CaCO₃(s) → CaO(s) + CO₂(g), ΔH⊖ = +178 kJ mol⁻¹ and ΔS⊖ = +161 J K⁻¹ mol⁻¹. What is the crossover temperature T?",
        "o": [
          "1.11 K",
          "298 K",
          "833 K",
          "1106 K (≈ 1110 K)"
        ],
        "a": 3,
        "e": "Convert ΔS to +0.161 kJ K⁻¹ mol⁻¹: T = 178 / 0.161 = 1105.6 K ≈ 1110 K (833 °C)."
      }
    ]
  },
  "spontaneity": {
    "title": "R1.4 Spontaneity, graphs & kinetics",
    "words": [
      [
        "Four spontaneity regimes [HL]",
        "Signs of ΔH and ΔS set always, never, low-T, or high-T"
      ],
      [
        "ΔG vs T gradient [HL]",
        "Slope equals −ΔS, so downward slope means ΔS > 0"
      ],
      [
        "Phase-change kink [HL]",
        "Boiling or melting jumps ΔH and ΔS, kinking the ΔG line"
      ],
      [
        "Kinetic stability [HL]",
        "Spontaneous reaction stays slow due to high activation energy E_a"
      ]
    ],
    "qs": [
      {
        "q": "On a graph of ΔG against T (K), what do a negative gradient and the x-intercept represent?",
        "o": [
          "Negative gradient means ΔS < 0; x-intercept is ΔH⊖",
          "Negative gradient means ΔS > 0; x-intercept is crossover temperature T = ΔH / ΔS",
          "Negative gradient means ΔH < 0; x-intercept is activation energy E_a",
          "Negative gradient means ΔS = 0; x-intercept is 298 K"
        ],
        "a": 1,
        "e": "Matching ΔG = ΔH − TΔS to y = c + mx gives gradient = −ΔS (so negative slope ⇒ ΔS > 0) and x-intercept = ΔH/ΔS."
      },
      {
        "q": "Diamond → graphite has ΔG⊖ = −2.9 kJ mol⁻¹ at 298 K, yet diamonds stay unchanged. Why?",
        "o": [
          "The reaction is non-spontaneous at 298 K",
          "Graphite has a higher enthalpy than diamond",
          "A very high activation energy (E_a) makes diamond kinetically stable",
          "The entropy change ΔS⊖ is strongly negative"
        ],
        "a": 2,
        "e": "ΔG < 0 measures thermodynamic feasibility, not speed; a huge activation energy keeps diamond kinetically stable."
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
