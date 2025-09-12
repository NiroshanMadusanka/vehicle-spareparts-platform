import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch({ keyword, category, priceRange, vehicleModel });
  };

  return (
    <div className="p-5 bg-gray-100 my-5">
      <form onSubmit={handleSearch} className="flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Keyword"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="p-3 flex-1 min-w-[150px] border border-gray-300 rounded"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-3 flex-1 min-w-[150px] border border-gray-300 rounded"
        >
          <option value="">Select Category</option>
          <option value="engine">Engine Parts</option>
          <option value="brakes">Brakes</option>
          <option value="tires">Tires</option>
          <option value="filters">Filters</option>
        </select>
        <select
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
          className="p-3 flex-1 min-w-[150px] border border-gray-300 rounded"
        >
          <option value="">Price Range</option>
          <option value="0-100">0 - 100</option>
          <option value="100-500">100 - 500</option>
          <option value="500-1000">500 - 1000</option>
          <option value="1000+">1000+</option>
        </select>
        <input
          type="text"
          placeholder="Vehicle Model"
          value={vehicleModel}
          onChange={(e) => setVehicleModel(e.target.value)}
          className="p-3 flex-1 min-w-[150px] border border-gray-300 rounded"
        />
        <button
          type="submit"
          className="px-5 py-3 bg-gray-800 text-white rounded hover:bg-gray-900 transition"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
