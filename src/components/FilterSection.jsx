import SearchSelect from './SearchSelect';

const FilterSection = ({ filters, onFilterChange }) => {
  const profileOptions = [
    { value: 'all', label: 'All Profiles' },
    { value: 'data science', label: 'Data Science' },
    { value: 'business analytics', label: 'Business Analytics' },
    { value: 'administration', label: 'Administration' },
    { value: 'brand management', label: 'Brand Management' },
    { value: 'android app development', label: 'Android App Development' },
    { value: 'product management', label: 'Product Management' },
    { value: 'web development', label: 'Web Development' },
    { value: 'mobile app development', label: 'Mobile App Development' },
    { value: 'digital marketing', label: 'Digital Marketing' },
    { value: 'content writing', label: 'Content Writing' },
    { value: 'graphic design', label: 'Graphic Design' },
    { value: 'business development', label: 'Business Development' },
    { value: 'human resources', label: 'Human Resources' },
    { value: 'finance', label: 'Finance' }
  ];

  const locationOptions = [
    { value: 'all', label: 'All Locations' },
    { value: 'delhi', label: 'Delhi' },
    { value: 'mumbai', label: 'Mumbai' },
    { value: 'bangalore', label: 'Bangalore' },
    { value: 'hyderabad', label: 'Hyderabad' },
    { value: 'pune', label: 'Pune' },
    { value: 'chennai', label: 'Chennai' },
    { value: 'kolkata', label: 'Kolkata' },
    { value: 'gurgaon', label: 'Gurgaon' },
    { value: 'lucknow', label: 'Lucknow' },
    { value: 'remote', label: 'Work from Home' }
  ];

  const durationOptions = [
    { value: 'all', label: 'All Durations' },
    { value: '1', label: '1 Month' },
    { value: '3', label: '2-3 Months' },
    { value: '6', label: '4-6 Months' },
    { value: '12', label: '6+ Months' }
  ];

  const stipendOptions = [
    { value: 'all', label: 'All Stipends' },
    { value: '5000', label: 'Below ₹5,000' },
    { value: '10000', label: '₹5,000 - ₹10,000' },
    { value: '20000', label: '₹10,000 - ₹20,000' },
    { value: '50000', label: 'Above ₹20,000' }
  ];

  return (
    <div className="filters-section">
      <h2 className="filters-title">Filters</h2>
      
      <div className="filter-group">
        <label className="filter-label">Profile</label>
        <SearchSelect
          options={profileOptions}
          value={filters.profile}
          onChange={(value) => onFilterChange('profile', value)}
          placeholder="Search profiles..."
        />
      </div>

      <div className="filter-group">
        <label className="filter-label">Location</label>
        <SearchSelect
          options={locationOptions}
          value={filters.location}
          onChange={(value) => onFilterChange('location', value)}
          placeholder="Search locations..."
        />
      </div>

      <div className="filter-group">
        <label className="filter-label">Duration</label>
        <SearchSelect
          options={durationOptions}
          value={filters.duration}
          onChange={(value) => onFilterChange('duration', value)}
          placeholder="Select duration..."
        />
      </div>

      <div className="filter-group">
        <label className="filter-label">Stipend</label>
        <SearchSelect
          options={stipendOptions}
          value={filters.stipend}
          onChange={(value) => onFilterChange('stipend', value)}
          placeholder="Select stipend range..."
        />
      </div>
    </div>
  );
};

export default FilterSection;