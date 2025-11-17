import React, { useEffect, useState } from "react";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { FiSearch } from "react-icons/fi";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

export const Filter = ({ categories }) => {
  //SortBy array
  const sortBys = [
    { id: 1, type: "id" },
    { id: 2, type: "productName" },
    { id: 3, type: "price" },
  ];

  const [searchParams] = useSearchParams();
  const pathname = useLocation().pathname;
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");
  const [orderBy, setOrderBy] = useState("asc");

  const [sortBy, setSortBy] = useState("none");

  const handleChangeSortBy = (e) => {
    const selectedSortBy = e.target.value;
    if (selectedSortBy === "none") {
      searchParams.delete("sortBy");
    } else {
      searchParams.set("sortBy", selectedSortBy);
    }
    setSortBy(selectedSortBy);
    navigate(`${pathname}?${searchParams.toString()}`);
  };

  // Sync state with URL params
  useEffect(() => {
    const currentCategory = searchParams.get("category") || "all";
    const currentSearchTerm = searchParams.get("keyword") || "";
    setCategory(currentCategory);
    setSearchTerm(currentSearchTerm);
  }, [searchParams]);

  // Handle category change
  const handleOnCategoryChange = (event) => {
    const params = new URLSearchParams(searchParams);
    const selectedCategory = event.target.value;
    if (selectedCategory === "all") {
      params.delete("category");
    } else {
      params.set("category", selectedCategory);
    }
    setCategory(selectedCategory);
    navigate(`${pathname}?${params}`);
  };

  // Clear all filters
  const handleClearFilter = () => {
    navigate({ pathname: window.location.pathname });
  };

  // Toggle sort order
  const handleSortByToggle = () => {
    setOrderBy(orderBy === "asc" ? "dsc" : "asc");
    const params = new URLSearchParams(searchParams);
    params.set("orderBy", orderBy);
    navigate(`${pathname}?${params}`);
  };

  // Handle search term changes with debounce
  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    const handler = setTimeout(() => {
      if (searchTerm) {
        params.set("keyword", searchTerm);
      } else {
        params.delete("keyword");
      }
      // navigate(`${pathname}?${params}`);
      navigate(`${pathname}?${params.toString().replace(/\+/g, "%20")}`);
    }, 700);

    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm, searchParams, navigate, pathname]);

  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 p-4 rounded-xl">
      {/* 🔍 Search Bar */}
      <div className="relative flex items-center w-full max-w-[450px] mx-auto">
        <FiSearch size="1.2rem" color="gray" className="absolute left-3" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search items..."
          className="w-full pl-10 pr-4 py-2 text-gray-800 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 placeholder:text-gray-400"
        />
      </div>

      {/* 🏷️ Category Filter */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mx-auto">
        <FormControl
          variant="outlined"
          size="small"
          className="min-w-[160px] text-gray-800"
        >
          <InputLabel id="category-select-label">Category</InputLabel>
          <Select
            labelId="category-select-label"
            value={category}
            label="Category"
            onChange={handleOnCategoryChange}
          >
            <MenuItem value="all">All</MenuItem>
            {categories.map((item) => (
              <MenuItem key={item.categoryId} value={item.categoryName}>
                {item.categoryName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl
          variant="outlined"
          size="small"
          className="min-w-[160px] text-gray-800"
        >
          <InputLabel id="category-select-label">Sort By</InputLabel>
          <Select
            labelId="category-select-label"
            value={sortBy}
            label="sortBy"
            onChange={handleChangeSortBy}
          >
            <MenuItem value="none">None</MenuItem>
            {sortBys.map((item) => (
              <MenuItem key={item.id} value={item.type}>
                {item.type}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>

      <button
        onClick={handleSortByToggle}
        className="rounded shadow bg-gray-900 text-white p-2 cursor-pointer"
      >
        Sort Order
      </button>
      <button
        onClick={handleClearFilter}
        className="rounded shadow bg-gray-900 text-white p-2 cursor-pointer"
      >
        Clear Filter
      </button>
    </div>
  );
};
export default Filter;
