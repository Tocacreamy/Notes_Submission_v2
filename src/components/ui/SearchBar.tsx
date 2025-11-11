import React from "react";
import { LuSearch } from "react-icons/lu";
import { useLanguage } from "../../contexts/LanguageContext";

const SearchBar = ({
  searchQuery,
  onSearchChange,
}: {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}) => {
  const { t } = useLanguage();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  return (
    <div className="relative mb-6">
      <LuSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
      <input
        type="search"
        placeholder={t("notes.searchPlaceholder")}
        value={searchQuery}
        onChange={handleChange}
        className="w-full max-w-md pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-foreground dark:text-foreground-d"
      />
    </div>
  );
};

export default SearchBar;
