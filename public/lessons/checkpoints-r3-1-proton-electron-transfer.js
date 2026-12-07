/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "An Ox, Red Cat",
    "words": [
      [
        "Neutrality ([H⁺] = [OH⁻])",
        "Equal hydrogen and hydroxide concentrations, even when hot water has pH below 7"
      ],
      [
        "AN OX · RED CAT",
        "Oxidation always occurs at the anode and reduction always at the cathode"
      ],
      [
        "PANIC (Electrolytic)",
        "Positive is Anode, Negative Is Cathode in driven electrolytic cells"
      ],
      [
        "Intensive E⊖ [HL]",
        "Voltage in joules per coulomb never changes when multiplying a half-equation"
      ],
      [
        "Salt bridge ions",
        "Migrating counter-ions maintain charge balance; electrons never travel through solution"
      ]
    ],
    "qs": [
      {
        "q": "Pure distilled water at 50 °C has a measured pH of 6.63. How should you classify it?",
        "o": [
          "Acidic, because any pH below 7.00 means excess H⁺",
          "Strictly neutral, because [H⁺] still equals [OH⁻]",
          "Weakly basic, because heat drives off H⁺ ions",
          "Amphiprotic only above 298 K"
        ],
        "a": 1,
        "e": "Water autoionization is endothermic, raising both [H⁺] and [OH⁻] equally; neutrality means [H⁺] = [OH⁻], not pH = 7."
      },
      {
        "q": "Given E⊖(Ag⁺/Ag) = +0.80 V, what is E⊖ for the doubled half-equation 2Ag⁺(aq) + 2e⁻ ⇌ 2Ag(s)?",
        "o": [
          "+1.60 V",
          "+0.40 V",
          "+0.80 V",
          "−0.80 V"
        ],
        "a": 2,
        "e": "Standard electrode potential E⊖ is an intensive property (J C⁻¹) and is NEVER multiplied by stoichiometric coefficients."
      }
    ]
  },
  "acids": {
    "title": "R3.1 Brønsted–Lowry, pH & strength",
    "words": [
      [
        "Brønsted–Lowry acid / base",
        "An acid donates a proton (H⁺); a base accepts a proton"
      ],
      [
        "Conjugate acid–base pair",
        "Two species whose formulas differ by exactly one H⁺ ion"
      ],
      [
        "Amphiprotic vs amphoteric",
        "Amphiprotic donates and accepts H⁺; amphoteric reacts with acids and bases"
      ],
      [
        "Ionic product K_w",
        "K_w = [H⁺][OH⁻] = 1.00 × 10⁻¹⁴ at 298 K; increases with temperature"
      ],
      [
        "Acid rain (pH < 5.6)",
        "Rain below natural CO₂ pH 5.6 due to sulfur and nitrogen oxides"
      ]
    ],
    "qs": [
      {
        "q": "What is the pH of a 0.0250 mol dm⁻³ aqueous solution of Ba(OH)₂ at 298 K (K_w = 1.00 × 10⁻¹⁴)?",
        "o": [
          "12.40",
          "12.70",
          "1.30",
          "11.90"
        ],
        "a": 1,
        "e": "Ba(OH)₂ yields 2 OH⁻ per formula unit: [OH⁻] = 0.0500 mol dm⁻³, pOH = 1.301, so pH = 14.00 − 1.301 = 12.70."
      },
      {
        "q": "Which experimental test will NOT distinguish 25.0 cm³ of 0.100 M HCl from 25.0 cm³ of 0.100 M CH₃COOH?",
        "o": [
          "Measuring pH with a calibrated pH meter",
          "Comparing electrical conductivity",
          "Measuring the volume of 0.100 M NaOH required to reach equivalence",
          "Comparing the initial rate of H₂ bubbling with magnesium ribbon"
        ],
        "a": 2,
        "e": "Both monoprotic acids contain identical moles of ionisable H⁺, so both require exactly 25.0 cm³ of 0.100 M NaOH."
      }
    ]
  },
  "buffers": {
    "title": "R3.1 [HL] Ka, Kb, salts & buffers",
    "words": [
      [
        "K_a × K_b = K_w [HL]",
        "At 298 K, conjugate pairs satisfy pK_a + pK_b = 14.00"
      ],
      [
        "Salt hydrolysis [HL]",
        "Conjugate ions or high-charge metal cations react with water to shift pH"
      ],
      [
        "Buffer solution [HL]",
        "Weak acid/base and conjugate pair resisting pH shifts on small additions"
      ],
      [
        "Henderson–Hasselbalch [HL]",
        "pH = pK_a + log₁₀([A⁻]/[HA]); total volume cancels so moles work directly"
      ],
      [
        "Blood buffer (H₂CO₃/HCO₃⁻)",
        "Open buffer maintaining arterial pH 7.35–7.45 via lungs and kidneys"
      ]
    ],
    "qs": [
      {
        "q": "Which aqueous salt solution at 298 K is BASIC (pH > 7)?",
        "o": [
          "NH₄Cl(aq)",
          "NaCl(aq)",
          "FeCl₃(aq)",
          "CH₃COONa(aq)"
        ],
        "a": 3,
        "e": "CH₃COONa is formed from weak acid + strong base; CH₃COO⁻ hydrolyses water (CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻) raising pH above 7."
      },
      {
        "q": "40.0 cm³ of 0.250 M CH₃COOH (pK_a = 4.76) is mixed with 20.0 cm³ of 0.200 M NaOH. What is the buffer pH?",
        "o": [
          "4.58",
          "4.76",
          "4.94",
          "7.00"
        ],
        "a": 0,
        "e": "0.0100 mol HA reacts with 0.00400 mol OH⁻ leaving 0.00600 mol HA and 0.00400 mol A⁻: pH = 4.76 + log₁₀(0.004/0.006) = 4.58."
      }
    ]
  },
  "titrations": {
    "title": "R3.1 [HL] Titration curves & indicators",
    "words": [
      [
        "Half-equivalence (HALF = pKₐ)",
        "Halfway to equivalence, [HA] = [A⁻] so pH equals pK_a directly"
      ],
      [
        "Buffer region [HL]",
        "Flat middle zone of a weak-acid titration curve centred around pH = pK_a"
      ],
      [
        "Combined volume trap [HL]",
        "At equivalence, divide salt moles by V_acid + V_base before calculating pH"
      ],
      [
        "Indicator range (pK_In ± 1)",
        "Entire colour-change range must lie within the curve's vertical inflection"
      ],
      [
        "Weak + weak titration [HL]",
        "Has no sharp vertical inflection, so no indicator works; use a pH meter"
      ]
    ],
    "qs": [
      {
        "q": "During titration of 25.0 cm³ of 0.100 M CH₃COOH (pK_a = 4.76) with 0.100 M NaOH, what is the pH at 12.5 cm³ added?",
        "o": [
          "2.88",
          "4.76",
          "7.00",
          "8.73"
        ],
        "a": 1,
        "e": "12.5 cm³ is the half-equivalence point where [CH₃COOH] = [CH₃COO⁻], so Henderson–Hasselbalch simplifies directly to pH = pK_a = 4.76."
      },
      {
        "q": "Which indicator is suitable for titrating weak ethanoic acid with strong NaOH (equivalence pH 8.73)?",
        "o": [
          "Methyl orange (3.1–4.4)",
          "Methyl red (4.4–6.2)",
          "Phenolphthalein (8.3–10.0)",
          "No indicator is suitable"
        ],
        "a": 2,
        "e": "The vertical jump spans roughly pH 7 to 10.5, so phenolphthalein (8.3–10.0) lies completely inside it."
      }
    ]
  },
  "redox": {
    "title": "R3.2 Oxidation states, half-eqs & BOD",
    "words": [
      [
        "OIL RIG",
        "Oxidation Is Loss of electrons; Reduction Is Gain of electrons"
      ],
      [
        "Oxidising vs reducing agent",
        "Oxidising agent is itself reduced; reducing agent is itself oxidised"
      ],
      [
        "Peroxide & hydride exceptions",
        "O is −1 in peroxides (H₂O₂); H is −1 in metal hydrides (NaH)"
      ],
      [
        "Winkler BOD (1 : 4 ratio)",
        "n(O₂) = ¼ n(S₂O₃²⁻); BOD equals day-0 minus day-5 dissolved oxygen"
      ],
      [
        "Acidified K₂Cr₂O₇",
        "Orange Cr(VI) turns green Cr(III) oxidising primary and secondary alcohols"
      ]
    ],
    "qs": [
      {
        "q": "In the balanced acidic half-equation MnO₄⁻ + 8H⁺ + ne⁻ → Mn²⁺ + 4H₂O, how many electrons (n) are gained?",
        "o": [
          "2",
          "3",
          "5",
          "6"
        ],
        "a": 2,
        "e": "Manganese drops from +7 to +2 (and LHS charge −1 + 8 = +7 vs RHS +2), requiring exactly 5 e⁻."
      },
      {
        "q": "In a Winkler BOD titration, 5.60 × 10⁻⁵ mol of S₂O₃²⁻ reacts with liberated I₂. How many moles of dissolved O₂ were present?",
        "o": [
          "1.40 × 10⁻⁵ mol",
          "2.80 × 10⁻⁵ mol",
          "5.60 × 10⁻⁵ mol",
          "2.24 × 10⁻⁴ mol"
        ],
        "a": 0,
        "e": "The overall Winkler stoichiometry is 1 mol O₂ : 4 mol S₂O₃²⁻, so n(O₂) = 5.60 × 10⁻⁵ ÷ 4 = 1.40 × 10⁻⁵ mol."
      }
    ]
  },
  "cells": {
    "title": "R3.2 Voltaic vs electrolytic cells",
    "words": [
      [
        "Voltaic (galvanic) cell",
        "Spontaneous redox converting chemical energy to electricity; anode (−), cathode (+)"
      ],
      [
        "Electrolytic cell",
        "External DC supply driving non-spontaneous redox; anode (+), cathode (−)"
      ],
      [
        "Salt bridge (KNO₃)",
        "Completes internal circuit via migrating anions to anode and cations to cathode"
      ],
      [
        "Cell notation (A || C)",
        "Anode on left, cathode on right; single bar phase boundary, double bar salt bridge"
      ],
      [
        "Secondary battery",
        "Rechargeable cell running voltaic when discharging and electrolytic when charging"
      ]
    ],
    "qs": [
      {
        "q": "In the Daniell voltaic cell Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s) with a KNO₃(aq) salt bridge, how do NO₃⁻ ions and electrons move?",
        "o": [
          "Electrons move through the salt bridge; NO₃⁻ moves to Cu cathode",
          "Electrons flow Zn → Cu through the wire; NO₃⁻ migrates into the Zn anode beaker",
          "Electrons flow Cu → Zn through the wire; NO₃⁻ migrates into the Cu beaker",
          "Electrons and K⁺ ions both flow into the Zn anode beaker"
        ],
        "a": 1,
        "e": "Electrons travel only through the external wire from Zn anode (−) to Cu cathode (+); NO₃⁻ anions migrate to balance extra Zn²⁺ at the anode."
      },
      {
        "q": "During electrolysis of molten PbBr₂(l) with inert graphite electrodes, what occurs at the POSITIVE electrode?",
        "o": [
          "Reduction of Pb²⁺ to Pb at the positive cathode",
          "Oxidation of Pb²⁺ to Pb at the positive anode",
          "Oxidation of 2Br⁻ to Br₂ + 2e⁻ at the positive anode",
          "Reduction of Br₂ to 2Br⁻ at the positive cathode"
        ],
        "a": 2,
        "e": "By PANIC (electrolytic) and AN OX, the positive electrode is the anode where bromide ions are oxidised: 2Br⁻ → Br₂ + 2e⁻."
      }
    ]
  },
  "potentials": {
    "title": "R3.2 [HL] SHE, E⊖, ΔG⊖ & Faraday",
    "words": [
      [
        "Standard Hydrogen Electrode",
        "0.00 V reference: 1.0 M H⁺, 100 kPa H₂, 298 K, platinised Pt"
      ],
      [
        "E⊖_cell = E⊖_cat − E⊖_an",
        "Cell voltage from Data Booklet reduction values; never multiply E⊖"
      ],
      [
        "ΔG⊖ = −nFE⊖_cell [HL]",
        "Links voltage to spontaneity using F = 96 500 C mol⁻¹; ÷1000 for kJ"
      ],
      [
        "Selective discharge [HL]",
        "Aqueous products depend on E⊖, concentration/overpotential, and active vs inert electrodes"
      ],
      [
        "Faraday's Laws [HL]",
        "Q = I × t (seconds), n(e⁻) = Q/F, and n(product) = n(e⁻)/z"
      ]
    ],
    "qs": [
      {
        "q": "For Zn + 2Ag⁺ → Zn²⁺ + 2Ag (E⊖(Zn²⁺/Zn) = −0.76 V, E⊖(Ag⁺/Ag) = +0.80 V, F = 96 500), what are E⊖_cell and ΔG⊖?",
        "o": [
          "E⊖_cell = +2.36 V and ΔG⊖ = −455 kJ mol⁻¹",
          "E⊖_cell = +1.56 V and ΔG⊖ = −151 kJ mol⁻¹",
          "E⊖_cell = +1.56 V and ΔG⊖ = −301 kJ mol⁻¹",
          "E⊖_cell = +0.04 V and ΔG⊖ = −7.7 kJ mol⁻¹"
        ],
        "a": 2,
        "e": "Never double +0.80 V: E⊖_cell = (+0.80) − (−0.76) = +1.56 V; with n = 2, ΔG⊖ = −2 × 96 500 × 1.56 ÷ 1000 = −301 kJ mol⁻¹."
      },
      {
        "q": "What are the electrode products when electrolysing CONCENTRATED aqueous NaCl(aq) using inert graphite electrodes?",
        "o": [
          "Na(s) at cathode and Cl₂(g) at anode",
          "H₂(g) + OH⁻ at cathode and Cl₂(g) at anode",
          "H₂(g) + OH⁻ at cathode and O₂(g) at anode",
          "Na(s) at cathode and O₂(g) at anode"
        ],
        "a": 1,
        "e": "H₂O reduces more easily than Na⁺ (−2.71 V) giving H₂ + OH⁻ at the cathode; high [Cl⁻] and O₂ overpotential favour Cl₂(g) at the anode."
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
