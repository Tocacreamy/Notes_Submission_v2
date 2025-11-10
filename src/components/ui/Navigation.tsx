import { Link } from "react-router";
import { HiMenu } from "react-icons/hi";
import React from "react";
import {
  LuArchive,
  LuNotebookPen,
  LuStickyNote,
  LuSun,
  LuMoon,
} from "react-icons/lu";
import useTheme from "../../hooks/useTheme";

const NavBar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { theme, toggleTheme } = useTheme();

  const mobileButton = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="flex items-center justify-between p-4 bg-background dark:bg-background-d fixed w-full top-0 z-10 border-b border-gray-200 dark:border-gray-700">
      <nav className="flex items-center justify-between container mx-auto">
        <Link
          to="/"
          className="text-3xl font-bold text-foreground dark:text-foreground-d"
        >
          Notes App
        </Link>

        <div className="flex items-center gap-4">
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

          <button className="md:hidden cursor-pointer" onClick={mobileButton}>
            <HiMenu className="w-6 h-6 text-foreground dark:text-foreground-d" />
          </button>
        </div>

        <ul
          className={`ml-4 bg-foreground text-background dark:bg-foreground-d dark:text-background-d fixed flex-col top-17 right-0 h-auto w-40 justify-between rounded-md overflow-hidden md:flex md:static md:w-auto md:flex-row md:bg-transparent md:dark:bg-transparent md:text-foreground md:dark:text-foreground-d ${
            isOpen ? "flex" : "hidden"
          }`}
        >
          <li className="hover:bg-destruct md:hover:bg-transparent md:hover:text-blue-500 md:dark:hover:text-blue-400">
            <Link
              to="/"
              className="p-4 md:p-2 flex m-auto"
              onClick={mobileButton}
            >
              <LuStickyNote className="w-5 h-5 mr-2" />
              <h3 className="md:hidden">Notes</h3>
            </Link>
          </li>
          <li className="hover:bg-destruct md:hover:bg-transparent md:hover:text-blue-500 md:dark:hover:text-blue-400">
            <Link
              to="/notes/addnote"
              className="flex p-4 md:p-2 m-auto"
              onClick={mobileButton}
            >
              <LuNotebookPen className="w-5 h-5 mr-2" />
              <h3 className="md:hidden">Add Note</h3>
            </Link>
          </li>
          <li className="hover:bg-destruct md:hover:bg-transparent md:hover:text-blue-500 md:dark:hover:text-blue-400">
            <Link
              to="/notes/archived"
              className="flex p-4 md:p-2 m-auto"
              onClick={mobileButton}
            >
              <LuArchive className="w-5 h-5 mr-2" />
              <h3 className="md:hidden">Archive</h3>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default NavBar;
