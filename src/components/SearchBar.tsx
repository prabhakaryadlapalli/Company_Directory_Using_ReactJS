import React from 'react';
import { useCompanies } from '../context/CompanyContext';

const SearchBar: React.FC = () => {
  const { searchTerm, setSearchTerm } = useCompanies();

  return (
    <div className="w-full md:w-auto">
      <input
        type="text"
        placeholder="Search companies..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  );
};

export default SearchBar;