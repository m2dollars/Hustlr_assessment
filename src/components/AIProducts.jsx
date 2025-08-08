import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const AIProducts = () => {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [aiSearchResults, setAiSearchResults] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 3000 });

  const dispatch = useDispatch();

  const addProduct = (product) => {
    dispatch(addCart(product));
  };

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch("/api/v1/ai/products");
        const result = await response.json();
        if (result.success) {
          setData(result.data.products);
          setFilter(result.data.products);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        // Fallback to sample data if API fails
        setData([]);
        setFilter([]);
      }
      setLoading(false);
    };

    getProducts();
  }, []);

  // AI Search function
  const performAISearch = async (query) => {
    if (!query.trim()) {
      setAiSearchResults([]);
      setSuggestions([]);
      return;
    }

    setAiLoading(true);
    try {
      const response = await fetch(`/api/v1/ai/search?query=${encodeURIComponent(query)}`);
      const result = await response.json();
      
      if (result.success) {
        setAiSearchResults(result.data.results);
        setSuggestions(result.data.suggestions);
        setShowSuggestions(true);
      }
    } catch (error) {
      console.error("Error performing AI search:", error);
      toast.error("AI search failed. Please try again.");
    }
    setAiLoading(false);
  };

  // Debounced search
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery.trim()) {
        performAISearch(searchQuery);
      } else {
        setAiSearchResults([]);
        setSuggestions([]);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const filterProduct = (cat) => {
    setSelectedCategory(cat);
    if (cat === "all") {
      setFilter(data);
    } else {
      const updatedList = data.filter((item) => item.category === cat);
      setFilter(updatedList);
    }
  };

  const filterByPrice = () => {
    const filtered = data.filter(
      (item) => item.price >= priceRange.min && item.price <= priceRange.max
    );
    setFilter(filtered);
  };

  const Loading = () => {
    return (
      <>
        <div className="col-12 py-5 text-center">
          <Skeleton height={40} width={560} />
        </div>
        <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
          <Skeleton height={592} />
        </div>
        <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
          <Skeleton height={592} />
        </div>
        <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
          <Skeleton height={592} />
        </div>
      </>
    );
  };

  const ProductCard = ({ product }) => (
    <div
      id={product.id}
      key={product.id}
      className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4"
    >
      <div className="card text-center h-100" key={product.id}>
        <img
          className="card-img-top p-3"
          src={product.image}
          alt={product.name}
          height={300}
          style={{ objectFit: "cover" }}
        />
        <div className="card-body">
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text">
            {product.description.substring(0, 90)}...
          </p>
          <div className="d-flex justify-content-between align-items-center">
            <span className="badge bg-primary">{product.category}</span>
            <span className="badge bg-warning text-dark">
              ⭐ {product.rating}
            </span>
          </div>
        </div>
        <ul className="list-group list-group-flush">
          <li className="list-group-item lead">$ {product.price}</li>
          <li className="list-group-item">
            <small className="text-muted">Brand: {product.brand}</small>
          </li>
        </ul>
        <div className="card-body">
          <Link
            to={"/product/" + product.id}
            className="btn btn-dark m-1"
          >
            Buy Now
          </Link>
          <button
            className="btn btn-dark m-1"
            onClick={() => {
              toast.success("Added to cart");
              addProduct(product);
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );

  const ShowProducts = () => {
    const displayData = aiSearchResults.length > 0 ? aiSearchResults : filter;
    
    return (
      <>
        {/* AI Search Section */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">
                  AI-Powered Smart Search
                </h5>
                <p className="card-text">
                  Try natural language queries like "running shoes under $150 with good reviews" or "Apple products under $1000"
                </p>
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search products naturally..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button
                    className="btn btn-primary"
                    type="button"
                    disabled={aiLoading}
                  >
                    {aiLoading ? "Searching..." : "🔍 AI Search"}
                  </button>
                </div>
                
                {/* Search Suggestions */}
                {showSuggestions && suggestions.length > 0 && (
                  <div className="mt-3">
                    <small className="text-muted">Suggestions:</small>
                    <div className="d-flex flex-wrap gap-2 mt-1">
                      {suggestions.slice(0, 3).map((suggestion, index) => (
                        <button
                          key={index}
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => setSearchQuery(suggestion.replace('Try: ', '').replace(/"/g, ''))}
                        >
                          {suggestion.replace('Try: ', '')}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                <h6 className="card-title">Filters</h6>
                
                {/* Category Filter */}
                <div className="mb-3">
                  <label className="form-label">Category: </label>
                  <div className="btn-group" role="group">
                    <button
                      className={`btn btn-sm ${selectedCategory === "all" ? "btn-primary" : "btn-outline-primary"}`}
                      onClick={() => filterProduct("all")}
                    >
                      All
                    </button>
                    <button
                      className={`btn btn-sm ${selectedCategory === "footwear" ? "btn-primary" : "btn-outline-primary"}`}
                      onClick={() => filterProduct("footwear")}
                    >
                      Footwear
                    </button>
                    <button
                      className={`btn btn-sm ${selectedCategory === "electronics" ? "btn-primary" : "btn-outline-primary"}`}
                      onClick={() => filterProduct("electronics")}
                    >
                      Electronics
                    </button>
                  </div>
                </div>

                {/* Price Range Filter */}
                <div className="mb-3">
                  <label className="form-label">Price Range: ${priceRange.min} - ${priceRange.max}</label>
                  <div className="d-flex gap-2 align-items-center">
                    <input
                      type="range"
                      className="form-range"
                      min="0"
                      max="3000"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) })}
                    />
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={filterByPrice}
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="row mb-3">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <h6>
                {aiSearchResults.length > 0 
                  ? `AI Search Results (${aiSearchResults.length} products)`
                  : `Products (${filter.length} products)`
                }
              </h6>
              {aiSearchResults.length > 0 && (
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => {
                    setSearchQuery("");
                    setAiSearchResults([]);
                    setShowSuggestions(false);
                  }}
                >
                  Clear AI Search
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="row">
          {displayData.length > 0 ? (
            displayData.map((product) => <ProductCard key={product.id} product={product} />)
          ) : (
            <div className="col-12 text-center py-5">
              <h5>No products found</h5>
              <p className="text-muted">
                {aiSearchResults.length > 0 
                  ? "Try adjusting your search query"
                  : "Try adjusting your filters"
                }
              </p>
            </div>
          )}
        </div>
      </>
    );
  };

  return (
    <>
      <div className="container my-3 py-3">
        <div className="row">
          <div className="col-12">
            <h2 className="display-5 text-center">
              🛍️ Smart Product Catalog
            </h2>
            <p className="text-center text-muted">
              Discover products with AI-powered natural language search
            </p>
            <hr />
          </div>
        </div>
        <div className="row justify-content-center">
          {loading ? <Loading /> : <ShowProducts />}
        </div>
      </div>
    </>
  );
};

export default AIProducts; 