const API_BASE_URL = 'https://internshala.com/hiring/search';

export const fetchInternships = async () => {
  try {
    const response = await fetch(API_BASE_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Convert the internships_meta object to array format
    const internshipsArray = data.internship_ids.map(id => data.internships_meta[id]);
    
    return {
      internships: internshipsArray,
      total: data.internship_ids.length
    };
  } catch (error) {
    console.error('Error fetching internships:', error);
    throw error;
  }
};

export const filterInternships = (internships, filters) => {
  return internships.filter(internship => {
    // Profile filter
    if (filters.profile && filters.profile !== 'all') {
      if (!internship.profile_name?.toLowerCase().includes(filters.profile.toLowerCase())) {
        return false;
      }
    }
    
    // Location filter
    if (filters.location && filters.location !== 'all') {
      if (filters.location === 'remote') {
        if (!internship.work_from_home) return false;
      } else {
        if (!internship.location_names?.some(loc => 
          loc.toLowerCase().includes(filters.location.toLowerCase())
        )) {
          return false;
        }
      }
    }
    
    // Duration filter
    if (filters.duration && filters.duration !== 'all') {
      const duration = parseInt(internship.duration?.split(' ')[0] || 0);
      const filterDuration = parseInt(filters.duration);
      
      if (filterDuration === 1 && duration > 1) return false;
      if (filterDuration === 3 && (duration < 2 || duration > 3)) return false;
      if (filterDuration === 6 && (duration < 4 || duration > 6)) return false;
      if (filterDuration === 12 && duration < 7) return false;
    }
    
    // Stipend filter
    if (filters.stipend && filters.stipend !== 'all') {
      const stipend = parseInt(internship.stipend?.salaryValue1 || 0);
      const filterStipend = parseInt(filters.stipend);
      
      if (filterStipend === 5000 && stipend < 5000) return false;
      if (filterStipend === 10000 && (stipend < 5000 || stipend > 10000)) return false;
      if (filterStipend === 20000 && (stipend < 10000 || stipend > 20000)) return false;
      if (filterStipend === 50000 && stipend < 20000) return false;
    }
    
    return true;
  });
};

export const paginateData = (data, page, itemsPerPage = 10) => {
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  
  return {
    data: data.slice(startIndex, endIndex),
    hasMore: endIndex < data.length,
    totalPages: Math.ceil(data.length / itemsPerPage),
    currentPage: page,
    total: data.length
  };
};