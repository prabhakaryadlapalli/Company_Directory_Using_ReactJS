import React, { useEffect } from 'react';
import { CompanyProvider, useCompanies } from './context/CompanyContext';
import SearchBar from './components/SearchBar';
import FilterControls from './components/FilterControls';
import CompanyList from './components/CompanyList';
import './App.css';

const AppContent: React.FC = () => {
  const { fetchCompanies } = useCompanies();

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Companies Directory</h1>
              <p className="text-gray-600 mt-1">Discover and explore companies across various industries</p>
            </div>
            <SearchBar />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Controls */}
        <FilterControls />
        
        {/* Company List */}
        <CompanyList />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            © 2024 Companies Directory. Built with React & TypeScript.
          </p>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <CompanyProvider>
      <AppContent />
    </CompanyProvider>
  );
}

export default App;