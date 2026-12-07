/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "T-Rex Controls K",
    "words": [
      [
        "Limiting reactant",
        "Reactant consumed first in moles, capping theoretical product yield"
      ],
      [
        "Catalyst on Maxwell–Boltzmann",
        "Leaves the curve unchanged and shifts vertical Ea left"
      ],
      [
        "Experimental rate orders [HL]",
        "Determined strictly from rate data, never balanced equation coefficients"
      ],
      [
        "T-Rex Controls K",
        "Only temperature changes the equilibrium constant Kc"
      ]
    ],
    "qs": [
      {
        "q": "Mixing 10.0 g of N₂ (M = 28.02) and 10.0 g of H₂ (M = 2.02) for N₂ + 3H₂ → 2NH₃ cannot yield 20.0 g of NH₃. Why?",
        "o": [
          "Hydrogen runs out first because it has the lower molar mass",
          "Nitrogen (0.357 mol) runs out first, leaving excess H₂ and capping NH₃ at 12.2 g",
          "Ammonia decomposes completely into N₂ and H₂ at all temperatures",
          "Balanced chemical equations conserve grams only, never moles"
        ],
        "a": 1,
        "e": "Equations count moles: 10.0 g N₂ is 0.357 mol while 10.0 g H₂ is 4.95 mol, so N₂ is limiting and caps NH₃ at 0.714 × 17.04 = 12.2 g."
      },
      {
        "q": "Which single change alters the numerical value of the equilibrium constant Kc?",
        "o": [
          "Injecting extra N₂ gas at constant temperature",
          "Adding an iron catalyst",
          "Increasing the temperature",
          "Compressing the gas container to half its volume"
        ],
        "a": 2,
        "e": "T-Rex Controls K: ONLY temperature changes Kc. Concentration, pressure, and catalysts leave Kc unchanged."
      }
    ]
  },
  "stoich": {
    "title": "R2.1 Stoichiometry, yield & titrations",
    "words": [
      [
        "M-D-S rule",
        "Convert to moles, divide by coefficient, smallest quotient is limiting"
      ],
      [
        "Percentage yield",
        "Experimental yield divided by theoretical yield, times 100%"
      ],
      [
        "Atom economy",
        "Total molar mass of desired product over all reactants, times 100%"
      ],
      [
        "IB STP molar volume",
        "22.7 dm³ mol⁻¹ for any ideal gas at 273 K, 100 kPa"
      ],
      [
        "Back-titration",
        "Subtract unreacted excess reagent from total added before using mole ratio"
      ]
    ],
    "qs": [
      {
        "q": "In Fe₂O₃ + 3CO → 2Fe + 3CO₂, 0.2000 mol Fe₂O₃ reacts with 0.5002 mol CO. Which reactant is limiting?",
        "o": [
          "CO, because 0.5002 / 3 = 0.1667 is smaller than 0.2000 / 1",
          "Fe₂O₃, because 0.2000 mol is smaller than 0.5002 mol",
          "Neither, because the reactants are in exact stoichiometric ratio",
          "Fe₂O₃, because it has the larger molar mass"
        ],
        "a": 0,
        "e": "Apply M-D-S: divide each mole value by its balanced coefficient. 0.5002 / 3 = 0.1667 < 0.2000 / 1, so CO is limiting."
      },
      {
        "q": "In a back-titration of 0.600 g impure limestone (CaCO₃ + 2HCl), 0.01250 mol HCl is added and 0.002250 mol excess HCl is titrated by NaOH. How many moles of HCl reacted with CaCO₃?",
        "o": [
          "0.01475 mol",
          "0.005125 mol",
          "0.002250 mol",
          "0.01025 mol"
        ],
        "a": 3,
        "e": "Subtract first: n_reacted(HCl) = n_total − n_excess = 0.01250 − 0.002250 = 0.01025 mol (then divide by 2 for CaCO₃)."
      }
    ]
  },
  "kinetics": {
    "title": "R2.2 Collision theory & Maxwell–Boltzmann",
    "words": [
      [
        "Rate of reaction",
        "Positive change in concentration per unit time (mol dm⁻³ s⁻¹)"
      ],
      [
        "F-E-O collision rule",
        "Frequency of collisions, kinetic energy ≥ Ea, and steric orientation"
      ],
      [
        "Maxwell–Boltzmann curve",
        "Starts at (0,0), peaks at Emp, approaches x-axis asymptotically"
      ],
      [
        "Temperature effect",
        "Shifts peak lower and right, sharply expanding tail past Ea"
      ],
      [
        "Catalyst pathway",
        "Alternative route with lower Ea; curve and ΔH stay unchanged"
      ]
    ],
    "qs": [
      {
        "q": "Excess Mg reacts with 50.0 cm³ of 1.00 M HCl (Exp 1) vs 25.0 cm³ of 2.00 M HCl (Exp 2) at 298 K. How do their H₂ volume–time curves compare?",
        "o": [
          "Exp 2 produces twice the final H₂ volume with the same initial slope",
          "Exp 2 has a steeper initial gradient and reaches the exact same final H₂ plateau earlier",
          "Exp 1 has a steeper initial gradient and reaches double the final H₂ volume",
          "Both curves have identical initial gradients and identical final volumes"
        ],
        "a": 1,
        "e": "Both runs contain 0.0500 mol limiting HCl (same final H₂ volume), but Exp 2 has double the initial [HCl], giving a steeper initial gradient."
      },
      {
        "q": "Why does raising temperature from 300 K to 310 K roughly double reaction rate despite only a 1.6% increase in molecular speed?",
        "o": [
          "Higher temperature lowers the activation energy Ea",
          "Higher temperature turns all collisions into head-on geometry",
          "A far larger fraction of particles in the high-energy tail now have E ≥ Ea",
          "The total area under the Maxwell–Boltzmann curve doubles"
        ],
        "a": 2,
        "e": "The dominant kinetic effect of temperature is the exponential expansion of the fraction of particles with kinetic energy E ≥ Ea."
      }
    ]
  },
  "ratelaws": {
    "title": "R2.2 Rate equations & mechanisms",
    "words": [
      [
        "Rate equation [HL]",
        "Experimental expression rate = k[A]^m[B]^n with overall order p = m + n"
      ],
      [
        "Rate constant k [HL]",
        "Independent of concentration; altered only by temperature or catalyst"
      ],
      [
        "First-order half-life [HL]",
        "Constant t₁/₂ = ln 2 / k on [A] vs t decay curve"
      ],
      [
        "Rate-determining step [HL]",
        "Slowest elementary step acting as the kinetic bottleneck"
      ],
      [
        "Intermediate vs catalyst [HL]",
        "Intermediate is made then consumed; catalyst is consumed then regenerated"
      ]
    ],
    "qs": [
      {
        "q": "For 2NO(g) + O₂(g) → 2NO₂(g), doubling [NO] quadruples the initial rate, and doubling [O₂] doubles the rate. What is the rate equation and units of k?",
        "o": [
          "rate = k[NO][O₂], units dm³ mol⁻¹ s⁻¹",
          "rate = k[NO]²[O₂], units s⁻¹",
          "rate = k[NO]²[O₂]², units dm⁹ mol⁻³ s⁻¹",
          "rate = k[NO]²[O₂], units dm⁶ mol⁻² s⁻¹"
        ],
        "a": 3,
        "e": "2nd order in NO and 1st order in O₂ gives overall order p = 3, with units mol^(1−3) dm^(9−3) s⁻¹ = dm⁶ mol⁻² s⁻¹."
      },
      {
        "q": "For 2NO₂ + F₂ → 2NO₂F, Step 1 (slow) is NO₂ + F₂ → NO₂F + F• and Step 2 (fast) is NO₂ + F• → NO₂F. What rate law matches this mechanism?",
        "o": [
          "rate = k[NO₂][F₂]",
          "rate = k[NO₂]²[F₂]",
          "rate = k[NO₂][F•]",
          "rate = k[NO₂F]²"
        ],
        "a": 0,
        "e": "When Step 1 is the slow rate-determining step, the rate law follows Step 1 directly: rate = k[NO₂][F₂]."
      }
    ]
  },
  "arrhenius": {
    "title": "R2.2 The Arrhenius equation",
    "words": [
      [
        "Arrhenius equation [HL]",
        "k = A e^(−Ea / RT) linking k exponentially to Kelvin temperature"
      ],
      [
        "Pre-exponential factor A [HL]",
        "Captures collision frequency and steric orientation probability"
      ],
      [
        "Arrhenius gradient [HL]",
        "Slope of ln k vs 1/T equals −Ea / R"
      ],
      [
        "Arrhenius y-intercept [HL]",
        "Vertical intercept of ln k vs 1/T equals ln A"
      ]
    ],
    "qs": [
      {
        "q": "An Arrhenius plot of ln k against 1/T (K⁻¹) has a gradient of −6500 K. Using R = 8.31 J K⁻¹ mol⁻¹, what is Ea in kJ mol⁻¹?",
        "o": [
          "0.0540 kJ mol⁻¹",
          "54.0 kJ mol⁻¹",
          "−54.0 kJ mol⁻¹",
          "782 kJ mol⁻¹"
        ],
        "a": 1,
        "e": "Gradient = −Ea / R, so Ea = −(−6500) × 8.31 = 54,015 J mol⁻¹ = 54.0 kJ mol⁻¹."
      },
      {
        "q": "How does adding a catalyst change an Arrhenius plot of ln k versus 1/T?",
        "o": [
          "It makes the downward slope steeper because Ea increases",
          "It flips the gradient from negative to positive",
          "It makes the downward slope gentler because Ea decreases",
          "It leaves both the gradient and all k values unchanged"
        ],
        "a": 2,
        "e": "Because slope = −Ea / R, lowering activation energy Ea with a catalyst produces a gentler downward line."
      }
    ]
  },
  "equilib": {
    "title": "R2.3 Equilibrium & Le Chatelier",
    "words": [
      [
        "Dynamic equilibrium",
        "Closed system with equal forward/reverse rates and constant macroscopic concentrations"
      ],
      [
        "Equilibrium constant Kc",
        "Product over reactant concentrations raised to coefficients; omit solids/liquids"
      ],
      [
        "Le Chatelier's Principle",
        "Disturbed equilibrium shifts to partially oppose the imposed change"
      ],
      [
        "T-Rex Controls K",
        "Only temperature changes Kc; catalysts speed both directions equally"
      ],
      [
        "Haber compromise",
        "450 °C, 20 MPa, Fe catalyst balancing rate against exothermic yield"
      ]
    ],
    "qs": [
      {
        "q": "When extra N₂(g) is injected into N₂(g) + 3H₂(g) ⇌ 2NH₃(g) at constant temperature, how does the system respond?",
        "o": [
          "Shifts right to consume some N₂ and H₂, settling at the exact same Kc",
          "Shifts right and permanently increases the numerical value of Kc",
          "Shifts left and decreases the concentration of NH₃",
          "Shows no shift because N₂ is a reactant"
        ],
        "a": 0,
        "e": "Injecting N₂ makes Q < Kc, so equilibrium shifts right (−x, −3x, +2x) until the exact same Kc is restored."
      },
      {
        "q": "Why do industrial Haber–Bosch plants run exothermic ammonia synthesis (ΔH⊖ = −92 kJ mol⁻¹) at 450 °C rather than room temperature?",
        "o": [
          "Higher temperature increases Kc for an exothermic reaction",
          "The iron catalyst only works to increase Kc above 400 °C",
          "Room temperature lowers the equilibrium yield of NH₃",
          "Low temperature gives an almost zero rate due to the strong N≡N triple bond"
        ],
        "a": 3,
        "e": "At room temperature Kc is huge, but the strong N≡N triple bond creates a high Ea that makes the reaction rate virtually zero."
      }
    ]
  },
  "icegibbs": {
    "title": "R2.3 Q, ICE tables & ΔG⊖ = −RT ln K",
    "words": [
      [
        "Reaction quotient Q [HL]",
        "Same expression as Kc evaluated at any non-equilibrium instant"
      ],
      [
        "Alphabetical Pac-Man [HL]",
        "Q < Kc shifts right; Q > Kc shifts left"
      ],
      [
        "ICE table [HL]",
        "Initial, Change in x, Equilibrium concentrations (divide moles by V)"
      ],
      [
        "ΔG⊖ = −RT ln K [HL]",
        "Links standard Gibbs energy (in J mol⁻¹) to equilibrium constant K"
      ],
      [
        "Equilibrium ΔG = 0 [HL]",
        "Instantaneous ΔG is zero at equilibrium, while standard ΔG⊖ sets K"
      ]
    ],
    "qs": [
      {
        "q": "For H₂(g) + I₂(g) ⇌ 2HI(g) at 700 K (Kc = 49.0), 0.400 mol each of H₂ and I₂ are placed in a 2.00 dm³ flask. What is [HI] at equilibrium?",
        "o": [
          "0.156 mol dm⁻³",
          "0.311 mol dm⁻³",
          "0.622 mol dm⁻³",
          "0.200 mol dm⁻³"
        ],
        "a": 1,
        "e": "Divide by 2.00 dm³ first (0.200 M); √49.0 gives 7.00 = 2x / (0.200 − x) → 9x = 1.40 → x = 0.1556 → [HI] = 2x = 0.311 mol dm⁻³."
      },
      {
        "q": "At 298 K, a reaction has ΔG⊖ = −16.5 kJ mol⁻¹ (R = 8.31 J K⁻¹ mol⁻¹). What must be done before solving ln K = −ΔG⊖ / RT, and what is K relative to 1?",
        "o": [
          "Divide ΔG⊖ by 1000; K < 1 (reactants favoured)",
          "Keep ΔG⊖ in kJ mol⁻¹; K = 1",
          "Multiply ΔG⊖ by 1000 to J mol⁻¹; K > 1 (products favoured, K = 783)",
          "Convert 298 K to 25 °C; K < 0"
        ],
        "a": 2,
        "e": "Convert −16.5 kJ mol⁻¹ to −16,500 J mol⁻¹ to match R = 8.31 J K⁻¹ mol⁻¹: ln K = 16,500 / 2476.38 = 6.663 → K = 783 (> 1)."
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
