const sampleProducts = require('../data/sampleProducts');

class AISearchService {
  constructor() {
    this.products = sampleProducts;
    this.keywords = {
      price: ['under', 'above', 'less than', 'more than', 'cheap', 'expensive', 'budget', 'premium'],
      category: ['shoes', 'footwear', 'electronics', 'phone', 'laptop', 'camera', 'headphones', 'tv', 'drone'],
      rating: ['good', 'excellent', 'high rating', 'well reviewed', 'popular', 'best'],
      brand: ['nike', 'adidas', 'apple', 'samsung', 'sony', 'canon', 'dji', 'brooks', 'under armour', 'new balance'],
      features: ['running', 'training', 'wireless', 'noise cancellation', '4k', 'smart', 'camera', 'battery', 'lightweight']
    };
  }

  // Parse natural language query
  parseQuery(query) {
    const lowerQuery = query.toLowerCase();
    const parsed = {
      priceRange: null,
      category: null,
      minRating: null,
      brands: [],
      features: [],
      keywords: []
    };

    // Extract price information
    if (lowerQuery.includes('under') || lowerQuery.includes('less than')) {
      const priceMatch = lowerQuery.match(/(?:under|less than)\s*\$?(\d+)/);
      if (priceMatch) {
        parsed.priceRange = { max: parseFloat(priceMatch[1]) };
      }
    } else if (lowerQuery.includes('above') || lowerQuery.includes('more than')) {
      const priceMatch = lowerQuery.match(/(?:above|more than)\s*\$?(\d+)/);
      if (priceMatch) {
        parsed.priceRange = { min: parseFloat(priceMatch[1]) };
      }
    } else if (lowerQuery.includes('cheap') || lowerQuery.includes('budget')) {
      parsed.priceRange = { max: 200 };
    } else if (lowerQuery.includes('premium') || lowerQuery.includes('expensive')) {
      parsed.priceRange = { min: 500 };
    }

    // Extract category
    for (const [category, terms] of Object.entries(this.keywords.category)) {
      if (lowerQuery.includes(terms)) {
        parsed.category = category;
        break;
      }
    }

    // Extract rating requirements
    if (lowerQuery.includes('good') || lowerQuery.includes('well reviewed')) {
      parsed.minRating = 4.0;
    } else if (lowerQuery.includes('excellent') || lowerQuery.includes('best')) {
      parsed.minRating = 4.5;
    }

    // Extract brands
    for (const brand of this.keywords.brand) {
      if (lowerQuery.includes(brand)) {
        parsed.brands.push(brand);
      }
    }

    // Extract features
    for (const feature of this.keywords.features) {
      if (lowerQuery.includes(feature)) {
        parsed.features.push(feature);
      }
    }

    // Extract general keywords
    const words = lowerQuery.split(' ');
    parsed.keywords = words.filter(word => word.length > 2);

    return parsed;
  }

  // Calculate relevance score for a product
  calculateRelevanceScore(product, parsedQuery) {
    let score = 0;

    // Price matching
    if (parsedQuery.priceRange) {
      if (parsedQuery.priceRange.max && product.price <= parsedQuery.priceRange.max) {
        score += 10;
      } else if (parsedQuery.priceRange.min && product.price >= parsedQuery.priceRange.min) {
        score += 10;
      }
    }

    // Category matching
    if (parsedQuery.category && product.category === parsedQuery.category) {
      score += 15;
    }

    // Rating matching
    if (parsedQuery.minRating && product.rating >= parsedQuery.minRating) {
      score += 8;
    }

    // Brand matching
    if (parsedQuery.brands.length > 0) {
      const productBrand = product.brand.toLowerCase();
      if (parsedQuery.brands.some(brand => productBrand.includes(brand))) {
        score += 12;
      }
    }

    // Feature matching
    if (parsedQuery.features.length > 0) {
      const productText = `${product.name} ${product.description}`.toLowerCase();
      for (const feature of parsedQuery.features) {
        if (productText.includes(feature)) {
          score += 5;
        }
      }
    }

    // Keyword matching
    const productText = `${product.name} ${product.description}`.toLowerCase();
    for (const keyword of parsedQuery.keywords) {
      if (productText.includes(keyword)) {
        score += 3;
      }
    }

    return score;
  }

  // Smart search function
  smartSearch(query) {
    if (!query || query.trim() === '') {
      return this.products;
    }

    const parsedQuery = this.parseQuery(query);
    const results = [];

    for (const product of this.products) {
      const relevanceScore = this.calculateRelevanceScore(product, parsedQuery);
      if (relevanceScore > 0) {
        results.push({
          ...product,
          relevanceScore
        });
      }
    }

    // Sort by relevance score (highest first)
    results.sort((a, b) => b.relevanceScore - a.relevanceScore);

    return results;
  }

  // Get search suggestions based on query
  getSuggestions(query) {
    const suggestions = [];
    const lowerQuery = query.toLowerCase();

    // Price suggestions
    if (lowerQuery.includes('under') || lowerQuery.includes('cheap')) {
      suggestions.push('Try: "shoes under $100"', 'Try: "electronics under $500"');
    }

    // Category suggestions
    if (lowerQuery.includes('shoes') || lowerQuery.includes('footwear')) {
      suggestions.push('Try: "running shoes with good reviews"', 'Try: "comfortable shoes under $150"');
    }

    if (lowerQuery.includes('phone') || lowerQuery.includes('electronics')) {
      suggestions.push('Try: "smartphone with good camera"', 'Try: "electronics under $1000"');
    }

    // Brand suggestions
    if (lowerQuery.includes('nike') || lowerQuery.includes('adidas')) {
      suggestions.push('Try: "Nike running shoes under $150"', 'Try: "Adidas shoes with good reviews"');
    }

    if (lowerQuery.includes('apple') || lowerQuery.includes('samsung')) {
      suggestions.push('Try: "Apple iPhone under $1000"', 'Try: "Samsung phone with good camera"');
    }

    return suggestions;
  }

  // Get product recommendations based on user preferences
  getRecommendations(userPreferences = {}) {
    const { preferredCategories = [], maxPrice = null, minRating = null, preferredBrands = [] } = userPreferences;
    
    let recommendations = this.products;

    // Filter by category
    if (preferredCategories.length > 0) {
      recommendations = recommendations.filter(product => 
        preferredCategories.includes(product.category)
      );
    }

    // Filter by price
    if (maxPrice) {
      recommendations = recommendations.filter(product => product.price <= maxPrice);
    }

    // Filter by rating
    if (minRating) {
      recommendations = recommendations.filter(product => product.rating >= minRating);
    }

    // Filter by brand
    if (preferredBrands.length > 0) {
      recommendations = recommendations.filter(product => 
        preferredBrands.some(brand => 
          product.brand.toLowerCase().includes(brand.toLowerCase())
        )
      );
    }

    // Sort by rating and return top 5
    recommendations.sort((a, b) => b.rating - a.rating);
    return recommendations.slice(0, 5);
  }
}

module.exports = new AISearchService(); 