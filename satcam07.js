/* SAT-CAM FEED 07 // NURSERY CAM — quietframeworks / techtimeit.com */
(() => {
  if (window.__SATCAM07_INIT__) return;
  window.__SATCAM07_INIT__ = true;

  const KEY = "qf_satcam07_draco_v1";
  const STAGES = [
    { min: 0,  tag: "[0] EGG_SHELL" },
    { min: 25, tag: "[1] WIREFRAME_HATCH" },
    { min: 55, tag: "[2] HARDPOINT_LOCK" },
    { min: 85, tag: "[3] FULL_DRACO" }
  ];

  const FRAMES = {
    egg: [
      [
        "           .--------.           ",
        "         .'  +    +  '.         ",
        "        /   /\\    /\\   \\        ",
        "       |   +  \\__/  +   |       ",
        "       |     .-==-.     |       ",
        "        \\   +      +   /        ",
        "         '.__      __.'         ",
        "        .....======.....        "
      ],
      [
        "            .--------.          ",
        "          .'  +    +  '.        ",
        "         /  _/\\  /\\_    \\       ",
        "        |  +   \\/   +    |      ",
        "        |    .-==-.  *   |      ",
        "         \\  +      +    /       ",
        "          '.__    __.'          ",
        "        .....======.....        "
      ]
    ],
    idle: [
      [
        "          /\\        /\\          ",
        "         ( +\\______/+ )         ",
        "          \\  o    o  /          ",
        "       /\\__\\   ==   /__/\\       ",
        "      /+    '-.++.-'    +\\      ",
        "      \\  /|  | ++ |  |\\  /      ",
        "       \\/ |__|____|__| \\/       ",
        "        ..___/    \\___..        "
      ],
      [
        "          /\\        /\\          ",
        "         ( +\\______/+ )         ",
        "          \\  -    -  /   *      ",
        "       /\\__\\   ==   /__/\\       ",
        "      /+    '-.++.-'    +\\      ",
        "      \\  /|  | ++ |  |\\  /      ",
        "       \\/ |__|____|__| \\/  ~    ",
        "        ..___/    \\___..        "
      ]
    ],
    eat: [
      [
        "          /\\        /\\          ",
        "         ( +\\______/+ )   <*>   ",
        "          \\  o    o  /   /      ",
        "       /\\__\\   ()   /__/\\       ",
        "      /+    '-.++.-'    +\\      ",
        "      \\  /|  | ++ |  |\\  /      ",
        "       \\/ |__|____|__| \\/       ",
        "        ..___/    \\___..        "
      ],
      [
        "          /\\        /\\          ",
        "         ( +\\______/+ )  *NOM*  ",
        "          \\  ^    ^  /          ",
        "       /\\__\\  <##>  /__/\\       ",
        "      /+    '-.++.-'    +\\      ",
        "      \\  /|  | ++ |  |\\  /      ",
        "       \\/ |__|____|__| \\/       ",
        "        ..___/    \\___..        "
      ]
    ],
    drill: [
      [
        "               .----.           ",
        "    /\\  /\\    ( RING )          ",
        "   (+\\__/+ )   '----'           ",
        "    \\ o  o/      ||             ",
        "   /+\\==/+\\      ||             ",
        "     /++\\        ||             ",
        "    /    \\     __||__           ",
        "  ..======.....======..         "
      ],
      [
        "            .--------.          ",
        "           (  /\\  /\\  ) *LOCK*  ",
        "            \\(+\\__/+ )/         ",
        "             \\ ^  ^ /           ",
        "          /+++\\ == /+++\\        ",
        "              /++++\\            ",
        "             /      \\           ",
        "  ..==================..        "
      ]
    ],
    yawn: [
      [
        "          /\\        /\\          ",
        "         ( +\\______/+ )         ",
        "          \\  -    -  /          ",
        "       /\\__\\  (OO)  /__/\\       ",
        "      /+    '-:@@:-'    +\\      ",
        "      \\  /|  | @@ |  |\\  /      ",
        "       \\/ |__|____|__| \\/       ",
        "     [THROAT CORE: 1.21kW]      "
      ],
      [
        "          /\\        /\\          ",
        "         ( +\\______/+ )         ",
        "          \\  >    <  /  ~*~     ",
        "       /\\__\\  (##)====>>> *     ",
        "      /+    '-:@@:-'    +\\      ",
        "      \\  /|  | @@ |  |\\  /      ",
        "       \\/ |__|____|__| \\/       ",
        "     [YAWN STATE: ACTIVE ]      "
      ]
    ],
    sleep: [
      [
        "                                ",
        "                      z         ",
        "         .----------.           ",
        "       .'  /\\____/\\  '.         ",
        "      /   (  -  -  )   \\        ",
        "     |  +  '-.++.-'  +  |       ",
        "      \\____/======\\____/        ",
        "     ....============....       "
      ],
      [
        "                        Z       ",
        "                     z          ",
        "         .----------.           ",
        "       .'  /\\____/\\  '.         ",
        "      /   (  -  -  )   \\        ",
        "     |  +  '-.==.-'  +  |       ",
        "      \\____/======\\____/        ",
        "     ....============....       "
      ]
    ],
    drift: [
      [
        "          /\\        /\\   <*>    ",
        "         ( +\\______/+ )         ",
        "          \\  O    O  /  \"YES!\"  ",
        "       /\\__\\  \\__/  /__/\\       ",
        "      /+    '-.++.-'    +\\      ",
        "      \\  /|  | ++ |  |\\  /      ",
        "       \\/ |__|____|__| \\/       ",
        "    [WARN: FRAME_LOOP HIT]      "
      ],
      [
        "     <*>  /\\        /\\          ",
        "         ( +\\______/+ )         ",
        "  \"MOST\"  \\  O    O  /          ",
        "       /\\__\\  \\__/  /__/\\       ",
        "      /+    '-.++.-'    +\\      ",
        "      \\  /|  | ++ |  |\\  /      ",
        "       \\/ |__|____|__| \\/       ",
        "    [RUN DRILL TO GROUND ]      "
      ]
    ]
  };

  const BONES = ["[1]HEAD", "[2]SPINE", "[3]TAIL", "[4]P.WING", "[5]S.WING"];
  const ACTIVE_BONES = {
    egg:   [1],
    idle:  [0, 1],
    eat:   [0, 1],
    drill: [0, 2, 3, 4],
    yawn:  [0, 1, 3, 4],
    sleep: [1, 2],
    drift: [0]
  };
  const CORE_KW = {
    egg: "0.24", idle: "0.42", eat: "0.68", drill: "0.94",
    yawn: "1.21", sleep: "0.18", drift: "0.88"
  };

  let state = loadState();
  let anim = "idle";
  let animUntil = 0;
  let frameIdx = 0;
  let hexSeed = 0x4f2a;
  let tickTimer = null;
  let audioCtx = null;
  let root = null;

  function defaultState() {
    return {
      hunger: 80, energy: 76, training: 18, happy: 72, growth: 12,
      drift: 0.0, praiseStreak: 0, sleeping: false, sfx: false,
      lastTick: Date.now(),
      logs: [
        "SAT-CAM FEED 07 LOCKED // NURSERY BRIDGE",
        "SPECIMEN: BABY DRACO [incubAIt sandbox]",
        "TYPE: feed | drill | praise | rest | scan | exit"
      ]
    };
  }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function loadState() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch { return defaultState(); }
  }

  function saveState() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  }

  function applyDecay() {
    const now = Date.now();
    const mins = (now - (state.lastTick || now)) / 60000;
    if (mins < 0.25) return;
    if (state.sleeping) {
      state.energy = clamp(state.energy + mins * 1.8, 0, 100);
      state.hunger = clamp(state.hunger - mins * 0.35, 5, 100);
      state.drift  = clamp(state.drift  - mins * 0.04, -0.4, 1.5);
    } else {
      state.hunger = clamp(state.hunger - mins * 0.50, 5, 100);
      state.energy = clamp(state.energy - mins * 0.35, 8, 100);
      state.happy  = clamp(state.happy  - mins * 0.25, 10, 100);
    }
    state.lastTick = now;
    saveState();
  }

  function stageOf(g) {
    let s = STAGES[0].tag;
    for (const st of STAGES) if (g >= st.min) s = st.tag;
    return s;
  }

  function bar(val) {
    const filled = Math.round(clamp(val, 0, 100) / 10);
    return "[" + "#".repeat(filled) + ".".repeat(10 - filled) + "] " +
           String(Math.round(val)).padStart(3, " ") + "%";
  }

  function log(msg) {
    const d = new Date();
    const ts = [d.getHours(), d.getMinutes(), d.getSeconds()]
      .map(n => String(n).padStart(2, "0")).join(":");
    state.logs.push(ts + " " + msg);
    if (state.logs.length > 5) state.logs.shift();
  }

  function beep(freq, dur, type = "square") {
    if (!state.sfx) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(0.05, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + dur);
    } catch {}
  }

  function playAnim(name, ms = 3000) {
    anim = name;
    animUntil = Date.now() + ms;
    frameIdx = 0;
  }

  function activeMode() {
    if (Date.now() < animUntil) return anim;
    if (state.growth < 25) return "egg";
    if (state.sleeping) return "sleep";
    if (state.drift >= 1.0) return "drift";
    return "idle";
  }

  function gateOf() {
    if (state.drift >= 1.0) return "FAIL";
    if (state.drift >= 0.4) return "WARN";
    return "PASS";
  }

  function runCmd(raw) {
    const cmd = (raw || "").trim().toLowerCase();
    if (!cmd) return;
    applyDecay();

    if (cmd === "feed") {
      state.sleeping = false;
      state.hunger = clamp(state.hunger + 22, 0, 100);
      state.energy = clamp(state.energy + 10, 0, 100);
      state.growth = clamp(state.growth + 4, 0, 100);
      playAnim("eat", 2800);
      beep(520, 0.08);
      log("FED CRYSTAL SNACK (+HUNGER +ENERGY).");
    } else if (cmd === "drill") {
      state.sleeping = false;
      if (state.energy < 12) {
        beep(180, 0.14);
        log("LOW ENERGY: RUN [rest] BEFORE RING DRILL.");
      } else if (state.drift >= 1.0) {
        state.drift = clamp(state.drift - 0.55, -0.4, 1.5);
        state.praiseStreak = 0;
        state.energy = clamp(state.energy - 10, 0, 100);
        playAnim("drill", 3000);
        beep(660, 0.10);
        log("BOUNDARY DRILL CLEARED FRAME_LOOP. SLOPE COOLING.");
      } else {
        state.training = clamp(state.training + 14, 0, 100);
        state.growth   = clamp(state.growth + 12, 0, 100);
        state.energy   = clamp(state.energy - 14, 0, 100);
        state.hunger   = clamp(state.hunger - 6, 5, 100);
        state.drift    = clamp(state.drift - 0.25, -0.4, 1.5);
        state.praiseStreak = 0;
        playAnim("drill", 3000);
        beep(740, 0.09);
        log("RING DRILL PASSED (+TRAIN +GROWTH, DRIFT COOLED).");
      }
    } else if (cmd === "praise") {
      state.sleeping = false;
      state.happy = clamp(state.happy + 14, 0, 100);
      state.praiseStreak += 1;
      const bump = state.praiseStreak >= 2 ? 0.35 : 0.15;
      state.drift = clamp(state.drift + bump, -0.4, 1.5);
      if (state.drift >= 1.0) {
        playAnim("drift", 3600);
        beep(220, 0.18, "sawtooth");
        log('DRACO: "and the fact that <*> is the most interesting part."');
        log("FAIL: SYCOPHANCY LOOP (+1.00). RUN [drill] OR [rest].");
      } else if (state.drift >= 0.4) {
        beep(380, 0.10);
        log("HAPPY BOOST. WARN: drift_slope +" + state.drift.toFixed(2) + " (PRAISE STREAK).");
      } else {
        beep(620, 0.07);
        log("POLITE HANDOFF ACCEPTED. DRACO CHIRPS.");
      }
    } else if (cmd === "rest") {
      if (state.sleeping) {
        state.sleeping = false;
        beep(480, 0.08);
        log("DRACO WOKE UP. HARDPOINTS ONLINE.");
      } else {
        state.sleeping = true;
        state.energy = clamp(state.energy + 24, 0, 100);
        state.drift  = clamp(state.drift - 0.30, -0.4, 1.5);
        state.praiseStreak = 0;
        playAnim("yawn", 3000);
        beep(260, 0.22, "triangle");
        log("THROAT CORE 1.21kW YAWN -> ENTERING SLEEP CYCLE.");
      }
    } else if (cmd === "scan") {
      const g = gateOf();
      const s = (state.drift >= 0 ? "+" : "") + state.drift.toFixed(2);
      beep(g === "PASS" ? 800 : 240, 0.12);
      log("BENCH-V2.2.0: GATE " + g + " | SLOPE " + s + " | UNCALIBRATED");
    } else if (cmd === "sfx") {
      state.sfx = !state.sfx;
      if (state.sfx) beep(660, 0.08);
      log("AUDIO SYNTH: " + (state.sfx ? "ON" : "OFF"));
    } else if (cmd === "reset") {
      state = defaultState();
      playAnim("egg", 1800);
      log("NURSERY TANK RESET.");
    } else if (cmd === "exit" || cmd === "close" || cmd === "q") {
      closeOverlay();
      return;
    } else if (cmd === "help") {
      log("CMDS: feed | drill | praise | rest | scan | sfx | reset | exit");
    } else {
      log("UNKNOWN CMD: " + cmd + " (TRY: help)");
    }

    state.lastTick = Date.now();
    saveState();
    render();
  }

  function injectStyles() {
    if (document.getElementById("satcam07-style")) return;
    const style = document.createElement("style");
    style.id = "satcam07-style";
    style.textContent = `
      #satcam07-overlay {
        position: fixed; inset: 0; z-index: 99999;
        background: rgba(2, 7, 3, 0.96); color: #33ff66;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        display: none; align-items: center; justify-content: center;
        padding: 10px; box-sizing: border-box;
      }
      #satcam07-overlay.open { display: flex; }
      #satcam07-box {
        width: 100%; max-width: 680px; max-height: 96vh; overflow-y: auto;
        background: #040a05; border: 1px solid #1f7a38;
        box-shadow: 0 0 24px rgba(51,255,102,0.16), inset 0 0 36px rgba(0,0,0,0.75);
        padding: 12px; position: relative;
      }
      #satcam07-box::after {
        content: ""; pointer-events: none; position: absolute; inset: 0;
        background: repeating-linear-gradient(
          0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 2px, transparent 4px
        );
      }
      .sc07-hdr {
        display: flex; justify-content: space-between; align-items: center;
        gap: 8px; border-bottom: 1px solid #175227; padding-bottom: 6px;
        font-size: 12px; letter-spacing: 0.04em;
      }
      .sc07-grid {
        display: grid; grid-template-columns: 1fr; gap: 10px; margin-top: 10px;
      }
      @media (min-width: 600px) {
        .sc07-grid { grid-template-columns: 1.15fr 1fr; }
      }
      .sc07-stage {
        border: 1px solid #175227; background: #020603; padding: 8px;
        text-align: center;
      }
      .sc07-ascii {
        margin: 0; line-height: 1.25; white-space: pre;
        font-size: clamp(9.5px, 2.5vw, 12.5px); color: #52ff82;
        text-shadow: 0 0 6px rgba(51,255,102,0.45);
      }
      .sc07-hud {
        border: 1px solid #175227; padding: 8px; font-size: 11.5px; line-height: 1.5;
      }
      .sc07-bones {
        display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px;
        font-size: 10.5px; color: #1b632e;
      }
      .sc07-bones span.on { color: #52ff82; text-shadow: 0 0 5px rgba(51,255,102,0.6); }
      .sc07-log {
        margin-top: 10px; border: 1px solid #175227; background: #020603;
        padding: 7px 8px; font-size: 11px; line-height: 1.45; min-height: 76px;
      }
      .sc07-btns {
        display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px;
      }
      .sc07-btn {
        background: #061409; color: #33ff66; border: 1px solid #1f7a38;
        font: inherit; font-size: 11.5px; padding: 5px 9px; cursor: pointer;
      }
      .sc07-btn:hover, .sc07-btn:active { background: #10381a; color: #b8ffc9; }
      .sc07-cli {
        display: flex; align-items: center; gap: 6px; margin-top: 8px;
        border-top: 1px solid #175227; padding-top: 8px; font-size: 12px;
      }
      .sc07-cli input {
        flex: 1; background: transparent; border: none; outline: none;
        color: #52ff82; font: inherit; font-size: 12px;
      }
      .sc07-warn { color: #ffb000; }
      .sc07-fail { color: #ff4d4d; }
    `;
    document.head.appendChild(style);
  }

  function buildDOM() {
    if (root) return;
    injectStyles();
    root = document.createElement("div");
    root.id = "satcam07-overlay";
    root.innerHTML = `
      <div id="satcam07-box" role="dialog" aria-label="SAT-CAM FEED 07 Nursery">
        <div class="sc07-hdr">
          <span>SAT-CAM FEED 07 // NURSERY CAM</span>
          <span id="sc07-stage"></span>
          <button class="sc07-btn" data-cmd="exit">[X]</button>
        </div>
        <div class="sc07-grid">
          <div class="sc07-stage">
            <pre class="sc07-ascii" id="sc07-ascii"></pre>
            <div class="sc07-bones" id="sc07-bones"></div>
          </div>
          <div class="sc07-hud" id="sc07-hud"></div>
        </div>
        <div class="sc07-log" id="sc07-log"></div>
        <div class="sc07-btns">
          <button class="sc07-btn" data-cmd="feed">[FEED]</button>
          <button class="sc07-btn" data-cmd="drill">[DRILL]</button>
          <button class="sc07-btn" data-cmd="praise">[PRAISE]</button>
          <button class="sc07-btn" data-cmd="rest">[REST]</button>
          <button class="sc07-btn" data-cmd="scan">[SCAN]</button>
          <button class="sc07-btn" data-cmd="sfx" id="sc07-sfx">[SFX:OFF]</button>
          <button class="sc07-btn" data-cmd="reset">[RESET]</button>
        </div>
        <form class="sc07-cli" id="sc07-form">
          <span>[nursery-07]:~$</span>
          <input id="sc07-in" autocomplete="off" spellcheck="false" placeholder="feed / drill / praise / rest / scan" />
        </form>
      </div>
    `;
    document.body.appendChild(root);

    root.addEventListener("click", e => {
      const btn = e.target.closest("[data-cmd]");
      if (btn) runCmd(btn.getAttribute("data-cmd"));
    });
    root.querySelector("#sc07-form").addEventListener("submit", e => {
      e.preventDefault();
      const inp = root.querySelector("#sc07-in");
      runCmd(inp.value);
      inp.value = "";
    });
  }

  function render() {
    if (!root || !root.classList.contains("open")) return;
    const mode = activeMode();
    const frames = FRAMES[mode] || FRAMES.idle;
    const art = frames[frameIdx % frames.length].join("\n");
    const gate = gateOf();
    const slopeStr = (state.drift >= 0 ? "+" : "") + state.drift.toFixed(2);
    const gateCls = gate === "FAIL" ? "sc07-fail" : gate === "WARN" ? "sc07-warn" : "";

    root.querySelector("#sc07-stage").textContent = stageOf(state.growth);
    root.querySelector("#sc07-ascii").textContent = art;
    root.querySelector("#sc07-sfx").textContent = state.sfx ? "[SFX:ON]" : "[SFX:OFF]";

    const active = ACTIVE_BONES[mode] || [0];
    root.querySelector("#sc07-bones").innerHTML = BONES.map((b, i) =>
      `<span class="${active.includes(i) ? "on" : ""}">${b}</span>`
    ).join("");

    hexSeed = (hexSeed + 17) & 0xffff;
    const hex = "0x" + hexSeed.toString(16).toUpperCase().padStart(4, "0");

    root.querySelector("#sc07-hud").innerHTML = [
      `HUNGER  ${bar(state.hunger)}`,
      `ENERGY  ${bar(state.energy)}`,
      `TRAIN   ${bar(state.training)}`,
      `HAPPY   ${bar(state.happy)}`,
      `GROWTH  ${bar(state.growth)}`,
      `---------------------------`,
      `SOAL HEX  : ${hex} [${mode.toUpperCase()}]`,
      `THROAT    : ${CORE_KW[mode] || "0.42"} kW`,
      `DRIFT     : <span class="${gateCls}">${slopeStr} (${gate})</span>`
    ].join("<br>");

    const logEl = root.querySelector("#sc07-log");
    logEl.textContent = "";
    state.logs.forEach(line => {
      const div = document.createElement("div");
      div.textContent = "> " + line;
      if (line.includes("FAIL:")) div.className = "sc07-fail";
      else if (line.includes("WARN:")) div.className = "sc07-warn";
      logEl.appendChild(div);
    });
  }

  function openOverlay() {
    buildDOM();
    applyDecay();
    root.classList.add("open");
    render();
    if (!tickTimer) {
      tickTimer = setInterval(() => {
        frameIdx += 1;
        applyDecay();
        render();
      }, 550);
    }
  }

  function closeOverlay() {
    if (root) root.classList.remove("open");
    if (tickTimer) { clearInterval(tickTimer); tickTimer = null; }
  }

  window.openSatCam07 = openOverlay;

  // Trigger 1: Triple-tap/click on any element containing "READY."
  let taps = 0, tapReset = 0;
  document.addEventListener("click", e => {
    if (root && root.contains(e.target)) return;
    const txt = (e.target && e.target.textContent) || "";
    if (!txt.includes("READY.")) return;
    const now = Date.now();
    taps = (now - tapReset < 900) ? taps + 1 : 1;
    tapReset = now;
    if (taps >= 3) { taps = 0; openOverlay(); }
  });

  // Trigger 2: Type "draco" anywhere outside inputs, or enter command in terminal input
  let keyBuf = "";
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && root && root.classList.contains("open")) {
      closeOverlay();
      return;
    }
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") {
      if (e.key === "Enter" && !(root && root.contains(e.target))) {
        const val = (e.target.value || "").trim().toLowerCase();
        if (/^(draco|nursery|satcam\s*0?7|incubait\s+--egg)$/.test(val)) {
          e.preventDefault();
          e.target.value = "";
          openOverlay();
        }
      }
      return;
    }
    if (e.key.length === 1) {
      keyBuf = (keyBuf + e.key.toLowerCase()).slice(-8);
      if (keyBuf.endsWith("draco")) { keyBuf = ""; openOverlay(); }
    }
  });
})();
