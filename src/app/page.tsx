import DiceIcon from "@/components/DiceIcon";
import OopsArcade from "@/components/OopsArcade";
import { yearsOfExperience } from "@/lib/experience";
import { inkClass, linkClass, pageClass } from "@/lib/styles";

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
      <main className={pageClass}>
        <div>
          <h1 className={inkClass}>Anton Sukhorada</h1>
          <p>senior software engineer</p>
        </div>
        <p>
          with {years} years of experience, i’ve built and shipped software in corporations, startups, and as an
          entrepreneur.
        </p>
        <p>
          currently i’m working as senior full-stack engineer
          <br />
          and living in Kyiv.
        </p>
        <p>
          i’m also building{" "}
          <a
            className={linkClass}
            href="https://monomakh.app/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Monomakh app"
          >
            <DiceIcon className="dice inline-block w-[0.9em] h-[0.9em] align-[-0.1em] mr-1" />
            monomakh
          </a>
          {"\u00a0"}— an online property-trading board game to play with friends.
        </p>
        <OopsArcade />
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
        <p>
          cheers,
          <br />
          Anton
        </p>
      </main>
    </>
  );
}
