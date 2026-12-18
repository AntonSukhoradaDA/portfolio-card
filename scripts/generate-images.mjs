// Regenerates the static images in src/app: the link-preview card, the iOS
// home-screen icon and favicon.ico. They are committed as files (rather than
// generated routes) so the static export serves them with real extensions.
//
//   yarn generate:images
import { readFile, writeFile } from "node:fs/promises";
import { ImageResponse } from "next/og.js";

const app = new URL("../src/app/", import.meta.url);
const inter = await readFile(
  new URL("../node_modules/@fontsource/inter/files/inter-latin-500-normal.woff", import.meta.url),
);
const fonts = [{ name: "Inter", data: inter, style: "normal", weight: 500 }];

const el = (style, children) => ({ type: "div", props: { style, children } });

async function png(element, width, height) {
  const response = new ImageResponse(element, { width, height, fonts });
  return Buffer.from(await response.arrayBuffer());
}

// Link-preview card: the page's first lines, set the same way as the site.
const card = el(
  {
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "88px 96px",
    background: "#0a0a0a",
    color: "#a3a3a3",
    fontFamily: "Inter",
    fontSize: 68,
    letterSpacing: "-0.05em",
    lineHeight: 1.25,
  },
  [
    el({ display: "flex", flexDirection: "column" }, [
      el({ display: "flex", color: "#ffffff" }, "Anton Sukhorada"),
      el({ display: "flex" }, "senior software engineer"),
    ]),
    el(
      { display: "flex", fontSize: 40, color: "#ffffff" },
      el({ display: "flex", borderBottom: "3px solid #ffffff", paddingBottom: 6 }, "antonsukhorada.dev"),
    ),
  ],
);

// The "a" from icon.svg. iOS rounds the corners itself, so that one is full-bleed.
const mark = (size, round) =>
  el(
    {
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#000000",
      color: "#ffffff",
      borderRadius: round ? size / 2 : 0,
      fontFamily: "Inter",
      fontSize: size * 0.66,
      paddingBottom: size * 0.08,
    },
    "a",
  );

// An .ico file is a small directory followed by the images; PNG entries are allowed.
function ico(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);
  let offset = 6 + 16 * entries.length;
  const directory = entries.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size, 0);
    entry.writeUInt8(size, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });
  return Buffer.concat([header, ...directory, ...entries.map((entry) => entry.data)]);
}

await writeFile(new URL("opengraph-image.png", app), await png(card, 1200, 630));
await writeFile(new URL("apple-icon.png", app), await png(mark(180, false), 180, 180));
const faviconSizes = [16, 32, 48];
const faviconPngs = await Promise.all(faviconSizes.map((size) => png(mark(size, true), size, size)));
await writeFile(new URL("favicon.ico", app), ico(faviconSizes.map((size, i) => ({ size, data: faviconPngs[i] }))));

console.log("wrote opengraph-image.png, apple-icon.png, favicon.ico to src/app");
