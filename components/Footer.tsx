import React from "react";
import { useLocale } from "../i18n/LocaleContext";

const Footer: React.FC = () => {
  const { t, locale } = useLocale();

  const cvPath =
    locale === "pt-BR"
      ? "/matheus-goes-curriculo.pdf"
      : "/matheus-goes-resume.pdf";

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/matheusvmg/",
    },
    {
      name: "GitHub",
      url: "https://github.com/matheusvmg",
    },
    {
      name: "Substack",
      url: "https://mvmg.substack.com",
    },
  ];

  return (
    <footer
      className="py-16 md:py-32 px-6 bg-eggplant text-white overflow-hidden relative"
      id="contact"
    >
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-8xl font-black mb-10 md:mb-16 leading-[1.1] tracking-tighter">
          {t.footer.heading1} <br />
          {t.footer.heading2}{" "}
          <span className="text-spring-green italic font-light">
            {t.footer.headingHighlight}
          </span>
        </h2>

        <div className="mb-12 md:mb-24">
          <a
            className="text-xl md:text-4xl font-light hover:text-spring-green transition-colors underline decoration-spring-green/30 underline-offset-[12px] decoration-2 break-all sm:break-normal"
            href="mailto:goes.software.dev@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            goes.software.dev@gmail.com
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-5xl mx-auto border-t border-white/10 pt-10 md:pt-16">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              className="group flex flex-col items-center gap-3"
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="text-[10px] font-bold tracking-[0.4em] uppercase group-hover:text-spring-green transition-colors">
                {link.name}
              </span>
              <div className="w-1 h-1 bg-spring-green rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </a>
          ))}
          <a
            href={cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3"
          >
            <span className="flex items-center gap-2 text-[10px] font-bold tracking-[0.4em] uppercase group-hover:text-spring-green transition-colors">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              {t.footer.cvLabel}
            </span>
            <div className="w-1 h-1 bg-spring-green rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </a>
        </div>

        <div className="mt-20 md:mt-40 flex flex-col md:flex-row justify-between items-center gap-8 text-white/40 text-[9px] font-bold uppercase tracking-[0.3em]">
          <p>{t.footer.copyright}</p>
          <button
            className="hover:text-white transition-colors flex items-center gap-3 group"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            {t.footer.backToTop}
            <span className="material-symbols-outlined text-sm group-hover:-translate-y-1 transition-transform">
              north
            </span>
          </button>
        </div>
      </div>

      {/* Decorative BG element */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-white/5 rounded-full blur-[60px] md:blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
    </footer>
  );
};

export default Footer;
