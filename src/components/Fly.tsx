"use client";

import { useEffect, useRef } from "react";
import { inkClass } from "@/lib/styles";

type Point = { x: number; y: number };

const EDGE = 28; // landings stay this far inside the viewport
const HOPS = 6; // flights before it settles for good, so the page goes quiet again
const DODGES = 3; // times it gets away from an approaching cursor before it tires
const BURST = [0, 45, 90, 135, 180, 225, 270, 315];

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

// A fly on the screen. It comes in from the side, sits most of the time, hops a
// few times and then stays put. A cursor that gets close shoos it, but only a
// few times, so it can always be caught. With reduced motion it only sits.
export default function Fly({ onSwat }: { onSwat: () => void }) {
  const button = useRef<HTMLButtonElement>(null);
  const bug = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = button.current;
    const svg = bug.current;
    if (!el || !svg) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pos: Point = { x: window.innerWidth + 40, y: window.innerHeight * rand(0.15, 0.7) };
    let from = pos;
    let bend = pos;
    let to = pos;
    let turn = -90;
    let started = 0;
    let duration = 0;
    let flying = false;
    let held = false;
    let swatted = false;
    let hops = 0;
    let dodges = 0;
    let frame = 0;
    let timer = 0;

    const place = () => {
      el.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      svg.style.transform = `rotate(${turn}deg)`;
    };

    // Somewhere to land: clear of the theme toggle and a real hop away.
    const spot = (): Point => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      let point = pos;
      for (let tries = 0; tries < 24; tries++) {
        point = { x: rand(EDGE, w - EDGE), y: rand(EDGE, h - EDGE) };
        const onToggle = point.x > w - 120 && point.y < 96;
        if (!onToggle && Math.hypot(point.x - pos.x, point.y - pos.y) > 200) break;
      }
      return point;
    };

    const rest = () => {
      window.clearTimeout(timer);
      if (still || held || swatted || hops >= HOPS) return;
      timer = window.setTimeout(takeOff, rand(2600, 6000));
    };

    const land = () => {
      window.cancelAnimationFrame(frame);
      flying = false;
      delete el.dataset.flying;
      pos = {
        x: clamp(pos.x, EDGE, window.innerWidth - EDGE),
        y: clamp(pos.y, EDGE, window.innerHeight - EDGE),
      };
      place();
      rest();
    };

    const fly = (now: number) => {
      const t = Math.min(1, (now - started) / duration);
      const e = 1 - (1 - t) ** 3; // leaves fast, slows into the landing
      const u = 1 - e;
      const dx = 2 * u * (bend.x - from.x) + 2 * e * (to.x - bend.x);
      const dy = 2 * u * (bend.y - from.y) + 2 * e * (to.y - bend.y);
      const length = Math.hypot(dx, dy) || 1;
      // A small sideways jitter that fades out at both ends of the flight.
      const jitter = Math.sin(e * Math.PI) * (Math.sin(now / 41) + 0.6 * Math.sin(now / 17)) * 4;
      pos = {
        x: u * u * from.x + 2 * u * e * bend.x + e * e * to.x - (dy / length) * jitter,
        y: u * u * from.y + 2 * u * e * bend.y + e * e * to.y + (dx / length) * jitter,
      };
      if (t < 0.98) turn = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      place();
      if (t < 1) frame = window.requestAnimationFrame(fly);
      else {
        hops++;
        land();
      }
    };

    const takeOff = () => {
      window.clearTimeout(timer);
      from = pos;
      to = spot();
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const distance = Math.hypot(dx, dy) || 1;
      const curve = rand(-0.35, 0.35) * distance;
      bend = { x: (from.x + to.x) / 2 - (dy / distance) * curve, y: (from.y + to.y) / 2 + (dx / distance) * curve };
      duration = clamp(distance / 0.5, 450, 1500);
      started = performance.now();
      turn = (Math.atan2(bend.y - from.y, bend.x - from.x) * 180) / Math.PI + 90;
      flying = true;
      el.dataset.flying = "";
      frame = window.requestAnimationFrame(fly);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (still || flying || held || swatted || dodges >= DODGES || event.pointerType !== "mouse") return;
      if (Math.hypot(event.clientX - pos.x, event.clientY - pos.y) < 70) {
        dodges++;
        takeOff();
      }
    };
    // A keyboard visitor gets a target that holds still.
    const onFocus = () => {
      if (!el.matches(":focus-visible")) return;
      held = true;
      land();
    };
    const onBlur = () => {
      held = false;
      rest();
    };
    const onResize = () => {
      if (!flying) land();
    };
    const onClick = () => {
      swatted = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      delete el.dataset.flying;
      el.dataset.swatted = "";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);
    el.addEventListener("focus", onFocus);
    el.addEventListener("blur", onBlur);
    el.addEventListener("click", onClick);

    if (still) {
      pos = spot();
      turn = rand(-180, 180);
      place();
    } else {
      takeOff();
    }

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      el.removeEventListener("focus", onFocus);
      el.removeEventListener("blur", onBlur);
      el.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <button ref={button} type="button" className={`fly ${inkClass}`} aria-label="swat the fly" onClick={onSwat}>
      <svg ref={bug} viewBox="0 0 32 32" aria-hidden="true">
        <g className="fly-bug">
          <path
            d="M13 13 8 9.5M12.5 17l-6 .5M13 21l-4.5 4.5M19 13l5-3.5M19.5 17l6 .5M19 21l4.5 4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <ellipse className="fly-wing fly-wing-l" cx="16" cy="21.5" rx="3.4" ry="7.5" />
          <ellipse className="fly-wing fly-wing-r" cx="16" cy="21.5" rx="3.4" ry="7.5" />
          <ellipse cx="16" cy="18" rx="4" ry="7" fill="currentColor" />
          <circle cx="16" cy="9" r="3.2" fill="currentColor" />
        </g>
        <g className="fly-burst" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          {BURST.map((angle) => (
            <path key={angle} d="M16 -1v-6" transform={`rotate(${angle + 22.5} 16 16)`} />
          ))}
        </g>
      </svg>
    </button>
  );
}
