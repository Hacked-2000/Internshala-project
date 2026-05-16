const InternshipCard = ({ internship }) => {
  const formatStipend = (stipend) => {
    if (!stipend || !stipend.salaryValue1) return 'Unpaid';
    return stipend.salary || `₹ ${stipend.salaryValue1.toLocaleString()}/${stipend.scale?.replace('per', '') || 'month'}`;
  };

  const formatDuration = (duration) => {
    if (!duration) return 'Not specified';
    return duration;
  };

  const formatLocations = (locations, workFromHome) => {
    if (workFromHome) return 'Work from Home';
    if (!locations || locations.length === 0) return 'Not specified';
    return locations.slice(0, 2).join(', ') + (locations.length > 2 ? '...' : '');
  };

  const formatPostedDate = (dateString) => {
    if (!dateString) return '';
    return dateString;
  };

  const formatCompanyName = (companyName) => {
    if (!companyName) return 'Company';
    // Clean up company name by removing extra text in parentheses
    return companyName.split('(')[0].trim();
  };

  return (
    <div className="internship-card">
      <div className="card-header">
        <div>
          <h3 className="internship-title">{internship.profile_name || 'Internship'}</h3>
          <p className="company-name">{formatCompanyName(internship.company_name)}</p>
        </div>
        <button className="bookmark-btn" title="Bookmark">
          ♡
        </button>
      </div>

      <div className="card-details">
        <div className="detail-item">
          <span className="detail-icon">📍</span>
          <span>{formatLocations(internship.location_names, internship.work_from_home)}</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">⏱️</span>
          <span>{formatDuration(internship.duration)}</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">💰</span>
          <span className="stipend">{formatStipend(internship.stipend)}</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">📅</span>
          <span>{internship.start_date || 'Immediate'}</span>
        </div>
      </div>

      {internship.application_deadline && (
        <div className="deadline">
          <strong>Apply by:</strong> {internship.application_deadline}
        </div>
      )}

      <div className="card-footer">
        <span className="posted-date">
          {formatPostedDate(internship.posted_on)}
        </span>
        <button className="apply-btn">
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default InternshipCard;