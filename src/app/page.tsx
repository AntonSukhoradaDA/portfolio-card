import DiceIcon from "@/components/DiceIcon";
import { yearsOfExperience } from "@/lib/experience";
import { linkClass } from "@/lib/styles";

// Structured data so search engines can tie this page to the person.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anton Sukhorada",
  url: "https://antonsukhorada.dev",
  jobTitle: "Senior Software Engineer",
  address: { "@type": "PostalAddress", addressLocality: "Kyiv", addressCountry: "UA" },
  sameAs: ["https://linkedin.com/in/sukhorada-anton/", "https://github.com/AntonSukhoradaDA"],
};

export default function Home() {
  const years = yearsOfExperience();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <main className="stagger flex flex-col max-w-2xl text-neutral-900 dark:text-neutral-200 tracking-tighter lg:text-2xl text-lg lg:pt-12 lg:pl-16 pt-12 p-4 gap-5 lg:gap-8">
        <div className="flex flex-col gap-1.5">
          <h1>Anton Sukhorada</h1>
          <p>senior software engineer</p>
        </div>
        <p>
          with {years} years of experience, i've built and shipped software in corporations, startups, and as an
          entrepreneur.
        </p>
        <div className="flex flex-col gap-1">
          <p>currently i'm working as senior full-stack engineer</p>
          <p>and living in Kyiv.</p>
        </div>
        <p>
          i'm also building{" "}
          <a
            className={linkClass}
            href="https://monomakh.app/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Monomakh app"
          >
            <DiceIcon className="dice inline-block w-[0.9em] h-[0.9em] align-[-0.1em] mr-1" />
            monomakh
          </a>{" "}
          - an online property-trading board game to play with friends.
        </p>
        <ul className="flex flex-col gap-2 lg:gap-3 list-none">
          <li>
            business enquiries on{" "}
            <a
              className={linkClass}
              href="https://linkedin.com/in/sukhorada-anton/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Anton on LinkedIn"
            >
              linkedin
            </a>
            .
          </li>
          <li>
            my work can be found on{" "}
            <a
              className={linkClass}
              href="https://github.com/AntonSukhoradaDA"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Anton on GitHub"
            >
              github
            </a>
            .
          </li>
          <li>
            contact me at{" "}
            <a className={linkClass} href="mailto:antonsukhorada@gmail.com" aria-label="Email Anton">
              antonsukhorada@gmail.com
            </a>
            .
          </li>
        </ul>
        <div className="flex flex-col gap-1">
          <p>cheers,</p>
          <p>Anton</p>
        </div>
      </main>
    </>
  );
}
