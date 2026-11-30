import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { AMBASSADORS, HOME_CITY } from "./globeData";
import { getLandDots } from "./globeLand";
import { asset } from "@/lib/asset";

/**
 * Globe — the interactive 3D globe in the home hero.
 *
 * Land is a field of dots on a sphere, drawn on a 2D canvas (no 3D library,
 * so it adds only a few KB). Gold arcs run from Atlanta to cities around the
 * world. It turns slowly on its own; drag to spin it (a swipe sideways on a
 * phone, which leaves vertical swipes free to scroll the page).
 *
 * Fills its parent, which must be square and positioned. The sphere is a
 * CSS-painted disc (colours come from the tokens in tailwind.css) and the
 * canvas on top draws only the dots, arcs and markers.
 *
 * It only animates while it is on screen, and for visitors who ask for
 * reduced motion it stays still and moves only when dragged.
 */

const TAU = Math.PI * 2;
const rad = (deg) => (deg * Math.PI) / 180;

// Points over the whole sphere (about 30% land). A smaller globe on a phone
// gets fewer, so it stays light.
const DOTS_LARGE = 15000;
const DOTS_SMALL = 8000;
const SMALL_SIZE = 560; // canvas width in px below which the globe counts as small
const SPHERE = 0.43; // sphere radius as a share of the canvas width
const DOT_SHADES = 6; // dots fade towards the edge in this many steps
const ARC_STEPS = 40;

const START_LON = rad(-35); // Atlantic: the Americas, Europe and Africa
const REST_TILT = rad(20); // looking slightly down on the northern hemisphere
const MAX_TILT = rad(62);
const SPIN_SPEED = rad(6); // per second
const SPIN_RESUME_AFTER = 1.4; // seconds after letting go
const INTRO_SECONDS = 2.6;
const INTRO_TURN = rad(100);

const toVector = ({ lat, lon }) => {
  const la = rad(lat);
  const lo = rad(lon);
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
};

/** Points along the great circle from `a` to `b`, lifted off the surface. */
const buildArc = (a, b) => {
  const angle = Math.acos(Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
  const lift = 0.05 + 0.12 * (angle / Math.PI);
  const points = new Float32Array((ARC_STEPS + 1) * 3);
  for (let i = 0; i <= ARC_STEPS; i++) {
    const t = i / ARC_STEPS;
    const wa = Math.sin((1 - t) * angle) / Math.sin(angle);
    const wb = Math.sin(t * angle) / Math.sin(angle);
    const height = 1 + lift * Math.sin(Math.PI * t);
    for (let k = 0; k < 3; k++) points[i * 3 + k] = (a[k] * wa + b[k] * wb) * height;
  }
  return points;
};

const HOME_VECTOR = toVector(HOME_CITY);
const ARCS = AMBASSADORS.map((city) => buildArc(HOME_VECTOR, toVector(city)));
const CITY_VECTORS = AMBASSADORS.map(toVector);
const CHIP_TILTS = [-4, 3, -3, 4, -2, 3, -3, 2, -4];

/** The same angle, shifted by whole turns to lie within half a turn of 0. */
const wrapAngle = (a) => a - TAU * Math.round(a / TAU);

/** A design token from tailwind.css, so the globe follows the brand colours. */
const token = (name, fallback) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

const Globe = () => {
  const sphereRef = useRef(null);
  const canvasRef = useRef(null);
  const chipRefs = useRef([]);
  const controls = useRef(null); // focus(i) / release(), set by the effect
  const [active, setActive] = useState(null); // ambassador whose card is open

  useEffect(() => {
    const sphere = sphereRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const ink = token("--color-ink", "#01324b");
    const gold = token("--color-gold", "#cbac4d");
    const white = token("--color-white", "#fbfeff");

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    // The land dots in use, chosen in resize() once the size is known.
    let totalDots = 0;
    let dots = new Float32Array(0);
    let dotCount = 0;
    let spacing = 0; // between dots, in radians
    let shades = [];
    const shadeCounts = new Int32Array(DOT_SHADES);
    const arcScreen = new Float32Array((ARC_STEPS + 1) * 3); // x, y, visible

    const s = {
      size: 0,
      dpr: 1,
      lon: START_LON,
      lat: REST_TILT,
      vLon: 0,
      vLat: 0,
      spin: 0, // 0 (still) to 1 (full auto-turn)
      idle: SPIN_RESUME_AFTER,
      time: 0,
      intro: motionQuery.matches ? INTRO_SECONDS : 0,
      dragging: false,
      focus: null, // index of the ambassador the globe is locked on
      hold: false, // a greeting is hovered or focused: stop turning so it can be clicked
      targetLon: 0,
      targetLat: 0,
      lastX: 0,
      lastY: 0,
      lastMove: 0,
      onScreen: false,
      frame: 0,
      last: 0,
    };

    // Scratch output of project(): x and y on the sphere (-1 to 1) and depth
    // (1 facing us, below 0 hidden behind the globe).
    const out = [0, 0, 0];
    let cosL = 1;
    let sinL = 0;
    let cosP = 1;
    let sinP = 0;
    const project = (x, y, z) => {
      const x1 = x * cosL - z * sinL;
      const z1 = x * sinL + z * cosL;
      out[0] = x1;
      out[1] = y * cosP - z1 * sinP;
      out[2] = y * sinP + z1 * cosP;
    };

    const draw = () => {
      const { size } = s;
      const R = size * SPHERE;
      const cx = size / 2;
      const cy = size / 2;
      const unit = Math.max(0.75, R / 366); // 1 at the desktop size

      const introLeft = s.intro < INTRO_SECONDS ? 1 - s.intro / INTRO_SECONDS : 0;
      const turn = INTRO_TURN * introLeft ** 3; // starts turned away, eases in
      const lon = s.lon - turn;
      cosL = Math.cos(lon);
      sinL = Math.sin(lon);
      cosP = Math.cos(s.lat);
      sinP = Math.sin(s.lat);

      ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Land: dots, fainter and smaller towards the edge. Batched by shade.
      shadeCounts.fill(0);
      for (let i = 0; i < dotCount; i++) {
        project(dots[i * 3], dots[i * 3 + 1], dots[i * 3 + 2]);
        const depth = out[2];
        if (depth <= 0.03) continue;
        const shade = Math.min(DOT_SHADES - 1, Math.floor(depth * DOT_SHADES));
        const list = shades[shade];
        const at = shadeCounts[shade]++ * 3;
        list[at] = cx + R * out[0];
        list[at + 1] = cy - R * out[1];
        list[at + 2] = depth;
      }
      const dotRadius = Math.max(1.1, R * spacing * 0.25);
      ctx.fillStyle = ink;
      for (let shade = 0; shade < DOT_SHADES; shade++) {
        const list = shades[shade];
        ctx.globalAlpha = 0.2 + 0.72 * ((shade + 0.5) / DOT_SHADES) ** 0.8;
        ctx.beginPath();
        for (let k = 0; k < shadeCounts[shade]; k++) {
          const r = dotRadius * (0.45 + 0.55 * list[k * 3 + 2]);
          ctx.moveTo(list[k * 3] + r, list[k * 3 + 1]);
          ctx.arc(list[k * 3], list[k * 3 + 1], r, 0, TAU);
        }
        ctx.fill();
      }

      // Arcs from Atlanta. A point is hidden when it is behind the globe;
      // lifted points can still show past the edge.
      const projectArc = (points) => {
        for (let i = 0; i <= ARC_STEPS; i++) {
          project(points[i * 3], points[i * 3 + 1], points[i * 3 + 2]);
          arcScreen[i * 3] = cx + R * out[0];
          arcScreen[i * 3 + 1] = cy - R * out[1];
          arcScreen[i * 3 + 2] = out[2] >= 0 || out[0] * out[0] + out[1] * out[1] > 1 ? 1 : 0;
        }
      };
      const traceArc = (from, to) => {
        let pen = false;
        for (let i = from; i <= to; i++) {
          if (!arcScreen[i * 3 + 2]) {
            pen = false;
          } else if (pen) {
            ctx.lineTo(arcScreen[i * 3], arcScreen[i * 3 + 1]);
          } else {
            ctx.moveTo(arcScreen[i * 3], arcScreen[i * 3 + 1]);
            pen = true;
          }
        }
      };

      const animate = !motionQuery.matches;
      ctx.strokeStyle = gold;
      ARCS.forEach((points, k) => {
        projectArc(points);
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 1.4 * unit;
        ctx.beginPath();
        traceArc(0, ARC_STEPS);
        ctx.stroke();

        // A brighter streak travelling out from Atlanta.
        if (!animate) return;
        const head = (s.time * 0.3 + k * 0.173) % 1.6;
        const from = Math.max(0, Math.floor((head - 0.28) * ARC_STEPS));
        const to = Math.min(ARC_STEPS, Math.ceil(head * ARC_STEPS));
        if (to - from < 1) return;
        ctx.globalAlpha = 0.95;
        ctx.lineWidth = 2.4 * unit;
        ctx.beginPath();
        traceArc(from, to);
        ctx.stroke();
      });

      // Markers. Atlanta is larger and, when motion is allowed, pulses.
      const marker = (vector, radius, big) => {
        project(vector[0], vector[1], vector[2]);
        const depth = out[2];
        if (depth <= 0.05) return;
        const x = cx + R * out[0];
        const y = cy - R * out[1];
        const fade = Math.min(1, (depth - 0.05) / 0.25);

        if (big && animate) {
          const t = (s.time % 2.6) / 2.6;
          ctx.globalAlpha = (1 - t) * 0.7 * fade;
          ctx.strokeStyle = gold;
          ctx.lineWidth = 1.6 * unit;
          ctx.beginPath();
          ctx.arc(x, y, (radius + t * 20) * unit, 0, TAU);
          ctx.stroke();
        }

        ctx.globalAlpha = fade;
        ctx.fillStyle = gold;
        ctx.beginPath();
        ctx.arc(x, y, radius * unit, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = white;
        ctx.lineWidth = (big ? 2 : 1.5) * unit;
        ctx.stroke();
      };
      CITY_VECTORS.forEach((vector) => marker(vector, 3.4, false));
      marker(HOME_VECTOR, 6, true);

      ctx.globalAlpha = 1;

      // Greetings: real elements, moved to their city every frame. They fade
      // out towards the edge and hide behind the globe (and while their card
      // is open).
      CITY_VECTORS.forEach((vector, i) => {
        const chip = chipRefs.current[i];
        if (!chip) return;
        project(vector[0], vector[1], vector[2]);
        const depth = out[2];
        const shown = depth > 0.12 && s.focus !== i;
        chip.style.transform = `translate(${cx + R * out[0]}px, ${cy - R * out[1]}px)`;
        chip.style.opacity = shown ? String(Math.min(1, (depth - 0.12) / 0.3)) : "0";
        chip.style.visibility = shown ? "visible" : "hidden";
        chip.style.zIndex = String(Math.round(depth * 100));
      });
    };

    /*
     * Loop. Runs only while something is moving and the globe is on screen;
     * otherwise it draws once and stops, so an idle or hidden globe costs
     * nothing.
     */
    const turning = () =>
      s.focus !== null &&
      (Math.abs(s.targetLon - s.lon) > 0.001 || Math.abs(s.targetLat - s.lat) > 0.001);

    const wantsFrames = () =>
      s.dragging ||
      turning() ||
      !motionQuery.matches ||
      Math.abs(s.vLon) > 0.005 ||
      Math.abs(s.vLat) > 0.005;

    const tick = (now) => {
      s.frame = 0;
      const dt = Math.min(0.05, Math.max(0, (now - s.last) / 1000));
      s.last = now;

      if (!motionQuery.matches) {
        s.time += dt;
        if (s.intro < INTRO_SECONDS) s.intro += dt;
      }

      if (s.focus !== null && !s.dragging) {
        // Locked on an ambassador: ease their city to the front and hold.
        const ease = motionQuery.matches ? 1 : Math.min(1, dt * 4.5);
        s.lon += (s.targetLon - s.lon) * ease;
        s.lat += (s.targetLat - s.lat) * ease;
      } else if (!s.dragging) {
        s.lon += s.vLon * dt;
        s.lat = Math.min(MAX_TILT, Math.max(-MAX_TILT, s.lat + s.vLat * dt));
        const friction = Math.exp(-dt * 3.2);
        s.vLon *= friction;
        s.vLat *= friction;
        s.idle += dt;

        if (!motionQuery.matches) {
          const target = s.idle > SPIN_RESUME_AFTER && !s.hold ? 1 : 0;
          s.spin += (target - s.spin) * Math.min(1, dt * 1.5);
          s.lon += SPIN_SPEED * s.spin * dt;
          s.lat += (REST_TILT - s.lat) * Math.min(1, dt * 0.8);
        }
      }

      draw();
      if (s.onScreen && wantsFrames()) s.frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (s.frame || !s.size || !s.onScreen || document.hidden) return;
      s.last = performance.now();
      s.frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const size = sphere.parentElement.clientWidth;
      if (!size) return;
      s.size = size;
      s.dpr = Math.min(window.devicePixelRatio || 1, size < SMALL_SIZE ? 1.5 : 2);

      const wanted = size < SMALL_SIZE ? DOTS_SMALL : DOTS_LARGE;
      if (wanted !== totalDots) {
        totalDots = wanted;
        dots = getLandDots(wanted);
        dotCount = dots.length / 3;
        spacing = Math.sqrt((4 * Math.PI) / wanted);
        shades = Array.from({ length: DOT_SHADES }, () => new Float32Array(dotCount * 3));
      }
      canvas.width = Math.round(size * s.dpr);
      canvas.height = Math.round(size * s.dpr);
      draw();
      start();
    };

    // Dragging: pointer events cover mouse, pen and touch. Touch only turns
    // sideways (the page keeps vertical swipes, see `touch-pan-y` below).
    const onDown = (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (s.focus !== null) {
        s.focus = null;
        setActive(null);
      }
      s.dragging = true;
      s.vLon = 0;
      s.vLat = 0;
      s.spin = 0;
      s.lastX = event.clientX;
      s.lastY = event.clientY;
      s.lastMove = event.timeStamp;
      sphere.setPointerCapture?.(event.pointerId);
      start();
    };
    const onMove = (event) => {
      if (!s.dragging) return;
      const R = s.size * SPHERE;
      const dx = event.clientX - s.lastX;
      const dy = event.clientY - s.lastY;
      const dt = Math.max(0.008, (event.timeStamp - s.lastMove) / 1000);
      s.lastX = event.clientX;
      s.lastY = event.clientY;
      s.lastMove = event.timeStamp;

      s.lon -= dx / R;
      s.vLon = s.vLon * 0.5 + (-dx / R / dt) * 0.5;
      if (event.pointerType !== "touch") {
        s.lat = Math.min(MAX_TILT, Math.max(-MAX_TILT, s.lat + dy / R));
        s.vLat = s.vLat * 0.5 + (dy / R / dt) * 0.5;
      }
      if (motionQuery.matches) draw();
    };
    const onUp = (event) => {
      if (!s.dragging) return;
      s.dragging = false;
      s.idle = 0;
      // Stopped before letting go, or reduced motion: no fling.
      if (motionQuery.matches || event.timeStamp - s.lastMove > 90) {
        s.vLon = 0;
        s.vLat = 0;
      }
      start();
    };

    sphere.addEventListener("pointerdown", onDown);
    sphere.addEventListener("pointermove", onMove);
    sphere.addEventListener("pointerup", onUp);
    sphere.addEventListener("pointercancel", onUp);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(sphere.parentElement);

    const visibility = new IntersectionObserver(([entry]) => {
      s.onScreen = entry.isIntersecting;
      if (s.onScreen) start();
    });
    visibility.observe(sphere.parentElement);

    const onVisibilityChange = () => start();
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Switching reduced motion on or off while the page is open.
    const onMotionChange = () => {
      s.spin = 0;
      s.idle = 0;
      draw();
      start();
    };
    motionQuery.addEventListener("change", onMotionChange);

    controls.current = {
      focus: (i) => {
        const city = AMBASSADORS[i];
        s.intro = INTRO_SECONDS;
        s.focus = i;
        s.vLon = 0;
        s.vLat = 0;
        s.spin = 0;
        s.targetLon = s.lon + wrapAngle(rad(city.lon) - s.lon);
        s.targetLat = Math.min(MAX_TILT, Math.max(-MAX_TILT, rad(city.lat)));
        draw();
        start();
      },
      hold: (on) => {
        s.hold = on;
        start();
      },
      release: () => {
        s.focus = null;
        s.idle = 0;
        draw();
        start();
      },
    };

    return () => {
      controls.current = null;
      cancelAnimationFrame(s.frame);
      s.frame = 0;
      sphere.removeEventListener("pointerdown", onDown);
      sphere.removeEventListener("pointermove", onMove);
      sphere.removeEventListener("pointerup", onUp);
      sphere.removeEventListener("pointercancel", onUp);
      resizeObserver.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  // Escape closes the card.
  useEffect(() => {
    if (active === null) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const open = (i) => {
    setActive(i);
    controls.current?.focus(i);
  };
  const close = () => {
    setActive(null);
    controls.current?.release();
  };

  const person = active === null ? null : AMBASSADORS[active];

  return (
    <>
      {/* The sphere itself: soft ocean, a glow, and the area you can drag. */}
      <div
        ref={sphereRef}
        aria-hidden="true"
        className="pointer-events-auto absolute inset-[7%] cursor-grab touch-pan-y rounded-full bg-[radial-gradient(circle_at_34%_28%,var(--color-white),var(--color-blue-50)_52%,var(--color-blue-100)_100%)] shadow-[0_0_0_1px_var(--color-blue-100),0_0_56px_-10px_rgb(147_213_246/0.55)] select-none active:cursor-grabbing"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full"
      />

      {/* Greetings pinned to each ambassador's city (moved by the effect). */}
      {AMBASSADORS.map((ambassador, i) => (
        <button
          key={ambassador.city}
          ref={(el) => (chipRefs.current[i] = el)}
          type="button"
          lang={ambassador.lang}
          aria-label={`${ambassador.hello} Meet our ambassador from ${ambassador.city}`}
          onClick={() => open(i)}
          onPointerEnter={() => controls.current?.hold(true)}
          onPointerLeave={() => controls.current?.hold(false)}
          onFocus={() => controls.current?.hold(true)}
          onBlur={() => controls.current?.hold(false)}
          className="group pointer-events-auto absolute top-0 left-0 size-0 cursor-pointer border-0 bg-transparent p-0 outline-none"
          style={{ visibility: "hidden" }}
        >
          <span className="absolute bottom-0 -left-px h-3.5 w-0.5 rounded-pill bg-ink/40" />
          <span
            className="absolute bottom-3.5 left-0 block -translate-x-1/2 rounded-card px-3.5 py-1.5 text-copy font-bold whitespace-nowrap text-ink shadow-card transition-[scale,box-shadow] group-hover:scale-110 group-hover:shadow-lift group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-gold-text sm:text-item"
            style={{ background: ambassador.color, rotate: `${CHIP_TILTS[i % CHIP_TILTS.length]}deg` }}
          >
            {ambassador.hello}
          </span>
        </button>
      ))}

      {/* The ambassador card: opens over the globe's centre, where their city
          turns to. */}
      {person && (
        <div
          role="dialog"
          aria-label={`${person.name} from ${person.city}`}
          className="pointer-events-auto absolute top-1/2 left-1/2 z-[200] w-[min(320px,86%)] -translate-x-1/2 -translate-y-[calc(100%+18px)]"
        >
          <div className="relative animate-pop overflow-hidden rounded-[22px] bg-white text-left shadow-float">
            <div className="h-2" style={{ background: person.color }} />
            <div className="flex items-start gap-4 p-5 pr-11">
              {person.photo ? (
                <img
                  src={asset(person.photo)}
                  alt=""
                  className="size-16 shrink-0 rounded-pill border-[3px] object-cover"
                  style={{ borderColor: person.color }}
                />
              ) : (
                <span
                  className="flex size-16 shrink-0 items-center justify-center rounded-pill border-[3px] bg-blue-50 text-label text-meta"
                  style={{ borderColor: person.color }}
                >
                  Photo
                </span>
              )}
              <div className="flex min-w-0 flex-col gap-1.5">
                <span lang={person.lang} className="text-h3 leading-tight font-bold text-ink">
                  {person.hello}
                </span>
                <span className="text-small text-ink-soft">
                  I’m <strong className="font-semibold text-ink">{person.name}</strong>, from {person.city}. Welcome to GTIA!
                </span>
                <span className="text-label text-meta">{person.intro}</span>
                <span
                  className="mt-1 self-start rounded-pill px-2.5 py-1 text-caption font-bold tracking-label text-ink uppercase"
                  style={{ background: person.color }}
                >
                  {person.language}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-3 flex size-8 cursor-pointer items-center justify-center rounded-pill border-0 bg-blue-25 text-ink transition-colors hover:bg-blue-50"
              autoFocus
            >
              <X className="size-4" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
          <span className="mx-auto -mt-2.5 block size-[18px] rotate-45 bg-white" aria-hidden="true" />
        </div>
      )}
    </>
  );
};

export default Globe;
