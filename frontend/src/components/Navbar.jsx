
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/work#skills" },
  { name: "Projects", href: "/work#projects" },
  { name: "Contact", href: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [navigationKey, setNavigationKey] = useState(0);
  const location = useLocation();

  const isContactPage = location.pathname === "/contact";
  const isWorkPage = location.pathname === "/work";


useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 30);
  };

  handleScroll();

  window.addEventListener("scroll", handleScroll, {
    passive: true,
  });

  const sectionIds = isContactPage
    ? []
    : isWorkPage
      ? ["skills", "projects"]
      : ["home", "about"];

  const updateActiveSection = () => {
    if (isContactPage) {
      setActiveSection("contact");
      return;
    }

    if (location.hash) {
      const hash = location.hash.replace("#", "");
      setActiveSection(hash);
      return;
    }

    const visible = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)
      .map((element) => ({
        id: element.id,
        distance: Math.abs(
          element.getBoundingClientRect().top - 120
        ),
      }))
      .sort((a, b) => a.distance - b.distance);

    if (visible.length > 0) {
      setActiveSection(visible[0].id);
    }
  };

  updateActiveSection();

  const observer = new IntersectionObserver(
    updateActiveSection,
    {
      rootMargin: "-100px 0px -55% 0px",
      threshold: [0, 0.1, 0.25, 0.5],
    }
  );

  sectionIds.forEach((id) => {
    const element = document.getElementById(id);
    if (element) observer.observe(element);
  });

  return () => {
    window.removeEventListener("scroll", handleScroll);
    observer.disconnect();
  };
}, [
  location.pathname,
  location.hash,
  isContactPage,
  isWorkPage,
  navigationKey,
]);

 // Smooth section navigation with fixed navbar offset
useEffect(() => {
  if (!location.hash) {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
    return;
  }

  const targetId = location.hash.replace("#", "");

  let firstFrame;
  let secondFrame;

  firstFrame = requestAnimationFrame(() => {
    secondFrame = requestAnimationFrame(() => {
      const target = document.getElementById(targetId);

      if (!target) return;

      const navbarOffset = 100;

      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        navbarOffset;

      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: "smooth",
      });
    });
  });

  return () => {
    cancelAnimationFrame(firstFrame);
    cancelAnimationFrame(secondFrame);
  };
}, [location.pathname, location.hash]);
  // Close mobile menu after navigation
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Lock background scroll
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActiveLink = (link) => {
    if (link.name === "Home") {
      return location.pathname === "/" && activeSection === "home";
    }

    if (link.name === "About") {
      return location.pathname === "/" && activeSection === "about";
    }

    if (link.name === "Skills") {
      return isWorkPage && activeSection === "skills";
    }

    if (link.name === "Projects") {
      return isWorkPage && activeSection === "projects";
    }

    if (link.name === "Contact") {
      return isContactPage;
    }

    return false;
  };

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 lg:px-8"
      >
        <div
          className={`relative mx-auto flex h-[70px] max-w-[1440px] items-center justify-between rounded-2xl border px-5 transition-all duration-500 sm:px-7 ${
            scrolled
              ? "border-emerald-400/20 bg-[#07100c]/95 shadow-[0_10px_40px_rgba(0,255,157,0.09)] backdrop-blur-2xl"
              : "border-white/[0.08] bg-[#080d0a]/75 backdrop-blur-xl"
          }`}
        >
          {/* LOGO */}
          <Link
            to="/"
            className="group relative z-10 shrink-0"
            aria-label="NEXUS Home"
          >
            <span className="text-2xl font-black tracking-[0.16em] text-white sm:text-3xl">
              NEXUS
              <span className="text-emerald-400 transition-all duration-300 group-hover:drop-shadow-[0_0_12px_#00ff9d]">
                .
              </span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.025] p-1.5 shadow-inner shadow-white/[0.02] lg:flex">
            {navLinks.map((link) => {
              const isActive = isActiveLink(link);

              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`relative rounded-full px-4 py-2.5 text-[13px] font-medium tracking-wide transition-colors duration-300 xl:px-5 ${
                    isActive
                      ? "text-emerald-300"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nexus-active-nav"
                      className="absolute inset-0 rounded-full border border-emerald-400/20 bg-emerald-400/[0.10] shadow-[0_0_18px_rgba(0,255,157,0.08)]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  <span className="relative z-10">
                    {link.name}
                  </span>

                  {isActive && (
                    <motion.span
                      layoutId="nexus-active-dot"
                      className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-emerald-400 shadow-[0_0_8px_#00ff9d]"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* LET'S TALK */}
          <Link
            to="/contact"
            className="group hidden items-center gap-2 rounded-full border border-emerald-400/30 bg-gradient-to-r from-emerald-400/10 to-emerald-300/[0.03] px-5 py-3 text-sm font-semibold text-emerald-300 transition-all duration-300 hover:border-emerald-300 hover:bg-emerald-400 hover:text-black hover:shadow-[0_0_30px_rgba(0,255,157,0.25)] lg:inline-flex"
          >
            <Sparkles
              size={15}
              className="transition-transform duration-300 group-hover:rotate-12"
            />
            Let's Talk
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="relative z-[60] rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] p-2.5 text-emerald-400 transition-all hover:bg-emerald-400/15 lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                transition={{ duration: 0.18 }}
                className="block"
              >
                {menuOpen ? <X size={23} /> : <Menu size={23} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        {/* MOBILE FLOATING MENU */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="mx-auto mt-3 max-w-[1440px] overflow-hidden rounded-2xl border border-emerald-400/15 bg-[#07100c]/95 p-4 shadow-[0_15px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl lg:hidden"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link, index) => {
                  const isActive = isActiveLink(link);

                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        to={link.href}
                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition-all ${
                          isActive
                            ? "border border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300"
                            : "text-gray-300 hover:bg-white/[0.04] hover:text-white"
                        }`}
                      >
                        {link.name}

                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#00ff9d]" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}

                <Link
                  to="/contact"
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-emerald-400 py-3.5 text-sm font-bold text-black shadow-[0_0_20px_rgba(0,255,157,0.12)] transition-all hover:bg-emerald-300"
                >
                  <Sparkles size={16} />
                  Let's Talk
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}

export default Navbar;
