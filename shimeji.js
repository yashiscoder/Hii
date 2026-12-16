/* ==========================================================
   YK PAGE BUDDY — "Badmas Bhai" v3
   Cute doodle cat | boiling-line hand-drawn look
   Big eyes that follow your cursor | tail wag, ear twitch, silly moods
========================================================== */

(() => {
  if (
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.getElementById("shj")
  ) return;

  const SIZE = 80;
  const INK = "#3b2418";
  const CREAM = "#FFF3E6";

  const css = `
  #shj {
    position: fixed;
    left: 0;
    top: 0;
    width: ${SIZE}px;
    height: ${SIZE}px;
    z-index: 9999;
    cursor: grab;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    will-change: transform;
    filter: drop-shadow(0 7px 8px rgba(0,0,0,.22));
  }

  #shj.drag {
    cursor: grabbing;
    filter:
      drop-shadow(0 0 12px rgba(217,119,87,.5))
      drop-shadow(0 9px 12px rgba(0,0,0,.2));
  }

  #shj .m {
    width: 100%;
    height: 100%;
    transform-origin: 50% 85%;
    transition: transform .2s ease;
  }

  #shj[data-d="-1"] .m { transform: scaleX(-1); }

  #shj svg { width: 100%; height: 100%; overflow: visible; }

  /* ---------- Body ---------- */
  #shj .body { transform-box: fill-box; transform-origin: center bottom; }

  #shj[data-s="walk"] .body  { animation: shj-bounce .3s infinite alternate; }
  #shj[data-s="idle"] .body,
  #shj[data-s="sleep"] .body { animation: shj-breathe 2.5s ease-in-out infinite; }
  #shj[data-s="sit"] .body,
  #shj[data-s="sip"] .body,
  #shj[data-s="code"] .body  { transform: scaleY(.9); }
  #shj[data-s="dance"] .body { animation: shj-dance .42s ease-in-out infinite alternate; }
  #shj[data-s="dizzy"] .body { animation: shj-wobble .35s ease-in-out infinite alternate; }
  #shj[data-s="angry"] .body { animation: shj-shake .08s linear infinite alternate; }
  #shj[data-s="angry"] .fur { fill: #EF5B5B; }
  #shj[data-s="angry"] .furs { stroke: #EF5B5B; }

  #shj[data-s="climb"] .m { transform: rotate(-12deg); }
  #shj[data-s="climb"][data-d="-1"] .m { transform: scaleX(-1) rotate(-12deg); }
  #shj[data-s="fall"] .m { animation: shj-tumble .4s infinite alternate; }
  #shj[data-s="drag"] .m { transform: rotate(-9deg) scale(1.1); }
  #shj[data-s="flip"] .m { animation: shj-flip .85s ease-in-out; }
  #shj[data-s="flip"][data-d="-1"] .m { animation-name: shj-flip-r; }

  /* ---------- Eyes ---------- */
  #shj .eyes {
    transform-box: fill-box;
    transform-origin: center;
    animation: shj-blink 4s infinite;
  }
  #shj[data-s="sleep"] .eyes { animation: none; transform: scaleY(.12); }

  /* ---------- Mouth / face bits ---------- */
  #shj .mo, #shj .mad, #shj .tg, #shj .sweat { display: none; }
  #shj[data-s="drag"] .ms, #shj[data-s="fall"] .ms { display: none; }
  #shj[data-s="drag"] .mo, #shj[data-s="fall"] .mo { display: inline; }
  #shj[data-s="drag"] .sweat, #shj[data-s="fall"] .sweat { display: inline; }
  #shj[data-s="dance"] .tg, #shj[data-s="dizzy"] .tg { display: inline; }
  #shj[data-s="angry"] .ms, #shj[data-s="angry"] .norm { display: none; }
  #shj[data-s="angry"] .mad { display: inline; }

  /* ---------- Tail & ears ---------- */
  #shj .tail { transform-box: view-box; transform-origin: 54px 62px; animation: shj-tail 1.8s ease-in-out infinite alternate; }
  #shj[data-s="walk"] .tail, #shj[data-s="dance"] .tail { animation-duration: .35s; }
  #shj[data-s="angry"] .tail { animation-duration: .12s; }
  #shj[data-s="sleep"] .tail { animation-duration: 4s; }
  #shj .ear { transform-box: fill-box; transform-origin: 50% 100%; animation: shj-ear 5s infinite; }
  #shj .ear.r { animation-delay: -2.2s; }
  #shj[data-s="angry"] .ear { transform: rotate(0) scaleY(.85); animation: none; }

  /* ---------- Legs ---------- */
  #shj .leg { transform-box: fill-box; transform-origin: 50% 0; }
  #shj[data-s="walk"] .leg,
  #shj[data-s="climb"] .leg,
  #shj[data-s="dance"] .leg { animation: shj-step .3s infinite alternate; }
  #shj[data-s="walk"] .leg.right,
  #shj[data-s="climb"] .leg.right,
  #shj[data-s="dance"] .leg.right { animation-delay: -.3s; }
  #shj[data-s="fall"] .leg,
  #shj[data-s="drag"] .leg { animation: shj-step .15s infinite alternate; }

  /* ---------- Arms (pivot at shoulders) ---------- */
  #shj .arm { transform-box: view-box; }
  #shj .arm.left  { transform-origin: 20px 54px; }
  #shj .arm.right { transform-origin: 56px 54px; }

  #shj[data-s="wave"] .arm.right { animation: shj-wave .3s infinite alternate; }
  #shj[data-s="dance"] .arm.right { animation: shj-wave .25s infinite alternate; }
  #shj[data-s="dance"] .arm.left  { animation: shj-wave-l .25s infinite alternate; }
  #shj[data-s="drag"] .arm,
  #shj[data-s="fall"] .arm { animation: shj-flail .18s infinite alternate; }
  #shj[data-s="code"] .arm { animation: shj-type .14s infinite alternate; }
  #shj[data-s="code"] .arm.right { animation-delay: -.14s; }

  /* ---------- Props & particles ---------- */
  #shj .prop {
    position: absolute;
    left: 50%;
    bottom: 3px;
    transform: translateX(-50%);
    font-size: 20px;
    opacity: 0;
    pointer-events: none;
  }
  #shj[data-s="code"] .prop,
  #shj[data-s="sip"] .prop,
  #shj[data-s="dance"] .prop { opacity: 1; }
  #shj[data-s="code"] .prop::before { content: "💻"; }
  #shj[data-s="sip"] .prop::before  { content: "🥛"; }
  #shj[data-s="dance"] .prop::before { content: "🎵"; }
  #shj[data-s="sip"] .prop { animation: shj-sip 1.2s ease-in-out infinite; }
  #shj[data-s="dance"] .prop { left: 108%; bottom: 40px; animation: shj-note .6s ease-in-out infinite alternate; }

  #shj .stars {
    position: absolute;
    top: -8px;
    left: 50%;
    font-size: 17px;
    opacity: 0;
    pointer-events: none;
  }
  #shj[data-s="dizzy"] .stars { opacity: 1; animation: shj-orbit 1s linear infinite; }

  #shj .zzz {
    position: absolute;
    top: 0;
    right: -3px;
    font: 800 15px "Comic Sans MS", cursive;
    color: #E8A48A;
    opacity: 0;
    pointer-events: none;
  }
  #shj[data-s="sleep"] .zzz { opacity: 1; animation: shj-zzz 2s infinite; }

  #shj .pp {
    position: absolute;
    left: 50%;
    top: 0;
    font-size: 18px;
    pointer-events: none;
    animation: shj-pop 1.1s ease-out forwards;
  }

  /* ---------- Speech bubble ---------- */
  #shjb {
    position: absolute;
    bottom: calc(100% + 9px);
    left: 50%;
    transform: translateX(-50%) translateY(5px) rotate(-1.5deg);
    width: max-content;
    max-width: 200px;
    white-space: normal;
    text-align: center;
    padding: 9px 13px;
    border-radius: 14px 16px 15px 12px;
    color: ${INK};
    background: ${CREAM};
    border: 2px solid ${INK};
    font: 600 12px/1.45 "Patrick Hand", "Comic Sans MS", "Chalkboard SE", "Segoe Print", cursive;
    box-shadow: 3px 4px 0 rgba(59,36,24,.9);
    opacity: 0;
    pointer-events: none;
    transition: opacity .2s ease, transform .2s ease;
  }
  #shjb::after {
    content: "";
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border: 7px solid transparent;
    border-top-color: ${INK};
  }
  #shjb.on { opacity: 1; transform: translateX(-50%) translateY(0) rotate(-1.5deg); }

  #shj.hero-mode { z-index: 30; cursor: grab; }
  #shj.hero-mode #shjb { max-width: 225px; }

  @media (max-width: 720px) {
    #shj.hero-mode { transform-origin: top left; }
    #shj.hero-mode #shjb { max-width: 165px; }
  }
  @media (max-width: 600px) {
    #shj { transform-origin: top left; }
    #shjb { max-width: 155px; }
  }

  /* ---------- Keyframes ---------- */
  @keyframes shj-tail { from { transform: rotate(-14deg); } to { transform: rotate(14deg); } }
  @keyframes shj-ear { 0%,88%,100% { transform: rotate(0); } 92% { transform: rotate(-14deg); } 96% { transform: rotate(6deg); } }
  @keyframes shj-blink { 0%,93%,100% { transform: scaleY(1); } 96% { transform: scaleY(.08); } }
  @keyframes shj-step { from { transform: rotate(-28deg); } to { transform: rotate(28deg); } }
  @keyframes shj-bounce { from { transform: translateY(0); } to { transform: translateY(-3px); } }
  @keyframes shj-breathe { 0%,100% { transform: scale(1); } 50% { transform: scale(1.04,.96); } }
  @keyframes shj-wave { from { transform: rotate(-115deg); } to { transform: rotate(-165deg); } }
  @keyframes shj-wave-l { from { transform: rotate(115deg); } to { transform: rotate(165deg); } }
  @keyframes shj-flail { from { transform: rotate(-60deg); } to { transform: rotate(60deg); } }
  @keyframes shj-type { from { transform: rotate(-70deg); } to { transform: rotate(-40deg); } }
  @keyframes shj-tumble { from { transform: rotate(-10deg); } to { transform: rotate(18deg); } }
  @keyframes shj-dance {
    from { transform: rotate(-9deg) translateY(0); }
    to   { transform: rotate(9deg) translateY(-5px); }
  }
  @keyframes shj-wobble { from { transform: rotate(-13deg); } to { transform: rotate(13deg); } }
  @keyframes shj-shake { from { transform: translateX(-1.5px); } to { transform: translateX(1.5px); } }
  @keyframes shj-flip {
    0%   { transform: translateY(0) rotate(0); }
    45%  { transform: translateY(-34px) rotate(-200deg); }
    100% { transform: translateY(0) rotate(-360deg); }
  }
  @keyframes shj-flip-r {
    0%   { transform: scaleX(-1) translateY(0) rotate(0); }
    45%  { transform: scaleX(-1) translateY(-34px) rotate(-200deg); }
    100% { transform: scaleX(-1) translateY(0) rotate(-360deg); }
  }
  @keyframes shj-sip { 0%,100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(-6px); } }
  @keyframes shj-note { from { transform: translateY(0) rotate(-12deg); } to { transform: translateY(-9px) rotate(12deg); } }
  @keyframes shj-orbit {
    from { transform: translateX(-50%) rotate(0deg) translateX(16px) rotate(0deg); }
    to   { transform: translateX(-50%) rotate(360deg) translateX(16px) rotate(-360deg); }
  }
  @keyframes shj-zzz {
    0% { transform: translate(0,5px) scale(.7); opacity:0; }
    30% { opacity:1; }
    100% { transform: translate(10px,-17px) scale(1.2); opacity:0; }
  }
  @keyframes shj-pop {
    0%   { transform: translate(-50%,0) scale(.4); opacity: 0; }
    25%  { opacity: 1; }
    100% { transform: translate(calc(-50% + var(--dx, 0px)),-46px) scale(1.3); opacity: 0; }
  }
  `;

  const style = document.createElement("style");
  style.id = "shj-style";
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- Character ---------- */
  const el = document.createElement("div");
  el.id = "shj";
  el.dataset.s = "idle";
  el.dataset.d = "1";
  el.setAttribute("aria-hidden", "true");

  el.innerHTML = `
    <div class="m">
      <svg viewBox="0 0 76 76">
        <defs>
          <linearGradient id="shjFur" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFC48A"/>
            <stop offset="100%" stop-color="#F29A5A"/>
          </linearGradient>
          <filter id="shjWob" x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence id="shjTurb" type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="1" result="n"/>
            <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
        </defs>

        <ellipse cx="38" cy="73" rx="22" ry="3.4" fill="#000" opacity=".16"/>

        <g filter="url(#shjWob)">

          <!-- Tail -->
          <g class="tail">
            <path d="M54 62 Q73 64 70 46 Q69 40 63 42" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/>
            <path class="furs" d="M54 62 Q73 64 70 46 Q69 40 63 42" stroke="#F29A5A" stroke-width="4.2" fill="none" stroke-linecap="round"/>
            <path d="M69.5 52 L73 51 M68 58 L71.5 60" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
          </g>

          <!-- Feet -->
          <g class="leg left">
            <ellipse cx="28" cy="68" rx="7" ry="4.6" fill="url(#shjFur)" stroke="${INK}" stroke-width="2"/>
            <path d="M26 69 v2 M30 69 v2" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>
          </g>
          <g class="leg right">
            <ellipse cx="48" cy="68" rx="7" ry="4.6" fill="url(#shjFur)" stroke="${INK}" stroke-width="2"/>
            <path d="M46 69 v2 M50 69 v2" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>
          </g>

          <g class="body">

            <!-- Little paws -->
            <g class="arm left">
              <path d="M20 54 Q11 55 11 63" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>
              <path class="furs" d="M20 54 Q11 55 11 63" stroke="#F8AC6E" stroke-width="3.2" fill="none" stroke-linecap="round"/>
            </g>
            <g class="arm right">
              <path d="M56 54 Q65 55 65 63" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>
              <path class="furs" d="M56 54 Q65 55 65 63" stroke="#F8AC6E" stroke-width="3.2" fill="none" stroke-linecap="round"/>
            </g>

            <!-- Chubby body -->
            <ellipse class="fur" cx="38" cy="54" rx="18" ry="14" fill="url(#shjFur)" stroke="${INK}" stroke-width="2.2"/>
            <ellipse cx="38" cy="58" rx="10" ry="8" fill="${CREAM}"/>

            <!-- Ears -->
            <g class="ear l">
              <path d="M15 29 L15 8 L32 18 Z" fill="#F8AC6E" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
              <path d="M19 23 L19 13 L27 18 Z" fill="#FF9EB5"/>
            </g>
            <g class="ear r">
              <path d="M61 29 L61 8 L44 18 Z" fill="#F8AC6E" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
              <path d="M57 23 L57 13 L49 18 Z" fill="#FF9EB5"/>
            </g>

            <!-- Big round head -->
            <ellipse class="fur" cx="38" cy="35" rx="26" ry="20" fill="url(#shjFur)" stroke="${INK}" stroke-width="2.2"/>

            <!-- Forehead stripes -->
            <path d="M38 16 V22 M31 17.5 L33 22.5 M45 17.5 L43 22.5" stroke="#D9772F" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M13 34 H18 M14 40 H19 M63 34 H58 M62 40 H57" stroke="#D9772F" stroke-width="2" stroke-linecap="round"/>

            <!-- Cream muzzle -->
            <ellipse cx="38" cy="44" rx="9" ry="6" fill="${CREAM}"/>

            <!-- Blush -->
            <ellipse cx="20" cy="42" rx="4.2" ry="2.6" fill="#FF8FA8" opacity=".8"/>
            <ellipse cx="56" cy="42" rx="4.2" ry="2.6" fill="#FF8FA8" opacity=".8"/>

            <!-- Angry brows -->
            <g class="mad" stroke="${INK}" stroke-width="3" stroke-linecap="round" fill="none">
              <path d="M21 25 L34 31"/>
              <path d="M55 25 L42 31"/>
            </g>

            <!-- Big sparkly eyes -->
            <g class="eyes">
              <g id="shjPupils">
                <ellipse cx="28" cy="36" rx="4.6" ry="5.8" fill="${INK}"/>
                <ellipse cx="48" cy="36" rx="4.6" ry="5.8" fill="${INK}"/>
                <circle cx="29.8" cy="33.8" r="1.9" fill="#fff"/>
                <circle cx="49.8" cy="33.8" r="1.9" fill="#fff"/>
                <circle cx="26.6" cy="38.4" r=".9" fill="#fff"/>
                <circle cx="46.6" cy="38.4" r=".9" fill="#fff"/>
              </g>
            </g>

            <!-- Nose + whiskers -->
            <path d="M35.5 41 L40.5 41 L38 44 Z" fill="#FF7E9D" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>
            <path d="M12 40 L22 42 M11 46 L21 45 M64 40 L54 42 M65 46 L55 45" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>

            <!-- Mouths -->
            <path class="ms" d="M38 44 Q38 48 34 48.5 M38 44 Q38 48 42 48.5" stroke="${INK}"
              stroke-width="1.8" fill="none" stroke-linecap="round"/>
            <g class="mo">
              <ellipse cx="38" cy="49" rx="4" ry="4.6" fill="${INK}"/>
              <ellipse cx="38" cy="51" rx="2.4" ry="1.8" fill="#FF8FA8"/>
            </g>
            <path class="mad" d="M32 50 L35 47.5 L38 50 L41 47.5 L44 50" stroke="${INK}"
              stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            <ellipse class="tg" cx="41.5" cy="51" rx="2.4" ry="3" fill="#FF8FA8" stroke="${INK}" stroke-width="1.1"/>

            <!-- Sweat drop -->
            <path class="sweat" d="M63 18 Q66 23 63 25 Q60 23 63 18Z" fill="#8FD3FF" stroke="${INK}" stroke-width="1"/>
          </g>
        </g>
      </svg>
    </div>

    <span class="prop"></span>
    <span class="stars">💫</span>
    <span class="zzz">z Z</span>
    <div id="shjb"></div>
  `;

  document.body.appendChild(el);

  const bubble = el.querySelector("#shjb");
  const pupils = el.querySelector("#shjPupils");
  const turb = el.querySelector("#shjTurb");

  /* Boiling-line doodle effect: reseed the wobble a few times a second */
  let seed = 1;
  const boil = setInterval(() => {
    if (document.hidden) return;
    seed = (seed % 6) + 1;
    turb.setAttribute("seed", seed);
  }, 170);

  /* ---------- Messages ---------- */
  const messages = [
    "Hey! Main hoon YK ka page buddy.",
    "Projects dekhe? Ya sirf mujhe dekh rahe ho? 😏",
    "Yash AI & ML se jaadu karta hai.",
    "Python, NLP, FastAPI aur .NET! 🔥",
    "Psst... mujhe pakad ke ghuma sakte ho!",
    "AI/ML developer chahiye? 👀 Yash hai na!",
    "Portfolio ko ignore mat karo, bura lagta hai.",
    "Abhi tak yahin ho? Chai pilao fir.",
    "Pakad ke dikha! Catch me if you can!",
    "Mera kaam: cute dikhna. Salary: zero. 😭",
    "Meow! Hello ji! 👋",
    "Meow meow... matlab: hire Yash. 🐱"
  ];

  const pokeLines = [
    "Meow! Gudgudi ho rahi hai! 🤣",
    "Mat kar Lala, mat kar",
    "Haan bolo, kya chahiye?",
    "Main busy hoon, bug dhoondh raha hoon. 🐛",
    "Purrrr... 😻 thoda aur!",
    "Kya dekh raha hai? Kaam kar!"
  ];

  let bubbleTimer;

  function say(message, duration = 2500) {
    bubble.textContent = message;
    bubble.classList.add("on");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove("on"), duration);
  }

  /* Floating emoji particle */
  function pop(emoji) {
    const p = document.createElement("span");
    p.className = "pp";
    p.textContent = emoji;
    p.style.setProperty("--dx", `${Math.round((Math.random() - .5) * 36)}px`);
    el.appendChild(p);
    setTimeout(() => p.remove(), 1200);
  }

  /* ---------- Position & state ---------- */
  const floor = () => innerHeight - SIZE - 6;
  const maxX = () => Math.max(0, innerWidth - SIZE);

  let x = innerWidth * .2;
  let y = floor();

  let velocityY = 0;
  let direction = 1;
  let state = "walk";
  let timer = 3;

  let last = 0;
  let drag = null;
  let moved = 0;
  let raf = 0;
  let destroyed = false;

  let scriptedFlight = null;
  let heroIntroDone = false;
  let heroMode = false;
  let lastRandomComment = 0;
  let randomCommentDelay = 22000;
  let skillIntroStarted = false;

  let mx = innerWidth / 2;
  let my = innerHeight / 2;
  let clicks = [];
  let lastScrollY = scrollY;
  let lastScrollT = performance.now();
  let lastScrollLine = 0;

  const setState = (next, duration = 2) => {
    state = next;
    timer = duration;
    el.dataset.s = next;
    el.dataset.d = direction;
  };

  function draw() {
    el.style.transform = `translate3d(${x}px,${y}px,0)`;
  }

  /* Googly eyes follow the cursor (or go in circles when dizzy) */
  function look(now) {
    let px = 0, py = 0;

    if (state === "dizzy") {
      const a = now / 90;
      px = Math.cos(a) * 2.6;
      py = Math.sin(a) * 2.6;
    } else if (state !== "sleep") {
      const dx = mx - (x + SIZE / 2);
      const dy = my - (y + SIZE * .45);
      const dist = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, dist / 120) * 2.2;
      px = (dx / dist) * k * direction;
      py = (dy / dist) * k;
    }

    pupils.setAttribute("transform", `translate(${px.toFixed(2)} ${py.toFixed(2)})`);
  }

  function flyTo(targetX, targetY, duration = 1250, onComplete) {
    if (drag) return;

    scriptedFlight = {
      fromX: x,
      fromY: y,
      toX: Math.max(8, Math.min(maxX(), targetX)),
      toY: Math.max(8, Math.min(floor(), targetY)),
      startedAt: performance.now(),
      duration,
      onComplete
    };

    setState("wave", duration / 1000 + 0.4);
    bubble.classList.remove("on");
  }

  function heroPosition() {
    const hero = document.getElementById("hero");
    if (!hero) return null;

    const rect = hero.getBoundingClientRect();
    const mobile = innerWidth <= 720;

    return {
      x: Math.min(maxX() - 8, Math.max(innerWidth * .78, rect.right - SIZE - 28)),
      y: Math.min(floor() - 8, Math.max(90, rect.top + rect.height * (mobile ? .70 : .52)))
    };
  }

  function enterHero() {
    if (heroIntroDone || drag) return;
    const target = heroPosition();
    if (!target) return;

    heroMode = true;
    el.classList.add("hero-mode");
    say("Oye! Welcome to Yash's digital adda. 😎", 3600);

    flyTo(target.x, target.y, 1550, () => {
      heroIntroDone = true;
      setState("wave", 2);
      pop("✨");
      say("Main hoon Badmas Bhai. Portfolio tour shuru karein?", 3600);
      introduceSkills();
    });
  }

  function introduceSkills() {
    if (skillIntroStarted) return;
    skillIntroStarted = true;

    const lines = [
      "AI/ML: dimaag mera, models Yash ke. 🤖",
      "Python aur NLP — text ko bhi samajhta hai!",
      "FastAPI: APIs ki speed dekho, Lala.",
      "Angular + .NET: frontend-backend ki jodi!",
      "Salesforce bhi hai toolkit mein. Full stack scene!"
    ];

    lines.forEach((line, index) => {
      setTimeout(() => {
        if (!destroyed && heroMode && !drag) {
          setState("wave", 1.8);
          say(line, 3000);
        }
      }, 4300 + index * 3400);
    });
  }

  function returnToFloatingMascot() {
    if (!heroMode || drag) return;
    heroMode = false;
    el.classList.remove("hero-mode");
    say("Tour khatam! Ab neeche milta hoon. 👋", 2600);

    flyTo(Math.max(12, innerWidth - SIZE - 24), floor(), 1150, () => {
      setState("idle", 1.2);
      lastRandomComment = performance.now();
    });
  }

  function handleHeroScroll() {
    const hero = document.getElementById("hero");
    if (!hero || drag) return;

    const rect = hero.getBoundingClientRect();

    if (!heroIntroDone && !heroMode && rect.top < innerHeight * .55 && rect.bottom > innerHeight * .35) {
      enterHero();
    }
    if (heroMode && rect.bottom < 100) returnToFloatingMascot();
  }

  /* Reacts if you scroll like a maniac */
  function handleFastScroll() {
    const now = performance.now();
    const dy = Math.abs(scrollY - lastScrollY);
    const dt = now - lastScrollT;

    if (dt > 250) {
      if (dy > 1400 && !drag && !heroMode && !scriptedFlight && now - lastScrollLine > 9000) {
        lastScrollLine = now;
        setState("dizzy", 2.6);
        say("Arre dheere! Chakkar aa gaya! 😵", 2400);
      }
      lastScrollY = scrollY;
      lastScrollT = now;
    }
  }

  function bindButtonReactions() {
    const buttons = document.querySelectorAll(
      '#hero .cta a[href="#projects"], #hero .cta a[href="#contact"], #nav .btn[href="#contact"]'
    );

    buttons.forEach(button => {
      button.addEventListener("mouseenter", () => {
        if (drag) return;
        setState("wave", 1.5);
        const isProjects = button.getAttribute("href") === "#projects";
        say(
          isProjects
            ? "Projects? Yash ne mehnat kari hai, dekh ke jaana!"
            : "Contact kar do! Main chai ready karta hoon. ☕",
          2800
        );
      });
    });
  }

  /* ---------- Random behaviour ---------- */
  function chooseBehaviour() {
    const r = Math.random();

    if (r < .36) {
      direction = Math.random() < .5 ? -1 : 1;
      setState("walk", 3 + Math.random() * 4);
    } else if (r < .48) {
      setState("idle", 2 + Math.random() * 3);
    } else if (r < .56) {
      setState("sit", 3 + Math.random() * 3);
    } else if (r < .64) {
      setState("sleep", 5 + Math.random() * 4);
    } else if (r < .74) {
      setState("dance", 3.5);
      say("Mera dance dekho! Meow-meow! 🕺", 2200);
    } else if (r < .83) {
      setState("code", 5);
      say("Compiling... error. Phir se. 😭", 2800);
    } else if (r < .91) {
      setState("sip", 4);
      say("Doodh break! 🥛 Slurp slurp.", 2400);
    } else {
      setState("wave", 1.8);
      say(messages[Math.floor(Math.random() * messages.length)]);
    }
  }

  /* ---------- Animation loop ---------- */
  function tick(now) {
    if (destroyed) return;

    const dt = last ? Math.min((now - last) / 1000, .05) : 0;
    last = now;

    if (!drag) {
      timer -= dt;

      if (scriptedFlight) {
        const flight = scriptedFlight;
        const progress = Math.min(1, (now - flight.startedAt) / flight.duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        x = flight.fromX + (flight.toX - flight.fromX) * eased;
        y = flight.fromY + (flight.toY - flight.fromY) * eased;

        if (progress >= 1) {
          scriptedFlight = null;
          if (typeof flight.onComplete === "function") flight.onComplete();
        }
      } else if (heroMode) {
        // hold position in hero
      } else if (state === "walk") {
        x += direction * 72 * dt;

        if (x <= 0 || x >= maxX()) {
          x = Math.max(0, Math.min(maxX(), x));

          if (Math.random() < .5) {
            direction = x === 0 ? 1 : -1;
            setState("climb", 2 + Math.random() * 2);
          } else {
            direction *= -1;
          }
          el.dataset.d = direction;
        }
      } else if (state === "climb") {
        y -= 48 * dt;

        if (timer <= 0 || y < innerHeight * .35) {
          velocityY = 0;
          setState("fall", 8);
        }
      } else if (state === "fall") {
        velocityY += 1600 * dt;
        y += velocityY * dt;

        if (y >= floor()) {
          y = floor();
          velocityY = 0;
          setState("idle", 1.5);
        }
      }

      /* Falling after viewport resize (free-roam only) */
      if (
        !heroMode && !scriptedFlight &&
        state !== "fall" && state !== "climb" &&
        y < floor()
      ) {
        velocityY = 0;
        setState("fall", 8);
      }

      if (
        !heroMode && !scriptedFlight && timer <= 0 &&
        !["fall", "climb"].includes(state)
      ) {
        chooseBehaviour();
      }

      /* Random idle commentary */
      if (!heroMode && !scriptedFlight) {
        if (!lastRandomComment) lastRandomComment = now;
        if (now - lastRandomComment > randomCommentDelay) {
          const hour = new Date().getHours();
          const randomLines = [
            "Code dekh liya? Ab projects bhi dekh lo. 😏",
            "Main yahan duty pe hoon, salary abhi pending hai.",
            "Yash ko hire karoge toh mujhe bhi treat milegi!",
            "Scroll karte raho, main nazar rakh raha hoon. 👀",
            "Bug mila? Pehle doodh, phir debugging. 🥛",
            "Portfolio pasand aaye toh GitHub star maar dena! ⭐",
            "It works on my machine... 🤷"
          ];
          if (hour >= 23 || hour < 5) randomLines.push("Itni raat ko portfolio? Sojaa bhai! 😴");

          setState("wave", 1.8);
          say(randomLines[Math.floor(Math.random() * randomLines.length)], 3300);
          lastRandomComment = now;
          randomCommentDelay = 22000 + Math.random() * 16000;
        }
      }

      draw();
    }

    look(now);
    raf = requestAnimationFrame(tick);
  }

  /* ---------- Cursor tracking for the eyes ---------- */
  addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; }, { passive: true });

  /* ---------- Drag interaction ---------- */
  el.addEventListener("pointerdown", e => {
    if (e.button !== undefined && e.button !== 0) return;

    el.setPointerCapture(e.pointerId);

    scriptedFlight = null;
    heroMode = false;
    el.classList.remove("hero-mode");

    drag = { dx: e.clientX - x, dy: e.clientY - y };
    moved = 0;

    el.classList.add("drag");
    setState("drag", 99);
    bubble.classList.remove("on");

    e.preventDefault();
  });

  el.addEventListener("pointermove", e => {
    if (!drag) return;

    const nx = e.clientX - drag.dx;
    const ny = e.clientY - drag.dy;

    moved += Math.abs(nx - x) + Math.abs(ny - y);

    x = Math.max(0, Math.min(maxX(), nx));
    y = Math.max(0, Math.min(floor(), ny));

    draw();
  });

  /* ---------- Drop / click reactions ---------- */
  function drop() {
    if (!drag) return;

    drag = null;
    el.classList.remove("drag");

    if (moved < 6) {
      const now = performance.now();
      clicks = clicks.filter(t => now - t < 1800);
      clicks.push(now);
      const n = clicks.length;

      if (n >= 5) {
        clicks = [];
        setState("angry", 2.6);
        pop("💢");
        say("BAS KAR! Nakhun nikal aayenge! 😾", 2600);
      } else if (n === 3) {
        setState("dizzy", 2.6);
        say("Chakkar... chakkar aa raha hai... 😵‍💫", 2600);
      } else if (n === 2) {
        setState("flip", .9);
        pop("✨");
        say("Dekha backflip? Ek take mein! 😎", 2200);
      } else {
        setState("wave", 1.8);
        pop(Math.random() < .5 ? "❤️" : "✨");
        say(pokeLines[Math.floor(Math.random() * pokeLines.length)]);
      }
    } else {
      velocityY = 0;
      setState("fall", 8);
      say("Bachaloooo !!!! 🌙");
    }
  }

  el.addEventListener("pointerup", drop);
  el.addEventListener("pointercancel", drop);

  /* ---------- Resize ---------- */
  function resize() {
    x = Math.max(0, Math.min(x, maxX()));

    if (heroMode) {
      const target = heroPosition();
      if (target) { x = target.x; y = target.y; }
    } else if (state !== "fall") {
      y = Math.min(y, floor());
    }

    draw();
  }

  addEventListener("resize", resize);

  /* ---------- Visibility ---------- */
  function visibilityChange() {
    if (document.hidden) {
      cancelAnimationFrame(raf);
    } else {
      last = performance.now();
      raf = requestAnimationFrame(tick);
      if (!drag && !heroMode && !scriptedFlight) {
        setState("wave", 2);
        say("Wapas aa gaye? Mujhe akela chhod diya tha! 😤", 3000);
      }
    }
  }

  document.addEventListener("visibilitychange", visibilityChange);

  /* ---------- Init ---------- */
  setState("walk", 3);
  draw();

  setTimeout(() => {
    if (destroyed) return;
    setState("wave", 2);
    say("Hey! I'm Badmas Bhai. 👋", 3200);
  }, 700);

  setTimeout(() => {
    if (!destroyed) enterHero();
  }, 3900);

  bindButtonReactions();
  addEventListener("scroll", handleHeroScroll, { passive: true });
  addEventListener("scroll", handleFastScroll, { passive: true });
  addEventListener("resize", handleHeroScroll, { passive: true });

  last = performance.now();
  raf = requestAnimationFrame(tick);
})();