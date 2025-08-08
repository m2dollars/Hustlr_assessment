const express = require('express');
const aiSearchService = require('../utils/aiSearchService');

const router = express.Router();

// Smart search endpoint
router.get('/ai/search', (req, res) => {
  try {
    const { query } = req.query;
    
    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }

    const results = aiSearchService.smartSearch(query);
    const suggestions = aiSearchService.getSuggestions(query);

    res.json({
      success: true,
      data: {
        results,
        suggestions,
        query,
        totalResults: results.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error performing AI search',
      error: error.message
    });
  }
});

// Get product recommendations
router.get('/ai/recommendations', (req, res) => {
  try {
    const { categories, maxPrice, minRating, brands } = req.query;
    
    const userPreferences = {
      preferredCategories: categories ? categories.split(',') : [],
      maxPrice: maxPrice ? parseFloat(maxPrice) : null,
      minRating: minRating ? parseFloat(minRating) : null,
      preferredBrands: brands ? brands.split(',') : []
    };

    const recommendations = aiSearchService.getRecommendations(userPreferences);

    res.json({
      success: true,
      data: {
        recommendations,
        preferences: userPreferences,
        totalRecommendations: recommendations.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error getting recommendations',
      error: error.message
    });
  }
});

// Get all products (for compatibility)
router.get('/ai/products', (req, res) => {
  try {
    const products = aiSearchService.products;
    
    res.json({
      success: true,
      data: {
        products,
        totalProducts: products.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message
    });
  }
});

module.exports = router; 