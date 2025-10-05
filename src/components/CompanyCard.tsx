import React from 'react';
import { Company } from '../data/mockData';

interface CompanyCardProps {
  company: Company;
}

const CompanyCard: React.FC<CompanyCardProps> = ({ company }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-200">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-gray-900 leading-tight">
            {company.name}
          </h3>
          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full ml-2">
            {company.industry}
          </span>
        </div>

        {/* Location and Founded */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-3 gap-2">
          <div className="flex items-center text-gray-600">
            <span className="text-sm">📍 {company.location}</span>
          </div>
          <div className="text-sm text-gray-500">
            Founded: {company.founded}
          </div>
        </div>

        {/* Employees */}
        <div className="mb-4">
          <span className="bg-green-100 text-green-800 text-sm font-medium px-2.5 py-0.5 rounded">
            {company.employees} employees
          </span>
        </div>

        {/* Description */}
        <div className="flex-grow">
          <p className="text-gray-600 text-sm leading-relaxed">
            {company.description}
          </p>
        </div>

        {/* Footer - removed action button as not required in specs */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex justify-between items-center text-xs text-gray-500">
            <span>Company ID: {company.id}</span>
            <span>Est. {company.founded}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyCard;