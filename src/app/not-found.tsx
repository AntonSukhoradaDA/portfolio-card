import type { Metadata } from "next";
import Link from "next/link";
import { inkClass, linkClass, pageClass } from "@/lib/styles";

export const metadata: Metadata = {
  title: "404 — Anton Sukhorada",
};

export default function NotFound() {
  return (
    <main className={pageClass}>
      <div>
        <h1 className={inkClass}>404</h1>
        <p>page not found</p>
      </div>
      <p>there’s nothing at this address. the link may be old, or mistyped.</p>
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
