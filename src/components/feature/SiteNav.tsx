import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import SiteLogo from "@/components/feature/SiteLogo";

const sections = [
  { id: "about", label: "About me" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "web-work", label: "Web work" },
  { id: "skills", label: "Skills" },
  { id: "resume", label: "Resume" },
];

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jump = (id: string) => {
    setOpen(false);
    if (location.pathname === "/") {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }
    navigate(`/#${id}`);
  };

  const goHome = () => {
    setOpen(false);
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? "bg-background-50/95 border-b border-primary-200/60 backdrop-blur"
          : "bg-background-50/70 border-b border-transparent"
      }`}
    >
      <div className="w-full px-4 md:px-8 h-20 md:h-[92px] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={goHome}
          className="group flex items-center gap-3 cursor-pointer text-left"
        >
          <SiteLogo className="h-14 w-auto md:h-[68px]" />
          <span className="hidden md:flex h-9 w-[1px] bg-primary-200" />
          <span className="hidden md:block text-[10px] uppercase tracking-[0.3em] text-foreground-500">
            Biochemistry
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-6">
          {sections.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => jump(item.id)}
              className="cursor-pointer text-[10px] uppercase tracking-[0.22em] text-foreground-600 hover:text-primary-500 transition-colors whitespace-nowrap"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => jump("contact")}
            className="hidden sm:inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary-500 px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] text-background-50 hover:bg-primary-600 transition-colors whitespace-nowrap"
          >
            Contact me
          </button>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full border border-primary-200 text-foreground-800 cursor-pointer"
          >
            <i className={open ? "ri-close-line text-lg" : "ri-menu-line text-lg"} />
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-primary-200/60 bg-background-50 px-4 pb-5 pt-3">
          <div className="flex flex-col">
            {sections.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jump(item.id)}
                className="cursor-pointer border-b border-primary-100 py-3 text-left text-[11px] uppercase tracking-[0.24em] text-foreground-700"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => jump("contact")}
              className="mt-4 cursor-pointer rounded-full bg-primary-500 px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-background-50"
            >
              Contact me
            </button>
          </div>
        </div>
      )}
    </header>
  );
}