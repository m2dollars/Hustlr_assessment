# 🤖 AI-Powered Ecommerce Product Catalog

A modern React-based ecommerce application featuring **AI-powered smart product search** using natural language processing (NLP). Users can search for products using natural language queries like "running shoes under $150 with good reviews" or "Apple products under $1000".

## 🚀 Features

### Core Features
- **Product Catalog**: Display 12 sample products with detailed information
- **Advanced Filtering**: Filter by category, price range, and brand
- **Shopping Cart**: Add/remove products with real-time updates
- **Responsive Design**: Modern UI that works on all devices

### 🤖 AI Features (Option A - Smart Product Search)

**Natural Language Processing (NLP) Search Engine:**
- **Smart Query Understanding**: Parse natural language queries for price, category, rating, and brand preferences
- **Intelligent Matching**: Relevance scoring based on multiple criteria
- **Search Suggestions**: AI-powered suggestions to improve search queries
- **Real-time Search**: Debounced search with instant results

**Example Queries:**
- "running shoes under $150 with good reviews"
- "Apple products under $1000"
- "electronics with high ratings"
- "cheap footwear"
- "premium headphones"

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern UI framework
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **Bootstrap 5** - Responsive styling
- **React Hot Toast** - Notifications
- **React Loading Skeleton** - Loading states

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **Custom AI Search Service** - NLP-based search engine

### AI Implementation
- **Natural Language Processing**: Custom query parser for understanding user intent
- **Relevance Scoring**: Multi-factor scoring algorithm
- **Smart Suggestions**: Context-aware search suggestions
- **Real-time Processing**: Debounced search with instant feedback

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:4001

### Available Scripts

- `npm start` - Start both frontend and backend servers
- `npm run server` - Start only the backend server
- `npm run client` - Start only the frontend server
- `npm run build` - Build for production

## 🎯 How to Use

### Basic Product Browsing
1. Navigate to the main products page at `/product`
2. Use category filters to browse by type
3. Use price range slider for budget filtering

### AI-Powered Search
1. Navigate to the AI Products page at `/ai-products`
2. Enter natural language queries in the search box
3. Try queries like:
   - "running shoes under $150"
   - "Apple products with good reviews"
   - "cheap electronics"
   - "premium headphones under $500"

### Search Features
- **Real-time Search**: Results update as you type
- **Smart Suggestions**: Click on suggested queries
- **Clear Search**: Reset to show all products
- **Relevance Scoring**: Results sorted by relevance

## 🧠 AI Implementation Details

### Natural Language Processing
The AI search engine uses a custom NLP parser that understands:

**Price Queries:**
- "under $100" → maxPrice: 100
- "above $500" → minPrice: 500
- "cheap" → maxPrice: 200
- "premium" → minPrice: 500

**Category Recognition:**
- "shoes", "footwear" → category: "footwear"
- "electronics", "phone", "laptop" → category: "electronics"

**Rating Requirements:**
- "good reviews" → minRating: 4.0
- "excellent" → minRating: 4.5

**Brand Recognition:**
- "Nike", "Apple", "Samsung" → brand filtering

### Relevance Scoring Algorithm
Products are scored based on:
- **Price Match** (10 points): Exact price range match
- **Category Match** (15 points): Correct category
- **Rating Match** (8 points): Meets minimum rating
- **Brand Match** (12 points): Preferred brand
- **Feature Match** (5 points): Contains requested features
- **Keyword Match** (3 points): General keyword presence

### Search Suggestions
The AI provides contextual suggestions based on:
- Query patterns (price ranges, categories)
- Popular search combinations
- Brand-specific recommendations

## 📊 Sample Product Data

The application includes 12 carefully curated products:

**Electronics (6 products):**
- Apple iPhone 15 Pro ($999.99)
- Samsung 65" 4K Smart TV ($799.99)
- Sony WH-1000XM5 Headphones ($349.99)
- MacBook Air M2 ($1199.99)
- Canon EOS R6 Mark II ($2499.99)
- DJI Mini 3 Pro Drone ($759.99)
- Samsung Galaxy S24 Ultra ($1199.99)

**Footwear (6 products):**
- Nike Air Max 270 Running Shoes ($129.99)
- Adidas Ultraboost 22 ($179.99)
- Under Armour HOVR Phantom ($89.99)
- New Balance Fresh Foam 1080v12 ($149.99)
- Brooks Ghost 14 ($129.99)

Each product includes:
- Name, price, category, description, rating
- Brand information
- Stock levels
- Color/size options (where applicable)

## 🔧 API Endpoints

### AI Search Endpoints
- `GET /api/v1/ai/search?query=<search_query>` - Smart product search
- `GET /api/v1/ai/recommendations` - Get product recommendations
- `GET /api/v1/ai/products` - Get all products

### Standard Ecommerce Endpoints
- `GET /api/v1/products` - Get all products
- `GET /api/v1/product/:id` - Get product details
- `POST /api/v1/cart` - Add to cart
- `GET /api/v1/cart` - Get cart items

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Environment Variables
Create a `.env` file in the root directory:
```
NODE_ENV=production
PORT=4001
```

## 🔮 Future Enhancements

### Blockchain Integration (Bonus Feature)
The AI system could be enhanced with blockchain features:

1. **Token-Gated Pricing**: NFT holders get special pricing
2. **On-Chain User Preferences**: Store user preferences on blockchain
3. **Loyalty Smart Contracts**: Automated loyalty rewards
4. **Decentralized Product Reviews**: Immutable review system

### AI Enhancements
- **Machine Learning Models**: Train on user behavior data
- **Personalization**: User-specific recommendations
- **Voice Search**: Speech-to-text integration
- **Image Search**: Visual product search

## 📝 Assumptions & Notes

### Technical Assumptions
- **No External AI APIs**: Uses custom NLP implementation for demo purposes
- **Static Data**: Sample products stored locally (can be replaced with database)
- **Client-Side State**: Cart and preferences stored in Redux
- **Responsive Design**: Mobile-first approach

### Business Assumptions
- **Demo Environment**: Suitable for testing and demonstration
- **Scalable Architecture**: Can be extended with real databases and AI services
- **User Experience**: Focus on intuitive, modern interface

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is for demonstration purposes. Feel free to use and modify as needed.

---

**Built with ❤️ using React, Node.js, and custom AI search algorithms**
