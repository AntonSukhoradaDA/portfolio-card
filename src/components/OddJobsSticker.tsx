// The game's own single-stroke lettering, copied from `letters` in
// public/odd-jobs/index.html: each pair of digits is a point on a nine by ten grid.
const LETTERS: Record<string, string> = {
  P: "09005071735515",
  L: "000979",
  A: "091530405479 1666",
  Y: "004570 4539",
  "!": "3035 3839",
};

// Follows the game's `label`: every letter gets its own lean, hop and stretch.
function handLetter(text: string, size: number) {
  const advance = (char: string) => (char === " " ? 5.7 : char === "!" ? 6 : 10.5);
  const sy = size / 9;
  const sx = sy * 0.82;
  const strokes: string[] = [];
  let pos = 0;
  [...text].forEach((char, i) => {
    const hop = Math.sin((i + 1) * 41) * 0.7;
    const lean = 0.09 + 0.14 * Math.cos(i * 14);
    for (const stroke of (LETTERS[char] ?? "").split(" ")) {
      const points: string[] = [];
      for (let n = 0; n < stroke.length; n += 2) {
        const u = Number(stroke[n]);
        const v = Number(stroke[n + 1]);
        const x = (pos + u + lean * (4 - v)) * sx;
        const y = ((v - 4.5) * (1 + 0.07 * Math.sin(i * 8)) + hop + (u - 4) * 0.083 * Math.sin(i * 41)) * sy;
        points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
      }
      if (points.length) strokes.push(`M${points.join("L")}`);
    }
    pos += advance(char);
  });
  return strokes.join("");
}

// The game's `plate`: a box whose corners and edges are a little off.
const plate = (x: number, y: number, w: number, h: number) =>
  [
    [x + 4, y],
    [x + w * 0.4, y - 0.8],
    [x + w - 5, y],
    [x + w, y + 4],
    [x + w - 0.5, y + h - 4],
    [x + w - 4, y + h],
    [x + 6, y + h + 0.6],
    [x, y + h - 3],
    [x - 0.6, y + 5],
  ]
    .map((point) => point.join(","))
    .join(" ");

const INK = "#050505";
const PLAY = handLetter("PLAY!", 27);
const TILE = plate(8, 14, 86, 86);
const LABEL = plate(84, 36, 144, 52);
const BOIL = [2, 7, 13];

// The link to Odd Jobs, drawn the way the game draws: its icon taped next to a
// yellow plate, thick ink outlines, and edges that never sit quite straight.
// The roughness is a displacement filter; hovering steps through three of them,
// which is the "boil" of hand-drawn animation.
export default function OddJobsSticker() {
  return (
    <svg viewBox="0 0 236 110" className="odd-sticker" aria-hidden="true">
      <defs>
        {BOIL.map((seed, i) => (
          <filter key={seed} id={`odd-boil-${i + 1}`} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed={seed} result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.5" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        ))}
        <clipPath id="odd-tile">
          <polygon points={TILE} />
        </clipPath>
      </defs>
      <g className="odd-boil" strokeLinejoin="round" strokeLinecap="round">
        <g className="odd-plate">
          <polygon points={LABEL} fill="#fff" stroke="#fff" strokeWidth="11" />
          <polygon points={LABEL} fill="#ffee00" stroke={INK} strokeWidth="4.5" />
          <path d={PLAY} transform="translate(110 62)" fill="none" stroke={INK} strokeWidth="4.8" />
        </g>
        <g className="odd-tile">
          <polygon points={TILE} fill="#fff" stroke="#fff" strokeWidth="11" />
          <image href="./odd-jobs/icon-512.png" x="7" y="13" width="88" height="88" clipPath="url(#odd-tile)" />
          <polygon points={TILE} fill="none" stroke={INK} strokeWidth="4.5" />
          <rect
            x="29"
            y="6"
            width="44"
            height="15"
            rx="1.5"
            transform="rotate(-7 51 13)"
            fill="#fff3c4"
            fillOpacity="0.93"
            stroke={INK}
            strokeWidth="2.2"
          />
        </g>
      </g>
    </svg>
  );
}
