import { useState, useEffect } from 'react';
import FilterSection from '../components/FilterSection';
import InternshipCard from '../components/InternshipCard';
import { filterInternships, paginateData } from '../utils/api';
import { useToast } from '../utils/toast';

const InternshipSearch = () => {
  const [allInternships, setAllInternships] = useState([]);
  const [filteredInternships, setFilteredInternships] = useState([]);
  const [displayedInternships, setDisplayedInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [filters, setFilters] = useState({
    profile: 'all',
    location: 'all',
    duration: 'all',
    stipend: 'all'
  });
  
  const { addToast } = useToast();
  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    loadInternships();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [allInternships, filters, searchTerm]);

  useEffect(() => {
    updateDisplayedInternships();
  }, [filteredInternships, currentPage]);

  const loadInternships = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Mock data with the actual API structure for testing
      const mockApiResponse = {
        "internships_meta": {
          "65532": {
            "id": 65532,
            "title": "Data Science Intern",
            "profile_name": "Data Science",
            "company_name": "Google",
            "work_from_home": false,
            "duration": "3 Months",
            "stipend": {
              "salary": "₹ 50,000 /month",
              "salaryValue1": 50000,
              "scale": "permonth"
            },
            "start_date": "Starts Immediately",
            "posted_on": "10 Jan' 24",
            "application_deadline": "24 Jan' 24",
            "location_names": ["Munnar", "Delhi", "Lucknow", "Tarn Taran"]
          },
          "65531": {
            "id": 65531,
            "title": "Data Science Intern",
            "profile_name": "Data Science",
            "company_name": "Google",
            "work_from_home": false,
            "duration": "3 Months",
            "stipend": {
              "salary": "₹ 5,500 /month",
              "salaryValue1": 5500,
              "scale": "permonth"
            },
            "start_date": "Starts Immediately",
            "posted_on": "10 Jan' 24",
            "application_deadline": "24 Jan' 24",
            "location_names": ["Tarn Taran", "Delhi", "Munnar"]
          },
          "65381": {
            "id": 65381,
            "title": "Administration Intern",
            "profile_name": "Administration",
            "company_name": "Google (Gurgaon, India)",
            "work_from_home": false,
            "duration": "2 Months",
            "stipend": {
              "salary": "₹ 20,000 /month",
              "salaryValue1": 20000,
              "scale": "permonth"
            },
            "start_date": "Starts Immediately",
            "posted_on": "10 Jan' 24",
            "application_deadline": "24 Jan' 24",
            "location_names": ["Banga (Philippines)"]
          },
          "65524": {
            "id": 65524,
            "title": "Business Analytics Intern",
            "profile_name": "Business Analytics",
            "company_name": "Google",
            "work_from_home": false,
            "duration": "3 Months",
            "stipend": {
              "salary": "₹ 5,500 /month",
              "salaryValue1": 5500,
              "scale": "permonth"
            },
            "start_date": "Starts Immediately",
            "posted_on": "10 Jan' 24",
            "application_deadline": "24 Jan' 24",
            "location_names": ["Delhi", "Kera", "Tarn Taran"]
          },
          "65522": {
            "id": 65522,
            "title": "Administration Intern (Remote)",
            "profile_name": "Administration",
            "company_name": "Alkymia Tech Private Limited",
            "work_from_home": true,
            "duration": "5 Months",
            "stipend": {
              "salary": "₹ 20,000 /month",
              "salaryValue1": 20000,
              "scale": "permonth"
            },
            "start_date": "Starts Immediately",
            "posted_on": "10 Jan' 24",
            "application_deadline": "24 Jan' 24",
            "location_names": []
          },
          "65517": {
            "id": 65517,
            "title": "Brand Management Intern",
            "profile_name": "Brand Management",
            "company_name": "Google",
            "work_from_home": false,
            "duration": "3 Months",
            "stipend": {
              "salary": "₹ 5,500 /month",
              "salaryValue1": 5500,
              "scale": "permonth"
            },
            "start_date": "Starts Immediately",
            "posted_on": "9 Jan' 24",
            "application_deadline": "23 Jan' 24",
            "location_names": ["Delhi", "Parbhani", "Kera", "Lucknow"]
          },
          "65515": {
            "id": 65515,
            "title": "Brand Management Intern",
            "profile_name": "Brand Management",
            "company_name": "Google",
            "work_from_home": false,
            "duration": "3 Months",
            "stipend": {
              "salary": "₹ 5,500 /month",
              "salaryValue1": 5500,
              "scale": "permonth"
            },
            "start_date": "Starts Immediately",
            "posted_on": "9 Jan' 24",
            "application_deadline": "23 Jan' 24",
            "location_names": ["Delhi"]
          },
          "65454": {
            "id": 65454,
            "title": "Administration Intern (Remote)",
            "profile_name": "Administration",
            "company_name": "Decoy Enterprise",
            "work_from_home": true,
            "duration": "3 Months",
            "stipend": {
              "salary": "₹ 30,000 /month",
              "salaryValue1": 30000,
              "scale": "permonth"
            },
            "start_date": "Starts Immediately",
            "posted_on": "8 Jan' 24",
            "application_deadline": "22 Jan' 24",
            "location_names": []
          },
          "65501": {
            "id": 65501,
            "title": "Android App Development Intern",
            "profile_name": "Android App Development",
            "company_name": "Engineering Solutions",
            "work_from_home": false,
            "duration": "2 Months",
            "stipend": {
              "salary": "₹ 20,000 /month",
              "salaryValue1": 20000,
              "scale": "permonth"
            },
            "start_date": "Starts Immediately",
            "posted_on": "5 Jan' 24",
            "application_deadline": "19 Jan' 24",
            "location_names": ["Gurgaon"]
          },
          "65504": {
            "id": 65504,
            "title": "Product Management Intern",
            "profile_name": "Product Management",
            "company_name": "Engineering Solutions",
            "work_from_home": false,
            "duration": "3 Months",
            "stipend": {
              "salary": "₹ 10,000 /month",
              "salaryValue1": 10000,
              "scale": "permonth"
            },
            "start_date": "Starts Immediately",
            "posted_on": "5 Jan' 24",
            "application_deadline": "19 Jan' 24",
            "location_names": ["Gurgaon"]
          }
        },
        "internship_ids": [65532, 65531, 65381, 65524, 65522, 65517, 65515, 65454, 65501, 65504]
      };
      
      const result = {
        internships: mockApiResponse.internship_ids.map(id => mockApiResponse.internships_meta[id]),
        total: mockApiResponse.internship_ids.length
      };
      
      setAllInternships(result.internships);
      addToast('Internships loaded successfully!', 'success');
    } catch (err) {
      setError('Failed to load internships. Please try again.');
      addToast('Failed to load internships', 'error');
      console.error('Error loading internships:', err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = filterInternships(allInternships, filters);
    
    if (searchTerm.trim()) {
      filtered = filtered.filter(internship =>
        internship.profile_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        internship.company_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        internship.title?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredInternships(filtered);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const updateDisplayedInternships = () => {
    const paginatedResult = paginateData(filteredInternships, currentPage, ITEMS_PER_PAGE);
    
    if (currentPage === 1) {
      setDisplayedInternships(paginatedResult.data);
    } else {
      setDisplayedInternships(prev => [...prev, ...paginatedResult.data]);
    }
    
    setHasMore(paginatedResult.hasMore);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleSearch = () => {
    applyFilters();
    addToast(`Found ${filteredInternships.length} internships`, 'info');
  };

  const loadMore = () => {
    if (!hasMore || loadingMore) return;
    
    setLoadingMore(true);
    setTimeout(() => {
      setCurrentPage(prev => prev + 1);
      setLoadingMore(false);
    }, 500); // Small delay to show loading state
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading internships...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">
          <h3>Error</h3>
          <p>{error}</p>
          <button onClick={loadInternships} className="search-button">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="search-page">
        <FilterSection 
          filters={filters} 
          onFilterChange={handleFilterChange} 
        />
        
        <div className="results-section">
          <div className="results-header">
            <div className="results-count">
              {filteredInternships.length} internships found
            </div>
            <div className="search-bar">
              <input
                type="text"
                className="search-input"
                placeholder="Search by profile, company, or title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <button className="search-button" onClick={handleSearch}>
                Search
              </button>
            </div>
          </div>
          
          <div className="internships-grid">
            {displayedInternships.length > 0 ? (
              <>
                {displayedInternships.map(internship => (
                  <InternshipCard 
                    key={internship.id} 
                    internship={internship} 
                  />
                ))}
                
                {hasMore && (
                  <div className="load-more-container">
                    <button 
                      className="load-more-btn" 
                      onClick={loadMore}
                      disabled={loadingMore}
                    >
                      {loadingMore ? 'Loading...' : 'Load More'}
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center mt-20">
                <h3>No internships found</h3>
                <p>Try adjusting your filters or search terms</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InternshipSearch;