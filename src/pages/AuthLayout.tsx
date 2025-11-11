import { Outlet } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import { useLanguage } from "../contexts/LanguageContext";
import { LuSun, LuMoon, LuLanguages } from "react-icons/lu";

const AuthLayout = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();

  return (
    <div className="min-h-screen bg-background dark:bg-background-d relative">
      {/* Theme & Language Toggle - Top Right */}
      <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
        <button
          onClick={toggleLanguage}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-foreground dark:text-foreground-d transition-colors flex items-center gap-1"
          aria-label="Toggle language"
          title={`Switch to ${language === "id" ? "English" : "Bahasa"}`}
        >
          <LuLanguages className="w-5 h-5" />
          <span className="text-sm font-medium uppercase">{language}</span>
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
      </div>

      <Outlet />
    </div>
  );
};

export default AuthLayout;
