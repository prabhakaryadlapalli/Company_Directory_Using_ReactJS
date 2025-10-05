import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Company, mockCompanies } from '../data/mockData';

// Define the context interface
interface CompanyContextType {
  companies: Company[];
  filteredCompanies: Company[];
  paginatedCompanies: Company[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  selectedIndustry: string;
  selectedLocation: string;
  sortBy: string;
  currentPage: number;
  itemsPerPage: number;
  totalPages: number;
  setSearchTerm: (term: string) => void;
  setSelectedIndustry: (industry: string) => void;
  setSelectedLocation: (location: string) => void;
  setSortBy: (sortBy: string) => void;
  setCurrentPage: (page: number) => void;
  setItemsPerPage: (items: number) => void;
  fetchCompanies: () => void;
}

// Create the context
const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

// Provider component props
interface CompanyProviderProps {
  children: ReactNode;
}

// Provider component
export const CompanyProvider: React.FC<CompanyProviderProps> = ({ children }) => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('All Industries');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [sortBy, setSortBy] = useState('name');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);

  // Mock API fetch function with try-catch
  const fetchCompanies = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful response
      setCompanies(mockCompanies);
    } catch (err) {
      setError('Failed to fetch companies. Please try again.');
      console.error('Error fetching companies:', err);
    } finally {
      setLoading(false);
    }
  };

  // Filter and sort companies based on current filters
  const getFilteredCompanies = (): Company[] => {
    let filtered = companies;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(company =>
        company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by industry
    if (selectedIndustry !== 'All Industries') {
      filtered = filtered.filter(company => company.industry === selectedIndustry);
    }

    // Filter by location
    if (selectedLocation !== 'All Locations') {
      filtered = filtered.filter(company => company.location === selectedLocation);
    }

    // Sort companies
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'employees':
          return b.employees - a.employees;
        case 'founded':
          return b.founded - a.founded;
        default:
          return 0;
      }
    });

    return filtered;
  };

  const filteredCompanies = getFilteredCompanies();
  
  // Pagination logic
  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCompanies = filteredCompanies.slice(startIndex, endIndex);

  // Reset current page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedIndustry, selectedLocation, sortBy]);

  const value: CompanyContextType = {
    companies,
    filteredCompanies,
    paginatedCompanies,
    loading,
    error,
    searchTerm,
    selectedIndustry,
    selectedLocation,
    sortBy,
    currentPage,
    itemsPerPage,
    totalPages,
    setSearchTerm,
    setSelectedIndustry,
    setSelectedLocation,
    setSortBy,
    setCurrentPage,
    setItemsPerPage,
    fetchCompanies,
  };

  return (
    <CompanyContext.Provider value={value}>
      {children}
    </CompanyContext.Provider>
  );
};

// Custom hook that shorthand the context - following the clean pattern
export const useCompanies = () => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error('useCompanies must be used within a CompanyProvider');
  }
  return context;
};