import React from 'react';
import { useCompanies } from '../context/CompanyContext';
import { industries, locations } from '../data/mockData';

const FilterControls: React.FC = () => {
  const { 
    selectedIndustry, 
    selectedLocation, 
    sortBy,
    setSelectedIndustry, 
    setSelectedLocation,
    setSortBy
  } = useCompanies();

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      {/* Industry Filter */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-700 mb-1">Industry</label>
        <select
          value={selectedIndustry}
          onChange={(e) => setSelectedIndustry(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          {industries.map((industry) => (
            <option key={industry} value={industry}>
              {industry}
            </option>
          ))}
        </select>
      </div>

      {/* Location Filter */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-700 mb-1">Location</label>
        <select
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          {locations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
      </div>

      {/* Sort By */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-700 mb-1">Sort By</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="name">Company Name</option>
          <option value="employees">Number of Employees</option>
          <option value="founded">Year Founded</option>
        </select>
      </div>
    </div>
  );
};

export default FilterControls;