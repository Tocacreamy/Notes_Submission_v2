import { Link, useNavigate } from "react-router-dom";
import { HiMenu } from "react-icons/hi";
import React from "react";
import {
  LuArchive,
  LuNotebookPen,
  LuStickyNote,
  LuSun,
  LuMoon,
  LuLanguages,
  LuLogOut,
} from "react-icons/lu";
import { useTheme } from "../../contexts/ThemeContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { useAuth } from "../../contexts/AuthContext";

const NavBar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const mobileButton = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="flex items-center justify-between p-4 bg-background dark:bg-background-d fixed w-full top-0 z-10 border-b border-gray-200 dark:border-gray-700">
      <nav className="flex items-center justify-between container mx-auto w-full">
        <Link
          to="/"
          className="text-2xl md:text-3xl font-bold text-foreground dark:text-foreground-d"
        >
          {t("nav.appName")}
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-1">
          <li>
            <Link
              to="/"
              className="p-2 flex items-center gap-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-foreground dark:text-foreground-d transition-colors"
            >
              <LuStickyNote className="w-5 h-5" />
              <span>{t("nav.notes")}</span>
            </Link>
          </li>
          <li>
            <Link
              to="/addnote"
              className="p-2 flex items-center gap-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-foreground dark:text-foreground-d transition-colors"
            >
              <LuNotebookPen className="w-5 h-5" />
              <span>{t("nav.addNote")}</span>
            </Link>
          </li>
          <li>
            <Link
              to="/archived"
              className="p-2 flex items-center gap-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-foreground dark:text-foreground-d transition-colors"
            >
              <LuArchive className="w-5 h-5" />
              <span>{t("nav.archive")}</span>
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          {/* User Info - Desktop Only */}
          {user && (
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm text-foreground dark:text-foreground-d">
                {user.name}
              </span>
            </div>
          )}

          <button
            onClick={toggleLanguage}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-foreground dark:text-foreground-d transition-colors flex items-center gap-1"
            aria-label="Toggle language"
            title={`Switch to ${language === "id" ? "English" : "Bahasa"}`}
          >
            <LuLanguages className="w-5 h-5" />
            <span className="text-sm font-medium uppercase hidden sm:inline">
              {language}
            </span>
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-foreground dark:text-foreground-d transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <LuSun className="w-5 h-5" />
            ) : (
              <LuMoon className="w-5 h-5" />
            )}
          </button>

          <button
            onClick={handleLogout}
            className="hidden md:flex p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900 text-red-600 dark:text-red-400 transition-colors"
            aria-label="Logout"
            title={t("auth.logout")}
          >
            <LuLogOut className="w-5 h-5" />
          </button>

          <button
            className="md:hidden cursor-pointer p-2"
            onClick={mobileButton}
          >
            <HiMenu className="w-6 h-6 text-foreground dark:text-foreground-d" />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed top-[73px] right-0 w-64 bg-white dark:bg-gray-800 shadow-lg rounded-bl-lg overflow-hidden transition-all duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          } md:hidden`}
        >
          {/* User Info - Mobile */}
          {user && (
            <div className="p-4 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-foreground dark:text-foreground-d">
                    {user.name}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {user.email}
                  </p>
                </div>
              </div>
            </div>
          )}

          <ul className="py-2">
            <li>
              <Link
                to="/"
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 text-foreground dark:text-foreground-d"
                onClick={mobileButton}
              >
                <LuStickyNote className="w-5 h-5" />
                <span>{t("nav.notes")}</span>
              </Link>
            </li>
            <li>
              <Link
                to="/addnote"
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 text-foreground dark:text-foreground-d"
                onClick={mobileButton}
              >
                <LuNotebookPen className="w-5 h-5" />
                <span>{t("nav.addNote")}</span>
              </Link>
            </li>
            <li>
              <Link
                to="/archived"
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 text-foreground dark:text-foreground-d"
                onClick={mobileButton}
              >
                <LuArchive className="w-5 h-5" />
                <span>{t("nav.archive")}</span>
              </Link>
            </li>
            <li className="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2">
              <button
                onClick={() => {
                  handleLogout();
                  mobileButton();
                }}
                className="flex items-center gap-3 px-4 py-3 w-full hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400"
              >
                <LuLogOut className="w-5 h-5" />
                <span>{t("auth.logout")}</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Mobile Menu Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/20 z-[-1] md:hidden"
            onClick={mobileButton}
          />
        )}
      </nav>
    </header>
  );
};

export default NavBar;
