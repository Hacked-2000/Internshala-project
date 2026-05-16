# Internshala Search Page Clone

A React-based internship search page that replicates the Internshala internship search functionality with real API data structure.

## Features

- **Real API Data Structure**: Handles actual Internshala API response format
- **Pagination**: Load 10 internships per page with "Load More" functionality
- **Search Functionality**: Search internships by profile, company, or title
- **Advanced Filters**: Filter by profile, location, duration, and stipend with searchable dropdowns
- **Responsive Design**: Mobile-friendly interface
- **Custom Components**: SearchSelect dropdowns and internship cards
- **Toast Notifications**: User feedback for actions
- **Clean UI**: Similar to Internshala's design

## Project Structure

```
src/
├── assets/
│   └── common.css          # All CSS styles including SearchSelect
├── components/
│   ├── SearchSelect.jsx    # Searchable dropdown component
│   ├── FilterSection.jsx   # Filters sidebar with SearchSelect
│   └── InternshipCard.jsx  # Individual internship card
├── pages/
│   └── InternshipSearch.jsx # Main search page with pagination
├── utils/
│   ├── api.js              # API endpoints, filtering & pagination logic
│   └── toast.jsx           # Toast notification system
└── App.jsx                 # Main app with header
```

## Key Features Implemented

### 📊 **Data Handling**
- Processes real Internshala API response structure
- Converts `internships_meta` object to array format
- Handles pagination with 10 items per page
- "Load More" button for seamless browsing

### 🔍 **Search & Filters**
- **SearchSelect Component**: Searchable dropdown with real-time filtering
- **Profile Filter**: Search through available internship profiles
- **Location Filter**: Includes Work from Home option
- **Duration & Stipend**: Range-based filtering
- **Search Bar**: Search by profile, company, or title

### 🎨 **UI/UX**
- Clean, professional design matching Internshala
- Responsive layout for mobile and desktop
- Loading states and error handling
- Toast notifications for user feedback

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## API Data Structure

The app handles the actual Internshala API response format:
```json
{
  "internships_meta": {
    "65532": {
      "id": 65532,
      "profile_name": "Data Science",
      "company_name": "Google",
      "work_from_home": false,
      "duration": "3 Months",
      "stipend": {
        "salary": "₹ 50,000 /month",
        "salaryValue1": 50000
      },
      "location_names": ["Delhi", "Mumbai"]
    }
  },
  "internship_ids": [65532, 65531, ...]
}
```

## Technologies Used

- React 19
- Vite
- CSS3 (No external frameworks)
- JavaScript ES6+

## Features Completed

- ✅ Real API data structure handling
- ✅ Pagination (10 items per page)
- ✅ Load More functionality
- ✅ SearchSelect dropdown components
- ✅ Profile, Location, Duration, Stipend filtering
- ✅ Search functionality
- ✅ Responsive design
- ✅ Toast notifications
- ✅ Professional code structure