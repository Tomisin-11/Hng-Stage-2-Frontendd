import "./SideNav.css";
import { useEffect, useState } from "react";

import moon from "../../images/assets/icon-moon.svg";
import sun from "../../images/assets/icon-sun.svg";

import { themeChanger } from "../../utils/utils";

const SideNav = () => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("billforge-theme");
    return saved === "dark"
      ? { isLight: false, isDark: true }
      : { isLight: true, isDark: false };
  });

  useEffect(() => {
    themeChanger(theme);
    localStorage.setItem("billforge-theme", theme.isDark ? "dark" : "light");
  }, [theme]);

  const handleThemeChange = () => {
    setTheme({
      isLight: !theme.isLight,
      isDark: !theme.isDark,
    });
  };

  return (
    <nav className="side-nav" aria-label="Main navigation">
      {/* BillForge logo mark — lightning bolt */}
      <div className="side-nav__logo-wrap" aria-label="BillForge">
        <svg viewBox="0 0 103 103" className="side-nav__logo" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BillForge logo">
          <rect width="103" height="103" fill="#7C5DFA"/>
          <path d="M60 20L36 56h22L40 84l32-39H50L60 20z" fill="white"/>
        </svg>
      </div>

      <div className="side-nav__theme-wrap">
        <button
          className="side-nav__theme-button"
          aria-label={theme.isLight ? "Switch to dark mode" : "Switch to light mode"}
          onClick={handleThemeChange}
        >
          <img
            src={theme.isLight ? moon : sun}
            alt={theme.isLight ? "dark mode" : "light mode"}
          />
        </button>

        <div className="side-nav__theme-seperator" aria-hidden="true"></div>

        <div className="side-nav__avatar" aria-label="User avatar">
          <span className="side-nav__avatar-initials">BF</span>
        </div>
      </div>
    </nav>
  );
};
export default SideNav;
