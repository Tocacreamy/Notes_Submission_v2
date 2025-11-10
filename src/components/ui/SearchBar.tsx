import React from "react";

const SearchBar = ({
  searchQuery,
  onSearchChange,
}: {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}) => {
  
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  return (
    <input
      type="search"
      placeholder="Cari catatan..."
      value={searchQuery}
      onChange={handleChange}
      className="max-w-md p-2 border rounded-md mb-4"
    />
  );
};

export default SearchBar;
