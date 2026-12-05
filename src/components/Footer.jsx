import { NAV_LINKS, PERSONAL_INFO } from "../data/portfolioData";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="border-t border-[#E7E5E4] bg-[#FAF9F6] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#18181B] text-xs font-bold text-[#FAF9F6]">
            {PERSONAL_INFO.initials}
          </span>
          <div>
            <p className="text-sm font-semibold text-[#18181B]">
              {PERSONAL_INFO.name}
            </p>
            <p className="text-xs text-[#71717A]">
              {PERSONAL_INFO.degree} • {PERSONAL_INFO.college}
            </p>
          </div>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-xs font-medium text-[#52525B] transition-colors hover:text-[#EA580C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-[#71717A]">
          © {CURRENT_YEAR} {PERSONAL_INFO.name}
        </p>
      </div>
    </footer>
  );
}
