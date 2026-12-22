"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface PublicNavbarProps {
  activeSection?: string;
}

const NAV_LINKS = [
  { href: "/#home", section: "home", label: "Beranda" },
  { href: "/#tentang", section: "tentang", label: "Tentang" },
  { href: "/#villa", section: "villa", label: "Villa" },
  { href: "/#fasilitas", section: "fasilitas", label: "Fasilitas" },
  { href: "/#galeri", section: "galeri", label: "Galeri" },
  { href: "/#kontak", section: "kontak", label: "Kontak" },
];

export default function PublicNavbar({ activeSection: explicitActive }: PublicNavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(explicitActive || "home");

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const syncStaticSection = () => {
      if (explicitActive) {
        setActiveSection(explicitActive);
      } else if (pathname === "/book" || pathname === "/book-preview") {
        setActiveSection("reservasi");
      } else if (pathname === "/gallery") {
        setActiveSection("galeri");
      } else if (pathname === "/accommodation") {
        setActiveSection("villa");
      } else if (pathname === "/facilities") {
        setActiveSection("fasilitas");
      }
    };

    syncStaticSection();

    const isHomePage = pathname === "/" && !explicitActive;

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      if (!isHomePage) return;

      const sections = ["home", "tentang", "villa", "fasilitas", "galeri", "kontak"];
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname, explicitActive]);

  const isCurrent = (section: string) => activeSection === section;

  const linkClass = (section: string) =>
    `font-label text-xs uppercase tracking-widest transition-all duration-300 pb-1 ${
      isCurrent(section)
        ? "text-primary border-b-2 border-tertiary font-semibold"
        : "text-on-surface-variant hover:text-primary hover:border-b-2 hover:border-primary/30"
    }`;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 w-full bg-[#FAF9F9]/92 backdrop-blur-xl border-b border-outline/10 transition-shadow duration-300 ${
          scrolled || mobileMenuOpen ? "shadow-sm" : ""
        }`}
      >
        <nav
          aria-label="Navigasi utama"
          className={`px-5 sm:px-6 md:px-16 max-w-container-max-width mx-auto flex justify-between items-center transition-all duration-300 ${
            scrolled ? "py-3.5 md:py-4" : "py-4 md:py-6"
          }`}
        >
          <Link
            href="/"
            className="font-headline text-xl sm:text-2xl md:text-3xl text-primary font-semibold tracking-tighter whitespace-nowrap"
          >
            d Zain al Mansion
          </Link>

          <div className="hidden lg:flex space-x-8 items-center">
            {NAV_LINKS.map((item) => (
              <Link key={item.section} href={item.href} className={linkClass(item.section)}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center">
            <Link
              href="/book"
              className="bg-primary text-on-primary font-label text-xs tracking-widest px-7 py-3 rounded-md hover:bg-tertiary hover:text-white transition-all duration-300 shadow-sm font-semibold active:scale-95"
            >
              RESERVASI
            </Link>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden text-primary min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-lg hover:bg-primary/5 active:bg-primary/10 transition-colors"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </nav>

        {/* Mobile / Tablet menu with smooth accordion glide attached directly to navbar */}
        <div
          id="mobile-nav-drawer"
          data-open={mobileMenuOpen}
          className="accordion-content lg:hidden bg-[#FAF9F9] border-t border-outline/10"
        >
          <div className="accordion-inner">
            <div className="px-5 sm:px-6 pt-3 pb-6 flex flex-col gap-1 shadow-xl">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.section}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-label text-sm py-3 px-2 rounded-lg border-b border-outline/10 transition-colors flex items-center justify-between ${
                    isCurrent(item.section)
                      ? "text-primary font-semibold bg-primary/5"
                      : "text-on-surface-variant hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="material-symbols-outlined text-base opacity-40">
                    chevron_right
                  </span>
                </Link>
              ))}
              <Link
                href="/book"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-primary text-on-primary font-label text-xs tracking-widest text-center py-3.5 mt-4 rounded-lg font-semibold hover:bg-tertiary transition-colors active:scale-[0.98]"
              >
                RESERVASI SEKARANG
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Backdrop overlay when mobile menu is open */}
      <div
        aria-hidden="true"
        onClick={() => setMobileMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px] lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />
    </>
  );
}
