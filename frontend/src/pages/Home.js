import React, { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";

const Home = () => {
  const [searchResults, setSearchResults] = useState(null);
  const [categories, setCategories] = useState({});
  const [expandedCategory, setExpandedCategory] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesList = ["engine", "brakes", "suspension", "electrical"];
        const categoryData = {};
        for (const cat of categoriesList) {
          const res = await axios.get(
            `http://localhost:5000/api/products?category=${cat}`
          );
          categoryData[cat] = res.data.slice(0, 3); // Limit to 3 products per category
        }
        setCategories(categoryData);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCategories();
  }, []);

  const handleSearch = async (searchParams) => {
    try {
      const query = new URLSearchParams(searchParams).toString();
      const res = await axios.get(
        `http://localhost:5000/api/products?${query}`
      );
      setSearchResults(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gray-200 py-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to SpareZone</h1>
        <p className="text-lg">
          Sri Lanka’s Online Hub for Genuine Vehicle Spare Parts
        </p>
      </section>

      {/* Search Bar */}
      <SearchBar onSearch={handleSearch} />

      {/* Conditional Display */}
      {searchResults ? (
        <section className="px-5 py-10 max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Search Results
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.map((product) => (
              <div
                key={product._id}
                className="border border-gray-300 rounded-lg p-4 shadow-md"
              >
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-2">{product.description}</p>
                <p className="text-lg font-bold text-green-600">
                  ${product.price}
                </p>
              </div>
            ))}
          </div>
          <button
            onClick={() => setSearchResults(null)}
            className="mt-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Back to Categories
          </button>
        </section>
      ) : (
        <>
          {/* About Us */}
          <section className="px-5 py-12 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">About Us</h2>
            <p className="text-lg">
              SpareZone is Sri Lanka's premier online platform for genuine
              vehicle spare parts. We connect customers with trusted suppliers
              to ensure you get authentic, high-quality parts for your vehicle.
              Our mission is to make vehicle maintenance easy, affordable, and
              reliable.
            </p>
          </section>

          {/* Product Categories */}
          <section className="px-5 py-12 bg-gray-50">
            <h2 className="text-3xl font-bold text-center mb-8">
              Product Categories
            </h2>
            <div className="max-w-6xl mx-auto space-y-4">
              {Object.keys(categories).map((cat) => (
                <div key={cat} className="border border-gray-300 rounded-lg">
                  <button
                    onClick={() => toggleCategory(cat)}
                    className="w-full text-left p-4 bg-gray-200 hover:bg-gray-300 transition font-semibold capitalize"
                  >
                    {cat.replace(/([A-Z])/g, " $1").trim()} Parts
                  </button>
                  {expandedCategory === cat && (
                    <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                      {categories[cat].map((product) => (
                        <div
                          key={product._id}
                          className="border border-gray-200 rounded p-3 bg-white"
                        >
                          <h4 className="font-semibold">{product.name}</h4>
                          <p className="text-sm text-gray-600">
                            {product.description}
                          </p>
                          <p className="text-green-600 font-bold">
                            ${product.price}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default Home;
