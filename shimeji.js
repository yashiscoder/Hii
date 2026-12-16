/* Shimeji-style page mascot: walks, climbs, naps, waves; drag it and it falls. Original art, no images. */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const S = 72, LIME = "#a4ff1a";
  const css = `
#shj{position:fixed;left:0;top:0;width:${S}px;height:${S}px;z-index:60;cursor:grab!important;touch-action:none;user-select:none;will-change:transform}
#shj.drag{cursor:grabbing!important}
#shj .m{width:100%;height:100%;transform-origin:50% 100%;transition:transform .15s}
#shj[data-d="-1"] .m{transform:scaleX(-1)}
#shj[data-s="climb"] .m{transform:rotate(90deg)}
#shj[data-s="climb"][data-d="1"] .m{transform:rotate(-90deg)}
#shj svg{width:100%;height:100%;overflow:visible}
#shj .eye{transform-box:fill-box;transform-origin:center;animation:bl 4s infinite}
#shj[data-s="sleep"] .eye{animation:none;transform:scaleY(.12)}
#shj .fl,#shj .fr{transform-box:fill-box;transform-origin:50% 0}
#shj[data-s="walk"] .fl,#shj[data-s="climb"] .fl{animation:st .35s infinite alternate}
#shj[data-s="walk"] .fr,#shj[data-s="climb"] .fr{animation:st .35s infinite alternate-reverse}
#shj[data-s="walk"] .bd{animation:bob .35s infinite alternate}
#shj[data-s="idle"] .bd,#shj[data-s="sleep"] .bd{animation:br 2.4s ease-in-out infinite}
#shj[data-s="sit"] .bd{transform:scaleY(.86);transform-box:fill-box;transform-origin:50% 100%}
#shj[data-s="fall"] .fl,#shj[data-s="drag"] .fl{animation:fl .25s infinite alternate}
#shj[data-s="fall"] .fr,#shj[data-s="drag"] .fr{animation:fl .25s infinite alternate-reverse}
#shj .arm{transform-box:fill-box;transform-origin:50% 100%;opacity:0}
#shj[data-s="wave"] .arm{opacity:1;animation:wv .3s infinite alternate}
#shj .z{position:absolute;right:-6px;top:-14px;font:700 13px monospace;color:${LIME};opacity:0}
#shj[data-s="sleep"] .z{opacity:1;animation:zz 2s infinite}
#shjb{position:absolute;bottom:${S + 6}px;left:50%;transform:translateX(-50%);white-space:nowrap;background:rgba(20,20,24,.92);color:#f3f3ef;border:1px solid rgba(255,255,255,.2);border-radius:12px;padding:6px 10px;font:12px "DM Mono",monospace;opacity:0;pointer-events:none;transition:opacity .2s}
#shjb.on{opacity:1}
@keyframes bl{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes st{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}
@keyframes bob{to{transform:translateY(-3px)}}
@keyframes br{50%{transform:scale(1.03,.97)}}
@keyframes fl{to{transform:rotate(30deg) translateY(2px)}}
@keyframes wv{from{transform:rotate(-20deg)}to{transform:rotate(30deg)}}
@keyframes zz{0%{transform:translate(0,6px);opacity:0}30%{opacity:1}100%{transform:translate(8px,-10px);opacity:0}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.append(st);
  const el = document.createElement("div"); el.id = "shj"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<div class="m"><svg viewBox="0 0 72 72">
    <ellipse class="fl" cx="26" cy="66" rx="8" ry="5" fill="#6fb800"/><ellipse class="fr" cx="46" cy="66" rx="8" ry="5" fill="#6fb800"/>
    <g class="bd"><path d="M10 40C10 20 22 8 36 8s26 12 26 32c0 14-6 24-26 24S10 54 10 40z" fill="${LIME}"/>
    <path d="M18 24c4-8 12-12 20-11" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g class="eye"><ellipse cx="27" cy="38" rx="4" ry="6" fill="#0b0b0c"/><ellipse cx="45" cy="38" rx="4" ry="6" fill="#0b0b0c"/></g>
    <circle cx="20" cy="47" r="4" fill="#ff7aa8" opacity=".55"/><circle cx="52" cy="47" r="4" fill="#ff7aa8" opacity=".55"/>
    <path d="M32 48q4 4 8 0" stroke="#0b0b0c" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>
    <ellipse class="arm" cx="62" cy="40" rx="5" ry="10" fill="#8fe000"/></svg></div>
    <span class="z">z z</span><div id="shjb"></div>`;
  document.body.append(el);
  const bub = el.querySelector("#shjb");
  const say = (t, ms = 2400) => { bub.textContent = t; bub.classList.add("on"); clearTimeout(say.t); say.t = setTimeout(() => bub.classList.remove("on"), ms); };
  const lines = ["Hi! I'm YK's page buddy 👋", "Check out the projects!", "Yash is open to internships 👀", "Python, NLP, FastAPI, .NET...", "Psst, try dragging me!", "Hire Yash? 😳"];

  const floor = () => innerHeight - S - 6, maxX = () => innerWidth - S;
  let x = innerWidth * 0.2, y = floor(), vy = 0, dir = 1, state = "walk", t = 3, last = 0, drag = null, moved = 0;
  const set = (s, dur) => { state = s; t = dur; el.dataset.s = s; el.dataset.d = dir; };
  const pick = () => {
    const r = Math.random();
    if (r < 0.5) { dir = Math.random() < 0.5 ? -1 : 1; set("walk", 3 + Math.random() * 5); }
    else if (r < 0.7) set("idle", 2 + Math.random() * 2);
    else if (r < 0.85) set("sit", 3 + Math.random() * 3);
    else if (r < 0.95) set("sleep", 5 + Math.random() * 4);
    else { set("wave", 1.6); say(lines[(Math.random() * lines.length) | 0]); }
  };
  const draw = () => { el.style.transform = `translate3d(${x}px,${y}px,0)`; };

  function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    if (!drag) {
      t -= dt;
      if (state === "walk") {
        x += dir * 70 * dt;
        if (x <= 0 || x >= maxX()) {
          x = Math.max(0, Math.min(maxX(), x));
          if (Math.random() < 0.6) { dir = x === 0 ? -1 : 1; set("climb", 2.5 + Math.random() * 2); el.dataset.d = x === 0 ? -1 : 1; }
          else { dir = -dir; el.dataset.d = dir; }
        }
      } else if (state === "climb") {
        y -= 55 * dt;
        if (t <= 0 || y < innerHeight * 0.3) { dir = x < 5 ? 1 : -1; vy = 0; set("fall", 9); }
      } else if (state === "fall") {
        vy += 1700 * dt; y += vy * dt;
        if (y >= floor()) { y = floor(); vy = 0; set("idle", 1.2); }
      }
      if (state !== "fall" && state !== "climb" && y < floor()) { vy = 0; set("fall", 9); }
      if (t <= 0 && !["fall", "climb"].includes(state)) pick();
      draw();
    }
    raf = requestAnimationFrame(tick);
  }

  el.addEventListener("pointerdown", (e) => {
    el.setPointerCapture(e.pointerId); drag = { dx: e.clientX - x, dy: e.clientY - y }; moved = 0;
    el.classList.add("drag"); set("drag", 99); bub.classList.remove("on"); e.preventDefault();
  });
  el.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const nx = e.clientX - drag.dx, ny = e.clientY - drag.dy; moved += Math.abs(nx - x) + Math.abs(ny - y);
    x = Math.max(0, Math.min(maxX(), nx)); y = Math.max(0, Math.min(floor(), ny)); draw();
  });
  const drop = () => {
    if (!drag) return; drag = null; el.classList.remove("drag");
    if (moved < 6) { set("wave", 1.6); say(lines[(Math.random() * lines.length) | 0]); } else { vy = 0; set("fall", 9); }
  };
  el.addEventListener("pointerup", drop); el.addEventListener("pointercancel", drop);
  addEventListener("resize", () => { x = Math.min(x, maxX()); if (state !== "fall") y = Math.min(y, floor()); });
  let raf;
  document.addEventListener("visibilitychange", () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); }
  });
  set("walk", 3); draw(); setTimeout(() => say("Hi! I'm YK's page buddy 👋"), 1200);
  last = performance.now(); raf = requestAnimationFrame(tick);
})();