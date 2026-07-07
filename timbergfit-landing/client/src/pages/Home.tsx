/**
 * TimBergFit Landing Page — REAL CONTENT ONLY
 * No AI. No placeholders. Just Tim + clients + results.
 * Dark warm charcoal + burnished gold + Playfair Display + DM Sans
 */
import { useEffect, useState } from "react";
import { Instagram, Menu, X, ChevronRight } from "lucide-react";

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    const elements = document.querySelectorAll(".fade-up");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ─── Nav ─────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.12_0.015_55/0.95)] backdrop-blur-xl border-b border-[oklch(0.25_0.015_55)]"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        <a href="#" className="flex items-center gap-3">
          <img
            src="/manus-storage/timbergfit-logo_fa17732b.png"
            alt="TimBergFit"
            className="w-9 h-9 object-contain"
          />
          <span
            className="font-bold text-lg tracking-wide"
            style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.72 0.14 75)" }}
          >
            TimBergFit
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: "About", href: "#about" },
            { label: "Results", href: "#results" },
            { label: "Coaching", href: "#coaching" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm font-medium tracking-wide text-[oklch(0.75_0.01_80)] hover:text-[oklch(0.72_0.14_75)] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://www.instagram.com/timbergfit/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold text-sm px-5 py-2.5"
          >
            DM "START"
          </a>
        </nav>

        <button
          className="md:hidden text-[oklch(0.94_0.01_80)] p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[oklch(0.14_0.015_55)] border-t border-[oklch(0.25_0.015_55)] px-6 py-6 flex flex-col gap-5">
          {[
            { label: "About", href: "#about" },
            { label: "Results", href: "#results" },
            { label: "Coaching", href: "#coaching" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium text-[oklch(0.85_0.01_80)]"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://www.instagram.com/timbergfit/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold text-sm text-center py-3"
          >
            DM "START" — Start Coaching
          </a>
        </div>
      )}
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center md:items-center overflow-hidden bg-[oklch(0.12_0.015_55)]">
      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src="/manus-storage/tim-results_e91c22c3.jpg"
          alt="Tim Berg"
          className="w-full h-full object-contain object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.10_0.015_55/0.96)] via-[oklch(0.10_0.015_55/0.75)] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.10_0.015_55/0.96)] via-[oklch(0.10_0.015_55/0.2)] to-transparent" />
      </div>

      <div className="relative z-10 container pb-16 md:pb-28 pt-28 md:pt-32 px-4 md:px-6">
        <div className="max-w-2xl">
          <div className="section-label mb-4 md:mb-6 flex items-center gap-3 text-xs md:text-sm">
            <span className="inline-block w-6 md:w-8 h-px bg-[oklch(0.72_0.14_75)]" />
            Fat Loss Specialist · 1:1 Coaching
          </div>

          <h1 className="display-headline text-[clamp(2.2rem,6vw,5.5rem)] leading-tight md:leading-tight mb-4 md:mb-6">
            No Excuses.<br />
            No Restarting.<br />
            <em className="text-[oklch(0.72_0.14_75)] not-italic">Just Results.</em>
          </h1>

          <p className="text-[oklch(0.75_0.01_80)] text-base md:text-lg leading-relaxed mb-8 md:mb-10 max-w-lg font-light">
            My clients don't rely on willpower. They rely on structure. Accountability. Clear standards. Execution. That's why they win.
          </p>

          <div className="flex flex-col xs:flex-row gap-3 md:gap-4">
            <a
              href="https://www.instagram.com/timbergfit/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center justify-center gap-2 text-sm"
            >
              <Instagram size={16} />
              DM "START" — Apply Now
            </a>
            <a href="#results" className="btn-ghost-gold inline-flex items-center justify-center gap-2 text-sm">
              See Results
              <ChevronRight size={16} />
            </a>
          </div>

          <p className="mt-12 text-sm italic text-[oklch(0.55_0.02_65)]" style={{ fontFamily: "'Playfair Display', serif" }}>
            "Consistency becomes more important than motivation."
          </p>
        </div>
      </div>

      <div className="absolute bottom-6 md:bottom-8 right-4 md:right-8 hidden md:flex flex-col items-center gap-2 text-[oklch(0.45_0.02_65)] z-20">
        <span className="section-label text-[0.65rem]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[oklch(0.72_0.14_75)] to-transparent" />
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl">
          <div className="section-label mb-4 fade-up">About Tim</div>
          <h2
            className="display-headline text-[clamp(2rem,4vw,3.2rem)] mb-6 fade-up"
            style={{ transitionDelay: "80ms" }}
          >
            I Help Men Get Lean.<br />
            <em className="text-[oklch(0.72_0.14_75)]">And Build Discipline.</em>
          </h2>
          <div className="gold-rule mb-8 fade-up" style={{ transitionDelay: "120ms" }} />

          <div className="space-y-5 text-[oklch(0.75_0.01_80)] leading-relaxed fade-up" style={{ transitionDelay: "160ms" }}>
            <p>
              I'm Tim Berg. I went from soft to shredded — not because I had better genetics, but because I built a system and refused to quit.
            </p>
            <p>
              Now I help other men do the same. My approach is simple: <strong className="text-[oklch(0.94_0.01_80)]">structure, accountability, and clear standards</strong>. No motivation. No willpower. Just execution.
            </p>
            <p>
              Christ first. Discipline always. That's the foundation.
            </p>
          </div>

          <blockquote
            className="mt-8 pl-5 border-l-2 border-[oklch(0.72_0.14_75)] italic text-[oklch(0.65_0.02_70)] fade-up"
            style={{ fontFamily: "'Playfair Display', serif", transitionDelay: "200ms" }}
          >
            "If you're tired of restarting, DM me 'START.'"
          </blockquote>

          <a
            href="https://www.instagram.com/timbergfit/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-2 mt-10 text-sm fade-up"
            style={{ transitionDelay: "240ms" }}
          >
            <Instagram size={15} />
            Follow @timbergfit
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Results / Client Transformations ─────────────────────────────────────────
function Results() {
  const transformations = [
    {
      img: "/manus-storage/client1_2058e3c4.jpg",
      alt: "Client transformation",
    },
    {
      img: "/manus-storage/client2_e27d3aa3.png",
      alt: "Before and after transformation",
    },
    {
      img: "/manus-storage/client3_40e1847a.png",
      alt: "Client progress photos",
    },
  ];

  return (
    <section id="results" className="py-24 md:py-32 bg-[oklch(0.10_0.015_55)]">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <div className="section-label mb-4 fade-up">Real Results</div>
          <h2
            className="display-headline text-[clamp(2rem,4vw,3.2rem)] fade-up"
            style={{ transitionDelay: "80ms" }}
          >
            My Clients Win<br />
            <em className="text-[oklch(0.72_0.14_75)]">Because They Finish.</em>
          </h2>
          <div className="gold-rule mt-6 fade-up" style={{ transitionDelay: "120ms" }} />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {transformations.map((t, i) => (
            <div
              key={i}
              className="fade-up overflow-hidden"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <img
                src={t.img}
                alt={t.alt}
                className="w-full h-auto object-cover aspect-square md:aspect-auto hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-2xl fade-up" style={{ transitionDelay: "300ms" }}>
          <p className="text-[oklch(0.75_0.01_80)] leading-relaxed mb-6">
            Structure beats willpower. Accountability beats motivation. Clear standards beat excuses.
          </p>
          <p className="text-[oklch(0.75_0.01_80)] leading-relaxed">
            My clients don't restart every Monday. They finish what they start.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Coaching ─────────────────────────────────────────────────────────────────
function Coaching() {
  const pillars = [
    {
      title: "Structure",
      desc: "Clear nutrition plan. Clear training. Clear standards. No guessing.",
    },
    {
      title: "Accountability",
      desc: "Daily check-ins. Real feedback. I'm here when you want to quit.",
    },
    {
      title: "Discipline",
      desc: "Consistency over motivation. Systems over willpower. Execution over excuses.",
    },
  ];

  return (
    <section id="coaching" className="py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <div className="section-label mb-4 fade-up">1:1 Coaching</div>
          <h2
            className="display-headline text-[clamp(2rem,4vw,3.2rem)] fade-up"
            style={{ transitionDelay: "80ms" }}
          >
            You Don't Need<br />
            <em className="text-[oklch(0.72_0.14_75)]">More Motivation.</em>
          </h2>
          <div className="gold-rule mt-6 fade-up" style={{ transitionDelay: "120ms" }} />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {pillars.map((p, i) => (
            <div
              key={i}
              className="fade-up border border-[oklch(0.22_0.015_55)] p-8 hover:border-[oklch(0.72_0.14_75/0.4)] transition-all"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <h3
                className="text-[oklch(0.94_0.01_80)] font-bold text-xl mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {p.title}
              </h3>
              <p className="text-[oklch(0.65_0.02_65)] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center fade-up">
          <p className="text-[oklch(0.65_0.02_65)] mb-6 text-sm uppercase tracking-widest">
            Limited spots available
          </p>
          <a
            href="https://www.instagram.com/timbergfit/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-2 text-sm"
          >
            <Instagram size={15} />
            Apply for 1:1 Coaching
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function FinalCTA() {
  return (
    <section className="py-24 md:py-32 bg-[oklch(0.10_0.015_55)]">
      <div className="container text-center max-w-3xl mx-auto">
        <div className="section-label mb-6 fade-up">Ready?</div>
        <h2
          className="display-headline text-[clamp(2.2rem,5vw,4rem)] mb-6 fade-up"
          style={{ transitionDelay: "80ms" }}
        >
          Stop Restarting.<br />
          <em className="text-[oklch(0.72_0.14_75)]">Start Finishing.</em>
        </h2>
        <div className="gold-rule max-w-xs mx-auto mb-8 fade-up" style={{ transitionDelay: "120ms" }} />
        <p
          className="text-[oklch(0.70_0.01_80)] text-lg leading-relaxed mb-10 fade-up"
          style={{ transitionDelay: "160ms" }}
        >
          DM me "START" on Instagram. Limited spots. Real coaching. Real results.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center fade-up" style={{ transitionDelay: "200ms" }}>
          <a
            href="https://www.instagram.com/timbergfit/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center justify-center gap-2 text-sm"
          >
            <Instagram size={16} />
            DM "START"
          </a>
          <a
            href="https://linktr.ee/timbergfit"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost-gold inline-flex items-center justify-center gap-2 text-sm"
          >
            All Links
            <ChevronRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-[oklch(0.20_0.015_55)] py-10">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img
            src="/manus-storage/timbergfit-logo_fa17732b.png"
            alt="TimBergFit"
            className="w-7 h-7 object-contain"
          />
          <span
            className="font-bold text-base text-[oklch(0.72_0.14_75)]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            TimBergFit
          </span>
        </div>

        <p className="text-[oklch(0.45_0.02_65)] text-xs text-center">
          © {new Date().getFullYear()} TimBergFit. Christ first. Discipline always.
        </p>

        <div className="flex items-center gap-5">
          <a
            href="https://www.instagram.com/timbergfit/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[oklch(0.50_0.02_65)] hover:text-[oklch(0.72_0.14_75)] transition-colors"
          >
            <Instagram size={18} />
          </a>
          <a
            href="https://linktr.ee/timbergfit"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[oklch(0.50_0.02_65)] hover:text-[oklch(0.72_0.14_75)] transition-colors text-xs font-medium"
          >
            Linktree
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Home() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-[oklch(0.12_0.015_55)]">
      <Nav />
      <Hero />
      <About />
      <Results />
      <Coaching />
      <FinalCTA />
      <Footer />
    </div>
  );
}
