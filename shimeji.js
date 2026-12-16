
/* ==========================================================
   YK PAGE BUDDY — Interactive Shimeji Mascot
   Original SVG art | Neon Lime | Interactive Animations
========================================================== */

(() => {
  if (
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.getElementById("shj")
  ) return;

  const SIZE = 76;
  const LAVENDER = "#C9B6FF";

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
    filter: drop-shadow(0 7px 10px rgba(0,0,0,.24));
  }

  #shj.drag {
    cursor: grabbing;
filter:
  drop-shadow(0 0 10px rgba(201,182,255,.35))
  drop-shadow(0 7px 12px rgba(0,0,0,.2));
  }

  #shj .m {
    width: 100%;
    height: 100%;
    transform-origin: 50% 85%;
    transition: transform .2s ease;
  }

  #shj[data-d="-1"] .m {
    transform: scaleX(-1);
  }

  #shj svg {
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  /* Body */
  #shj .body {
    transform-box: fill-box;
    transform-origin: center bottom;
  }

  #shj[data-s="walk"] .body {
    animation: shj-bounce .32s infinite alternate;
  }

  #shj[data-s="idle"] .body,
  #shj[data-s="sleep"] .body {
    animation: shj-breathe 2.5s ease-in-out infinite;
  }

  #shj[data-s="sit"] .body {
    transform: scaleY(.88);
  }

  #shj[data-s="climb"] .m {
    transform: rotate(-12deg);
  }

  #shj[data-s="climb"][data-d="-1"] .m {
    transform: scaleX(-1) rotate(-12deg);
  }

  #shj[data-s="fall"] .m {
    animation: shj-tumble .45s infinite alternate;
  }

  #shj[data-s="drag"] .m {
    transform: rotate(-9deg) scale(1.08);
  }

  /* Eyes */
  #shj .eye {
    transform-box: fill-box;
    transform-origin: center;
    animation: shj-blink 4s infinite;
  }

  #shj[data-s="sleep"] .eye {
    animation: none;
    transform: scaleY(.1);
  }

  /* Legs */
  #shj .leg {
    transform-box: fill-box;
    transform-origin: 50% 0;
  }

  #shj[data-s="walk"] .leg,
  #shj[data-s="climb"] .leg {
    animation: shj-step .3s infinite alternate;
  }

  #shj[data-s="walk"] .leg.right,
  #shj[data-s="climb"] .leg.right {
    animation-delay: -.3s;
  }

  /* Arms */
  #shj .arm {
    transform-box: fill-box;
    transform-origin: 50% 0;
  }

  #shj[data-s="wave"] .arm.right {
    animation: shj-wave .3s infinite alternate;
  }

  #shj[data-s="drag"] .arm {
    animation: shj-flail .2s infinite alternate;
  }

  /* Sleeping */
  #shj .zzz {
    position: absolute;
    top: 0;
    right: -3px;
    font: 800 15px monospace;
    color: #DCCBFF;
    opacity: 0;
    pointer-events: none;
  }

  #shj[data-s="sleep"] .zzz {
    opacity: 1;
    animation: shj-zzz 2s infinite;
  }

  /* Speech bubble */
  #shjb {
    position: absolute;
    bottom: calc(100% + 9px);
    left: 50%;
    transform: translateX(-50%) translateY(5px);

    width: max-content;
    max-width: 260px;
    white-space: normal;
    text-align: center;

    padding: 12px 15px;
    border-radius: 12px;

    color: #f5f5f5;
    background: rgba(18,20,18,.94);
    border: 1px solid rgba(201,182,255,.4);

    font: 500 12px/1.6 "DM Mono", monospace;

    box-shadow: 0 8px 30px rgba(0,0,0,.25);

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
    border: 6px solid transparent;
    border-top-color: rgba(18,20,18,.94);
  }

  #shjb.on {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }

  /* Animations */
  @keyframes shj-blink {
    0%, 93%, 100% { transform: scaleY(1); }
    96% { transform: scaleY(.08); }
  }

  @keyframes shj-step {
    from { transform: rotate(-28deg); }
    to { transform: rotate(28deg); }
  }

  @keyframes shj-bounce {
    from { transform: translateY(0); }
    to { transform: translateY(-3px); }
  }

  @keyframes shj-breathe {
    0%,100% { transform: scale(1); }
    50% { transform: scale(1.035,.97); }
  }

  @keyframes shj-wave {
    from { transform: rotate(-35deg); }
    to { transform: rotate(55deg); }
  }

  @keyframes shj-flail {
    from { transform: rotate(-45deg); }
    to { transform: rotate(45deg); }
  }

  @keyframes shj-tumble {
    from { transform: rotate(-10deg); }
    to { transform: rotate(18deg); }
  }

  @keyframes shj-zzz {
    0% { transform: translate(0,5px) scale(.7); opacity:0; }
    30% { opacity:1; }
    100% { transform: translate(10px,-17px) scale(1.2); opacity:0; }
  }

  @media (max-width: 600px) {
    #shj {
      transform-origin: top left;
    }

    #shjb {
      max-width: 155px;
    }
  }
  `;

  const style = document.createElement("style");
  style.id = "shj-style";
  style.textContent = css;
  document.head.appendChild(style);

  /* Character */
  const el = document.createElement("div");
  el.id = "shj";
  el.dataset.s = "idle";
  el.dataset.d = "1";
  el.setAttribute("aria-hidden", "true");

  el.innerHTML = `
    <div class="m">

      <svg viewBox="0 0 76 76">

        <defs>
            <linearGradient id="shjBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F5EEFF"/>
            <stop offset="50%" stop-color="#DCCBFF"/>
            <stop offset="100%" stop-color="#B99AFF"/>
            </linearGradient>

            <linearGradient id="shjFeet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#E7D9FF"/>
            <stop offset="100%" stop-color="#B99AFF"/>
            </linearGradient>

          <filter id="shjGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feComposite in="SourceGraphic" in2="blur" operator="over"/>
          </filter>
        </defs>

        <!-- Ground shadow -->
        <ellipse cx="38" cy="70" rx="21" ry="4"
          fill="#000" opacity=".18"/>

        <!-- Legs -->
        <g class="leg left">
          <ellipse cx="27" cy="65" rx="8" ry="6"
            fill="url(#shjFeet)"/>
          <ellipse cx="25" cy="63" rx="3" ry="1.5"
            fill="#fff" opacity=".3"/>
        </g>

        <g class="leg right">
          <ellipse cx="49" cy="65" rx="8" ry="6"
            fill="url(#shjFeet)"/>
          <ellipse cx="47" cy="63" rx="3" ry="1.5"
            fill="#fff" opacity=".3"/>
        </g>

        <!-- Body -->
        <g class="body">

          <path
            d="M11 40
               C9 22 20 8 38 8
               C56 8 67 22 65 40
               C65 56 55 65 38 65
               C21 65 11 56 11 40Z"
            fill="url(#shjBody)"
            stroke="#B99AFF"
            stroke-width="1.2"
          />

          <!-- Top shine -->
          <path
            d="M20 25 C25 13 35 11 43 13"
            stroke="#fff"
            stroke-width="4"
            stroke-linecap="round"
            opacity=".48"
            fill="none"
          />

          <!-- Side highlight -->
          <ellipse cx="17" cy="39" rx="3" ry="9"
            fill="#fff" opacity=".13"/>

          <!-- Eyes -->
          <g class="eye">
            <ellipse cx="29" cy="38" rx="4.1" ry="5.7"
              fill="#111a0b"/>
            <ellipse cx="47" cy="38" rx="4.1" ry="5.7"
              fill="#111a0b"/>

            <circle cx="30.5" cy="36.5" r="1.6"
              fill="#fff"/>
            <circle cx="48.5" cy="36.5" r="1.6"
              fill="#fff"/>
          </g>

          <!-- Blush -->
            <ellipse cx="19" cy="47" rx="5" ry="3"
            fill="#FF9EBB" opacity=".7"/>

            <ellipse cx="57" cy="47" rx="5" ry="3"
            fill="#FF9EBB" opacity=".7"/>

          <!-- Smile -->
          <path
            d="M33 49 Q38 54 43 49"
            stroke="#263b12"
            stroke-width="2"
            fill="none"
            stroke-linecap="round"
          />

          <!-- Arms -->
          <g class="arm left">
            <ellipse cx="11" cy="45" rx="4" ry="8"
              fill="#B99AFF"/>
          </g>

          <g class="arm right">
            <ellipse cx="65" cy="42" rx="4.5" ry="8"
              fill="#B99AFF"/>
            <circle cx="65" cy="34" r="4"
              fill="#d3c1ff"/>
          </g>

        </g>
      </svg>

    </div>

    <span class="zzz">z Z</span>
    <div id="shjb"></div>
  `;

  document.body.appendChild(el);

  const bubble = el.querySelector("#shjb");

  /* Messages */

  const messages = [
    "Welcome to Yash's portfolio! I handle entertainment. He handles the code. 😎",
    "This human builds AI/ML projects. I'm still waiting for my salary.",
    "Python, NLP, FastAPI, .NET... basically, he speaks robot.",
    "Explore the Projects section. I promise the bugs are mostly under control.",
    "Looking for an AI/ML developer? You've found the right human. 👀",
    "Fun fact: I run on JavaScript. Yash runs on coffee and debugging.",
    "You can drag me around. Finally, someone is giving me a lift!",
    "Check out the experience section. That's where the real work happens.",
    "Still scrolling? Impressive. Your curiosity has excellent stamina.",
    "I was told this website is responsive. Try resizing it. Don't break me!",
    "Yash works with machine learning. I work with emotional damage.",
    "Need a developer? Check the contact section. Don't hire me. I'm expensive.",
    "I tried learning Python. Now I'm a snake with career ambitions.",
    "Behind every great developer is a suspicious number of console.log() statements.",
    "Don't just admire the website. Explore the projects!",
    "404: My lunch break not found.",
    "I'm not lazy. I'm running in energy-saving mode.",
    "Yash builds intelligent systems. I occasionally forget what I was saying.",
    "Click around! There are projects here, not just my handsome face.",
    "If you like what you see, let's build something interesting together!"
  ];


  let bubbleTimer;

  function say(message, duration = 5000) {
    bubble.textContent = message;
    bubble.classList.add("on");

    clearTimeout(bubbleTimer);

    bubbleTimer = setTimeout(() => {
      bubble.classList.remove("on");
    }, duration);
  }

  /* Position */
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

  const setState = (next, duration = 2) => {
    state = next;
    timer = duration;

    el.dataset.s = next;
    el.dataset.d = direction;
  };

  function draw() {
    el.style.transform =
      `translate3d(${x}px,${y}px,0)`;
  }

  /* Random behaviour */
  function chooseBehaviour() {
    const r = Math.random();

    if (r < .48) {
      direction = Math.random() < .5 ? -1 : 1;
      setState("walk", 3 + Math.random() * 4);
    } else if (r < .68) {
      setState("idle", 2 + Math.random() * 3);
    } else if (r < .80) {
      setState("sit", 3 + Math.random() * 3);
    } else if (r < .91) {
      setState("sleep", 5 + Math.random() * 4);
    } else {
      setState("wave", 1.8);
      say(messages[Math.floor(Math.random() * messages.length)]);
    }
  }

  /* Animation loop */
  function tick(now) {
    if (destroyed) return;

    const dt = last
      ? Math.min((now - last) / 1000, .05)
      : 0;

    last = now;

    if (!drag) {
      timer -= dt;

      if (state === "walk") {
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
      }

      else if (state === "climb") {
        y -= 48 * dt;

        if (timer <= 0 || y < innerHeight * .35) {
          velocityY = 0;
          setState("fall", 8);
        }
      }

      else if (state === "fall") {
        const MOON_GRAVITY = 270;
        velocityY += MOON_GRAVITY * dt;
        y += velocityY * dt;

        if (y >= floor()) {
          y = floor();
          velocityY = 0;
          setState("idle", 1.5);
        }
      }

      /* Falling after viewport resize */
      if (
        state !== "fall" &&
        state !== "climb" &&
        y < floor()
      ) {
        velocityY = 0;
        setState("fall", 8);
      }

      if (
        timer <= 0 &&
        !["fall", "climb"].includes(state)
      ) {
        chooseBehaviour();
      }

      draw();
    }

    raf = requestAnimationFrame(tick);
  }

  /* Drag interaction */
  el.addEventListener("pointerdown", e => {
    if (e.button !== undefined && e.button !== 0) return;

    el.setPointerCapture(e.pointerId);

    drag = {
      dx: e.clientX - x,
      dy: e.clientY - y
    };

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


/* =========================================
   BADMAS BHAI — Drop & Moon Gravity System
========================================= */

function drop() {
  if (!drag) return;

  drag = null;
  el.classList.remove("drag");

  if (moved < 6) {
    // Click reaction
    setState("wave", 1.8);
    say("Oye! Don't poke me. I'm a highly sophisticated piece of JavaScript. 😤", 5000);
  } else {
    // Release and fall under Moon gravity
    velocityY = 0;
    setState("fall", 8);
    say("Houston, we have a problem! Moon gravity activated. My landing skills are still in beta. 🌙", 6500);
  }
}

/* Drag event listeners */
el.addEventListener("pointerup", drop);
el.addEventListener("pointercancel", drop);

/* =========================================
   WINDOW RESIZE
========================================= */

function resize() {
  x = Math.max(0, Math.min(x, maxX()));

  if (state !== "fall") {
    y = Math.min(y, floor());
  }

  draw();
}

addEventListener("resize", resize);

/* =========================================
   VISIBILITY MANAGEMENT
========================================= */

function visibilityChange() {
  if (document.hidden) {
    cancelAnimationFrame(raf);
  } else {
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
}

document.addEventListener(
  "visibilitychange",
  visibilityChange
);

/* =========================================
   INITIALIZE BADMAS BHAI
========================================= */

// Initial walking state
setState("walk", 3);
draw();

// Welcome message
setTimeout(() => {
  if (!destroyed) {
    say("Hey! I'm Badmas Bhai. 👋");
  }
}, 1500);

// Start animation
last = performance.now();
raf = requestAnimationFrame(tick);

})();
;
