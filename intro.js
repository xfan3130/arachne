/* OrbWeaver intro animation
   Plays every time the page loads: the full 3-second version on the first view,
   then a quick 1.5-second version on later loads in the same tab. Click, tap, or any key skips it.
   Skipped automatically for visitors who prefer reduced motion.
   Load this file with a script tag as the first line inside the body (no defer, no async). */
(function () {
  var KEY = "ow-intro-seen";

  var CSS = [
    "html.ow-intro-lock{overflow:hidden}",
    "#ow-intro{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;",
    "background:#0b0c0f;overflow:hidden;",
    "transition:opacity .6s ease,visibility .6s ease}",
    "#ow-intro.is-out{opacity:0;visibility:hidden}",
    "#ow-intro svg{position:relative;z-index:3;width:min(80vw,720px);height:auto;overflow:visible;animation:ow-rise 3s ease-out both}",
    ".ow-stars{position:absolute;left:0;top:0;border-radius:50%;background:transparent;animation:ow-fade 1.2s ease-out both}",
    ".ow-stars--s{width:1px;height:1px}",
    ".ow-stars--b{width:2px;height:2px;animation:ow-fade 1.2s ease-out both,ow-stars-tw 3s ease-in-out 1.2s infinite}",
    "@keyframes ow-fade{from{opacity:0}to{opacity:1}}",
    "@keyframes ow-stars-tw{0%,100%{opacity:1}50%{opacity:.45}}",
    ".ow-planet,.ow-glow{position:absolute;left:50%;top:50%;border-radius:50%;pointer-events:none}",
    ".ow-planet{z-index:2;width:min(44vw,46vh,520px);aspect-ratio:1;transform:translate(-50%,-42%);",
    "background:linear-gradient(180deg,#1c1621 0%,#121016 42%,#0b0c0f 72%);animation:ow-planet 1.6s cubic-bezier(.22,1,.36,1) both}",
    ".ow-glow{z-index:1;width:min(52.8vw,55.2vh,624px);aspect-ratio:1;transform:translate(-50%,-43.3%);",
    "background:conic-gradient(from 275deg,transparent 0deg,#2c46c9 25deg,#b8429f 65deg,#f0749c 95deg,#f2a05e 125deg,transparent 160deg,transparent 360deg);",
    "filter:blur(30px);opacity:.9;animation:ow-glow 2.2s ease-out both}",
    "@keyframes ow-planet{from{opacity:0;transform:translate(-50%,-34%)}to{opacity:1;transform:translate(-50%,-42%)}}",
    "@keyframes ow-glow{0%{opacity:0}60%{opacity:.95}100%{opacity:.85}}",
    "@keyframes ow-rise{from{transform:scale(.96)}to{transform:scale(1)}}",
    "#ow-intro .ow-draw{stroke-dasharray:1;stroke-dashoffset:1;",
    "animation:ow-draw var(--d,.7s) cubic-bezier(.65,0,.35,1) var(--t,0s) forwards}",
    "@keyframes ow-draw{to{stroke-dashoffset:0}}",
    "#ow-intro .ow-spark{transform-box:fill-box;transform-origin:center;opacity:0;transform:scale(0) rotate(-90deg);",
    "animation:ow-spark .6s cubic-bezier(.34,1.56,.64,1) 1.75s forwards,ow-twinkle 1.4s ease-in-out 2.35s infinite}",
    "@keyframes ow-spark{to{opacity:1;transform:scale(1) rotate(0)}}",
    "@keyframes ow-twinkle{0%,100%{opacity:1;transform:scale(1) rotate(0)}50%{opacity:.75;transform:scale(.8) rotate(20deg)}}",
    ".ow-skip{position:absolute;right:24px;bottom:24px;min-height:44px;padding:10px 16px;border-radius:999px;",
    "border:1px solid rgba(242,244,248,.3);background:transparent;color:#c9cfdb;font:500 14px/1 system-ui,sans-serif;cursor:pointer}",
    ".ow-skip:hover{color:#fff;border-color:rgba(242,244,248,.6)}",
    ".ow-skip:focus-visible{outline:2px solid #8ECAF0;outline-offset:2px}",
    "#ow-intro.is-quick svg{animation-duration:1.5s}",
    "#ow-intro.is-quick .ow-stars--s{animation-duration:.6s}",
    "#ow-intro.is-quick .ow-stars--b{animation:ow-fade .6s ease-out both,ow-stars-tw 3s ease-in-out .6s infinite}",
    "#ow-intro.is-quick .ow-planet{animation-duration:.8s}",
    "#ow-intro.is-quick .ow-glow{animation-duration:1.1s}",
    "#ow-intro.is-quick .ow-spark{animation:ow-spark .35s cubic-bezier(.34,1.56,.64,1) .85s forwards,ow-twinkle 1.4s ease-in-out 1.2s infinite}"
  ].join("");

  var K = 1;
  function d(el, t, dur) {
    t = (t * K).toFixed(3); dur = (dur * K).toFixed(3);
    return el.replace("/>", ' class="ow-draw" pathLength="1" style="--t:' + t + "s;--d:" + dur + 's"/>');
  }

  function buildSVG() {
    var ink = "#F2F4F8", orbit = "#8ECAF0", sparkle = "#FFD23F";
    var spokes = [[85,70],[75.3,93.3],[52,103],[28.7,93.3],[19,70],[28.7,46.7],[52,37],[75.3,46.7]];
    var letters = [
      ["-12","M140.5,28 V112 M153,32.5 H198 A18.75,18.75 0 0 1 198,70 H153 M184,83 L218,112"],
      ["-24","M251.5,28 V112 M264,32.5 H305 A18.75,18.75 0 0 1 323.75,51.25 M264,70 H311 A18.75,18.75 0 0 1 311,107.5 H264"],
      ["-36","M358,28 L385.5,112 M388.6,102.5 L413,28 M416.1,37.5 L440.5,112 M443.6,102.5 L468,28"],
      ["-48","M500.5,28 V112 M513,32.5 H572 M513,70 H562 M513,107.5 H572"],
      ["-60","M600,112 L648,28 M652.96,36.7 L696,112 M628.6,82 H667.4"],
      ["-72","M724,28 L772,112 M820,28 L776.96,103.3"],
      ["-84","M852.5,28 V112 M865,32.5 H924 M865,70 H914 M865,107.5 H924"],
      ["-96","M956.5,28 V112 M969,32.5 H1014 A18.75,18.75 0 0 1 1014,70 H969 M1000,83 L1034,112"]
    ];
    var s = '<svg viewBox="-60 0 1020 140" aria-hidden="true" focusable="false">';
    s += '<g transform="translate(10,0)" fill="none" stroke="' + ink + '" stroke-linejoin="round" stroke-linecap="round">';
    s += '<g stroke-width="9" stroke-linecap="butt">';
    s += d('<path d="M56.03,28.19 A42,42 0 0 1 56.03,111.81"/>', 0, 0.7);
    s += d('<path d="M47.97,111.81 A42,42 0 0 1 47.97,28.19"/>', 0, 0.7);
    s += '</g><g stroke-width="2.5">';
    for (var i = 0; i < spokes.length; i++) {
      s += d('<line x1="52" y1="70" x2="' + spokes[i][0] + '" y2="' + spokes[i][1] + '"/>', (0.35 + i * 0.04).toFixed(2), 0.35);
    }
    s += d('<polygon points="64,70 60.5,78.5 52,82 43.5,78.5 40,70 43.5,61.5 52,58 60.5,61.5"/>', 0.6, 0.5);
    s += d('<polygon points="75,70 68.3,86.3 52,93 35.7,86.3 29,70 35.7,53.7 52,47 68.3,53.7"/>', 0.7, 0.5);
    s += '</g>';
    s += d('<ellipse cx="52" cy="70" rx="111" ry="15" transform="rotate(-12 52 70)" stroke="' + orbit + '" stroke-width="5"/>', 1.05, 0.8);
    s += '<path class="ow-spark" d="M160.6,37.9 Q160.6,46.9 169.6,46.9 Q160.6,46.9 160.6,55.9 Q160.6,46.9 151.6,46.9 Q160.6,46.9 160.6,37.9 Z" fill="' + sparkle + '" stroke="none"/>';
    s += '</g><g fill="none" stroke="' + ink + '" stroke-width="9" stroke-linecap="butt" stroke-linejoin="miter">';
    for (var j = 0; j < letters.length; j++) {
      s += d('<path transform="translate(' + letters[j][0] + ',0)" d="' + letters[j][1] + '"/>', (0.55 + j * 0.09).toFixed(2), 0.6);
    }
    s += '</g></svg>';
    return s;
  }

  function stars(count, minA, maxA) {
    var out = [];
    for (var i = 0; i < count; i++) {
      var a = (minA + Math.random() * (maxA - minA)).toFixed(2);
      out.push((Math.random() * 100).toFixed(2) + "vw " + (Math.random() * 100).toFixed(2) + "vh 0 0 rgba(255,255,255," + a + ")");
    }
    return out.join(",");
  }

  function play(force) {
    if (!force) {
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    }
    if (document.getElementById("ow-intro")) return;
    var quick = false;
    try { quick = !!sessionStorage.getItem(KEY); sessionStorage.setItem(KEY, "1"); } catch (e) {}
    K = quick ? 0.5 : 1;
    if (!document.getElementById("ow-intro-style")) {
      var style = document.createElement("style");
      style.id = "ow-intro-style";
      style.textContent = CSS;
      document.head.appendChild(style);
    }
    var root = document.documentElement;
    var overlay = document.createElement("div");
    overlay.id = "ow-intro";
    if (quick) overlay.className = "is-quick";
    overlay.innerHTML = '<div class="ow-stars ow-stars--s"></div><div class="ow-stars ow-stars--b"></div>' +
      '<div class="ow-glow"></div><div class="ow-planet"></div>' +
      buildSVG() + '<button class="ow-skip" type="button">Skip intro</button>';
    overlay.querySelector(".ow-stars--s").style.boxShadow = stars(160, 0.25, 0.75);
    overlay.querySelector(".ow-stars--b").style.boxShadow = stars(28, 0.6, 1);
    (document.body || root).appendChild(overlay);
    root.classList.add("ow-intro-lock");

    var finished = false;
    function done() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      document.removeEventListener("keydown", done);
      overlay.classList.add("is-out");
      setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        root.classList.remove("ow-intro-lock");
      }, 650);
    }
    var timer = setTimeout(done, quick ? 1500 : 3100);
    overlay.addEventListener("click", done);
    document.addEventListener("keydown", done);
  }

  window.orbweaverIntro = play;
  play(false);
})();
