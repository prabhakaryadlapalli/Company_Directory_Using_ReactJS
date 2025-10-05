import React from 'react';
import { useCompanies } from '../context/CompanyContext';
import CompanyCard from './CompanyCard';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import Pagination from './Pagination';

const CompanyList: React.FC = () => {
  const { paginatedCompanies, filteredCompanies, loading, error, fetchCompanies } = useCompanies();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchCompanies} />;
  }

  if (filteredCompanies.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-medium mb-2">No companies found</h3>
          <p className="text-gray-400">Try adjusting your search criteria or filters</p>
          <div className="mt-4 text-sm text-gray-400">
            <p>• Check your spelling</p>
            <p>• Try different keywords</p>
            <p>• Adjust the industry or location filters</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Results count */}
      <div className="mb-6">
        <p className="text-gray-600">
          Showing <span className="font-medium">{filteredCompanies.length}</span> companies
        </p>
      </div>

      {/* Companies grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedCompanies.map((company) => (
          <CompanyCard key={company.id} company={company} />
        ))}
      </div>

      {/* Pagination */}
      <Pagination />
    </div>
  );
};

export default CompanyList;