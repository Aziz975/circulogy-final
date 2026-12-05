import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";

// Top-level menu. Items with `children` become dropdown groups.
const NAV_ITEMS = [
  { name: "Home", path: "/" },
  { name: "Technology", path: "/technology", plus: true },
  {
    name: "Company",
    children: [
      { name: "Our Impact", path: "/impact" },
      { name: "Pledge", path: "/pledge" },
      { name: "Investor Relations", path: "/investor-relations" },
      { name: "Services", path: "/services" },
    ],
  },
  {
    name: "Resources",
    children: [
      { name: "Blog", path: "/blog" },
      { name: "News & Press", path: "/news-press" },
      { name: "Events", path: "/events" },
      { name: "Partnerships", path: "/partnerships" },
    ],
  },
  { name: "Career", path: "/career" },
  { name: "About Us", path: "/about" },
];

// "/blog" is also active on "/blog/my-post"
const matches = (pathname, path) =>
  path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);

function NavLinks({ onNavigate }) {
  const [openMenu, setOpenMenu] = useState(null); // name of the open dropdown, or null
  const navRef = useRef(null);
  const location = useLocation();

  // Back to initial position: close every dropdown + the mobile/tablet menu
  const closeAll = () => {
    setOpenMenu(null);
    onNavigate?.();
  };

  // Close dropdowns on outside click/tap and Escape
  useEffect(() => {
    const handleOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };
    const handleKey = (event) => {
      if (event.key === "Escape") setOpenMenu(null);
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  // Also reset on any route change (covers browser back/forward)
  useEffect(() => {
    setOpenMenu(null);
  }, [location.pathname]);

  const linkBase =
    "text-[16px] font-bold transition-colors duration-200 hover:text-[#35a99b] xl:text-[17px]";

  return (
    <nav
      ref={navRef}
      className="flex w-full flex-col items-start gap-1 lg:w-auto lg:flex-row lg:items-center lg:gap-8 xl:gap-[42px]"
    >
      {NAV_ITEMS.map((item) => {
        /* ---------------- Dropdown groups ---------------- */
        if (item.children) {
          const isOpen = openMenu === item.name;
          const isActive = item.children.some((c) => matches(location.pathname, c.path));
          const panelId = `nav-panel-${item.name.toLowerCase()}`;

          return (
            <div key={item.name} className="relative w-full lg:w-auto">
              <button
                type="button"
                onClick={() => setOpenMenu(isOpen ? null : item.name)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className={`flex w-full items-center justify-between gap-1 py-3 lg:w-auto lg:justify-start lg:py-0 ${linkBase} ${
                  isActive || isOpen ? "text-[#35a99b]" : "text-white"
                }`}
              >
                <span>{item.name}</span>
                <ChevronDown
                  size={17}
                  strokeWidth={2}
                  className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                />
              </button>

              {/* MOBILE + TABLET: inline accordion (pushes content down) */}
              <div
                id={panelId}
                className={`grid transition-all duration-300 lg:hidden ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <ul className="mb-2 ml-1 border-l border-white/10 pl-3">
                    {item.children.map((child) => {
                      const active = matches(location.pathname, child.path);
                      return (
                        <li key={child.path}>
                          <Link
                            to={child.path}
                            onClick={closeAll}
                            tabIndex={isOpen ? 0 : -1}
                            className={`block rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors duration-200 hover:text-[#35a99b] ${
                              active ? "text-[#35a99b]" : "text-white/90"
                            }`}
                          >
                            {child.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* DESKTOP: floating panel */}
              <div
                className={`absolute left-0 top-full z-[100] mt-3 hidden w-max min-w-[200px] origin-top rounded-xl border border-white/10 bg-[#202020] p-2 shadow-xl transition-all duration-300 lg:block ${
                  isOpen
                    ? "visible translate-y-0 scale-100 opacity-100"
                    : "invisible -translate-y-2 scale-95 opacity-0"
                }`}
              >
                {item.children.map((child) => {
                  const active = matches(location.pathname, child.path);
                  return (
                    <Link
                      key={child.path}
                      to={child.path}
                      onClick={closeAll}
                      tabIndex={isOpen ? 0 : -1}
                      className={`block rounded-lg px-4 py-3 text-[15px] font-medium transition-colors duration-200 hover:bg-white/10 hover:text-[#35a99b] ${
                        active ? "bg-white/10 text-[#35a99b]" : "text-white"
                      }`}
                    >
                      {child.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        }

        /* ---------------- Normal links ---------------- */
        return (
          <Link
            key={item.name}
            to={item.path}
            onClick={closeAll}
            className={`flex w-full items-center gap-1 py-3 lg:w-auto lg:py-0 ${linkBase} ${
              matches(location.pathname, item.path) ? "text-[#35a99b]" : "text-white"
            }`}
          >
            <span>{item.name}</span>
            {item.plus && <span className="text-[17px] font-normal">+</span>}
          </Link>
        );
      })}
    </nav>
  );
}

export default NavLinks;
