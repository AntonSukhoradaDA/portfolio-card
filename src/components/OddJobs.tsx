"use client";

import { useRef, useState } from "react";
import { linkClass } from "@/lib/styles";

// The static host serves a folder's index.html at the folder; `next dev` does not.
const gameUrl = process.env.NODE_ENV === "development" ? "./odd-jobs/index.html" : "./odd-jobs/";

export default function OddJobs() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    dialog.current?.showModal();
    setPlaying(true);
  };

  return (
    <div>
      <p>
        need a break?{" "}
        <button
          type="button"
          className={`${linkClass} group cursor-pointer whitespace-nowrap`}
          onClick={play}
          aria-haspopup="dialog"
        >
          <svg
            viewBox="0 0 32 32"
            aria-hidden="true"
            className="mr-1 inline-block size-[1.06em] align-[-0.18em] transition-transform group-hover:rotate-12 group-focus-visible:rotate-12"
            fill="currentColor"
          >
            <g transform="rotate(-42 16 16)">
              <rect
                x="0.5"
                y="8.5"
                width="31"
                height="15"
                rx="7.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <rect x="12" y="12" width="8" height="8" rx="1" />
              {[6, 26].map((x) => (
                <g key={x}>
                  <circle cx={x} cy="14" r="1.35" />
                  <circle cx={x} cy="18" r="1.35" />
                </g>
              ))}
            </g>
          </svg>
          play odd jobs
        </button>{" "}
        — four tiny hand-drawn games.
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
              ← back to portfolio
            </button>
            <a
              href={gameUrl}
              onClick={() => dialog.current?.close()}
              className="py-2 text-neutral-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              open in tab ↗
            </a>
          </div>
          {playing && (
            <iframe
              title="Odd Jobs — four hand-drawn games"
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
  );
}
