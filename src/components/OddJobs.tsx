"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Fly from "@/components/Fly";
import { linkClass } from "@/lib/styles";

// The static host serves a folder's index.html at the folder; `next dev` does not.
const gameUrl = process.env.NODE_ENV === "development" ? "./odd-jobs/index.html" : "./odd-jobs/";

// Drawn, because iOS swaps the "↗" character for an emoji.
function Arrow({ d, className }: { d: string; className: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`inline-block size-[0.8em] align-[-0.02em] ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

// An easter egg: a fly turns up a little after the page has settled, and
// swatting it adds a postscript with the game. Nothing is rendered before that.
export default function OddJobs() {
  const dialog = useRef<HTMLDialogElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);
  const postscript = useRef<HTMLDivElement>(null);
  const [fly, setFly] = useState<"waiting" | "out" | "gone">("waiting");
  const [found, setFound] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setFly("out"), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  // Bring the whole postscript into view, and keep a keyboard visitor's place.
  useEffect(() => {
    if (!found) return;
    playButton.current?.focus({ preventScroll: true });
    postscript.current?.scrollIntoView({ block: "nearest" });
  }, [found]);

  const swat = () => {
    setFound(true);
    window.setTimeout(() => setFly("gone"), 600); // after the splat has played
  };

  const play = () => {
    dialog.current?.showModal();
    setPlaying(true);
  };

  return (
    <>
      {fly === "out" && createPortal(<Fly onSwat={swat} />, document.body)}
      {found && (
        <div ref={postscript} className="scroll-mb-6">
          <p>
            p.s. nice swat. {/* A button is its own box, so the comma needs help to stay on its line. */}
            <span className="whitespace-nowrap">
              <button
                ref={playButton}
                type="button"
                className={`${linkClass} group cursor-pointer`}
                onClick={play}
                aria-haspopup="dialog"
              >
                <svg
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                  className="mr-1 inline-block size-[1.15em] align-[-0.2em] transition-transform group-hover:-rotate-12 group-focus-visible:-rotate-12"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                >
                  <rect x="1.5" y="7.5" width="29" height="17" rx="8.5" strokeWidth="2.6" />
                  <path d="M10 12.5v7M6.5 16h7" strokeWidth="2.4" />
                  <circle cx="20.5" cy="18" r="1.9" fill="currentColor" stroke="none" />
                  <circle cx="24.5" cy="14" r="1.9" fill="currentColor" stroke="none" />
                </svg>
                play odd jobs
              </button>
              ,
            </span>{" "}
            four tiny hand-drawn games.
          </p>
          <dialog
            ref={dialog}
            aria-label="Odd Jobs"
            className="arcade m-auto max-h-none max-w-none bg-neutral-950 text-white backdrop:bg-black/75"
            onClick={(event) => {
              if (event.target === event.currentTarget) dialog.current?.close();
            }}
            onClose={() => setPlaying(false)}
          >
            <div className="flex h-full flex-col">
              <div className="flex h-12 shrink-0 items-center justify-between px-4 text-base tracking-tight">
                <button
                  type="button"
                  className="cursor-pointer py-2 hover:underline"
                  onClick={() => dialog.current?.close()}
                >
                  <Arrow d="M14 8H2M7 3 2 8l5 5" className="mr-1.5" />
                  back to portfolio
                </button>
                <a
                  href={gameUrl}
                  onClick={() => dialog.current?.close()}
                  className="py-2 text-neutral-300 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  open in tab
                  <Arrow d="M4 12 12 4M5.5 4H12v6.5" className="ml-1.5" />
                </a>
              </div>
              {playing && (
                <iframe
                  title="Odd Jobs, four hand-drawn games"
                  className="min-h-0 w-full flex-1"
                  src={gameUrl}
                  onLoad={(event) => {
                    // Let the game use Escape to back out of a repair first.
                    event.currentTarget.contentWindow?.addEventListener("keydown", (key) => {
                      if (key.key === "Escape" && !key.defaultPrevented) dialog.current?.close();
                    });
                  }}
                />
              )}
            </div>
          </dialog>
        </div>
      )}
    </>
  );
}
