import type { Metadata } from "next";
import Link from "next/link";
import { linkClass } from "@/lib/styles";

export const metadata: Metadata = {
  title: "404 — Anton Sukhorada",
};

export default function NotFound() {
  return (
    <main className="stagger flex flex-col max-w-2xl text-neutral-900 dark:text-neutral-200 tracking-tighter lg:text-2xl text-lg lg:pt-12 lg:pl-16 pt-12 p-4 gap-5 lg:gap-8">
      <div className="flex flex-col gap-1.5">
        <h1>404</h1>
        <p>page not found</p>
      </div>
      <p>there's nothing at this address. the link may be old, or mistyped.</p>
      <p>
        everything i have is on the{" "}
        <Link className={linkClass} href="/">
          home page
        </Link>
        .
      </p>
    </main>
  );
}
