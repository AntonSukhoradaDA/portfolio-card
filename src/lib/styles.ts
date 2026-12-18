// The page column: body text sits one tone below full ink, which is kept for
// the name and the links. Margins are fluid, see .page in globals.css.
export const pageClass =
  "page stagger flex flex-col box-content max-w-[37rem] text-neutral-600 dark:text-neutral-400 tracking-tighter text-lg lg:text-2xl gap-5 lg:gap-8";

export const inkClass = "text-neutral-950 dark:text-white";

export const linkClass = `${inkClass} underline underline-offset-4 hover:underline-offset-[6px] hover:opacity-60 transition-all`;
