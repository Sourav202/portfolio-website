
(() => {
  const quiet = matchMedia("(prefers-reduced-motion: reduce)");
  const idleDelay = 5000;
  let timer, pet, frame;
  function showBunny() {
    if (document.hidden) return;
    const el = (pet = document.createElement("div"));
    el.id = "idle-bunny";
    el.setAttribute("aria-hidden", "true");
    const foot = (x, c) =>
      `<g transform="translate(${x} 67)"><path class="paw ${c}" d="M-6-10V0Q-6 4-2 4H7Q13 3 6-2L5-10"/></g>`;
    el.innerHTML = `<svg viewBox="0 0 106 74" stroke="#000" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" fill="white">
 ${foot(38, "rear far")}${foot(65, "far")}
 <circle cx="13" cy="49" r="7"/>
 <path d="M18 53C18 30 42 24 62 34L76 49Q75 64 59 65H32Q18 65 18 53Z"/><path d="M25 45 C25 41 31 35 35 35 S38 41 43 39 S52 38 50 43 S43 45 40 49 S34 57 32 52 S25 49 25 45 Z" fill="#000" stroke="none"/>
 ${foot(58, "near")}${foot(29, "rear")}
 <g class="face">
 <g class="ear" fill="#000"><path d="M68 30C62 -6 83 -5 77 30"/><path fill="white" d="M62 32C40 4 60 -8 70 28"/></g>
 <g class="snout"><path d="M56 38Q59 31 65 29Q86 22 93 40Q102 55 73 55L64 52" stroke="none"/>
 <path d="M56 38Q58 33 62 31M76 27Q89 27 94 41Q100 54 74 55" fill="none"/>
 <circle cx="94" cy="43" r="2.3" fill="#000" stroke="none"/></g>
 <circle class="eye" cx="80" cy="40" r="2.7" fill="#000" stroke="none"/>
 </g></svg>`;
    el.style.transform = quiet.matches ? "translateX(8px)" : "translateX(-105%)";
    document.body.append(el);
    const grass = document.createElement("div");
    grass.id = "idle-grass";
    grass.setAttribute("aria-hidden", "true");
    grass.innerHTML =
      '<svg viewBox="0 0 32 18"><path d="M5 17Q5 10 1 6Q8 7 12 13Q9 6 14 1Q18 5 18 13Q21 5 29 4Q24 9 24 14L31 11L27 17Z" fill="#91cf67" stroke="#121712" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    el.before(grass);
    let x = -el.offsetWidth * 1.05,
      dir = 1,
      until = 0,
      last = performance.now(),
      state = "walk",
      target,
      limit;
    el.className = state;
    function tick(now) {
      const w = el.offsetWidth,
        end = Math.max(8, innerWidth - w - 8);
      const dt = Math.max(0, Math.min(60, now - last));
      last = now;
      if (limit !== end) {
        limit = end;
        x = Math.min(x, end);
        target = null;
        state = "walk";
        grass.className = "";
      }
      if (state === "walk") {
        if (target === null) {
          // Pick the next grazing spot.

          const start = Math.max(8, x);
          const min = Math.min(w * 1.2, (end - 8) * 0.38);
          if ((dir > 0 ? end - start : start - 8) < min) dir *= -1;
          const room = dir > 0 ? end - start : start - 8;
          target = start + dir * (min + Math.random() * (Math.min(room, w * 3.8) - min));
          grass.style.left = target + w * (dir > 0 ? 0.88 : 0.12) + "px";
        }
        const remaining = Math.abs(target - x);
        if (remaining < w * 0.86) grass.className = "sprout";
        x += dir * Math.min(remaining, w * 0.00052 * dt);
        if (Math.abs(target - x) < 0.01) {
          x = target;
          state = "eating";
          until = now + 3200;
        }
      } else if (now >= until) {
        if (state === "eating") {
          state = "rest";
          until = now + 650;
          grass.className = "";
        } else {
          state = "walk";
          target = null;
        }
      }
      if (el.className !== state) el.className = state;
      el.style.transform = "translateX(" + x + "px) scaleX(" + dir + ")";
      frame = requestAnimationFrame(tick);
    }
    if (quiet.matches) el.className = "rest";
    else frame = requestAnimationFrame(tick);
  }
  function resetIdleTimer() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    document.getElementById("idle-grass")?.remove();
    if (pet) {
      const old = pet;
      pet = null;
      old.className = "leaving";
      setTimeout(() => old.remove(), 230);
    }
    if (!document.hidden) timer = setTimeout(showBunny, idleDelay);
  }
  for (const event of [
    "pointermove",
    "pointerdown",
    "touchstart",
    "keydown",
    "wheel",
    "scroll",
    "visibilitychange",
    "focus",
    "pageshow",
  ])
    window.addEventListener(event, resetIdleTimer, { capture: true, passive: true });
  resetIdleTimer();
})();
