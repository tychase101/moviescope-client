import { useState, useEffect } from "react";
import searchIcon from "../assets/search.png";

function SearchForm(props) {
  const { initialQuery, initialYear, onSubmit } = props;

  // Local state for controlled form inputs
  const [innerSearch, setInnerSearch] = useState(initialQuery || "");
  const [selectedYear, setSelectedYear] = useState(initialYear || "");

  // Sync internal form state with updated props when searchParams change
  useEffect(() => {
    setInnerSearch(initialQuery);
    setSelectedYear(initialYear);
  }, [initialQuery, initialYear]);

  // Handle full form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(innerSearch, selectedYear);
  };

  // Trigger search immediately on year change
  const handleYearChange = (e) => {
    const newYear = e.target.value;
    setSelectedYear(newYear);
    onSubmit(innerSearch, newYear);
  };

  // Generate list of years for dropdown
  const years = [""];
  for (let year = 1990; year <= 2023; year++) {
    years.push(year);
  }

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <div className="search-input-wrapper">
        <input
          type="search"
          placeholder="Search"
          value={innerSearch}
          onChange={(e) => setInnerSearch(e.target.value)}
          aria-labelledby="search-button"
          name="search"
          id="search"
        />
        <img
          src={searchIcon} // Replace with your actual image path
          alt="Search"
          className="search-icon-image"
        />
      </div>
      <select
        name="year"
        id="year"
        value={selectedYear}
        onChange={handleYearChange}
      >
        <option value="">Any year</option>
        {years.slice(1).map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>
    </form>
  );
}

export default SearchForm;
