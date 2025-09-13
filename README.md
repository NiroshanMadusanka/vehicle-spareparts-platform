# Vehicle Spare Parts Platform

A web-based e-commerce platform for buying and managing vehicle spare parts, featuring user authentication, product management, order processing, and a rule-based product recommendation system.

## Choice of Technology

### Programming Language and Framework

- **Backend**: Node.js with Express.js was chosen for its lightweight, event-driven architecture suitable for building scalable REST APIs. Express.js provides a robust set of features for web applications and APIs, with middleware support for handling requests, responses, and authentication.
- **Frontend**: React.js was selected for its component-based architecture, which enables reusable UI components and efficient rendering through its virtual DOM. This allows for a dynamic, responsive user interface that can handle complex state management and user interactions.

### Database

- **MongoDB** with Mongoose ODM: Chosen for its flexibility in handling unstructured data, scalability, and ease of integration with Node.js. Mongoose provides schema validation and simplifies database operations.

### Supporting Libraries/Packages

- **Backend**:
  - `mongoose`: For MongoDB object modeling.
  - `cors`: To enable cross-origin resource sharing.
  - `dotenv`: For environment variable management.
  - `bcryptjs`: For password hashing.
  - `jsonwebtoken`: For JWT-based authentication.
  - `express-validator`: For request validation.
  - `nodemon`: For development server auto-restart.
- **Frontend**:
  - `@reduxjs/toolkit`: For efficient state management in React applications.
  - `axios`: For making HTTP requests to the backend API.
  - `react-router-dom`: For client-side routing.
  - `tailwindcss`: For utility-first CSS styling, enabling rapid UI development.
  - `react-scripts`: For build and development tooling.

## Design Decisions

### Product and Data Modeling

- **Product Model**: Includes fields like name, description, price, category, brand, stock, images, and tags. This structure supports comprehensive product information and enables flexible querying and filtering.
- **User Model**: Contains authentication details (email, password), profile information (name, phone, address), and role-based access (user/admin).
- **Order Model**: Tracks user orders with product references and order status.

### Recommendation System

- **Rule-Based Logic**: Implemented a simple, deterministic recommendation system based on product similarity:
  - Primary criteria: Same category and price within ±20% range.
  - Fallback: Products sharing common tags.
  - Limit: Up to 5 recommendations per product.
- **Why Rule-Based**: Chosen for simplicity, interpretability, and low computational overhead. Unlike machine learning approaches, this method is easy to implement, debug, and maintain without requiring large datasets or complex algorithms.
- **Trade-offs and Simplifications**:
  - **Trade-off**: Lacks personalization based on user behavior or purchase history, potentially less accurate than collaborative filtering.
  - **Simplification**: Assumes category and price are primary indicators of similarity; does not consider user preferences or advanced features like collaborative filtering.
  - **Benefit**: Fast execution, no training data required, easy to extend with additional rules.

## Implementation Details

### Key Modules and Their Purpose

- **Backend**:
  - `server.js`: Main application entry point, sets up Express server, middleware, database connection, and route mounting.
  - `models/`: Defines data schemas (User, Product, Order) using Mongoose.
  - `routes/`: Contains API endpoints grouped by functionality:
    - `auth.js`: User registration, login, and authentication middleware.
    - `products.js`: CRUD operations for products, including search/filtering and recommendations.
    - `orders.js`: Order management for users and admins.
  - `middleware/auth.js`: JWT token verification for protected routes.
- **Frontend**:
  - `components/`: Reusable UI components (Header, Footer, SearchBar).
  - `pages/`: Main application views (Home, ProductList, ProductDetail, Login, Register, AdminDashboard, etc.).
  - `App.js`: Main component with routing configuration.
  - State management using Redux Toolkit for global state (user auth, cart, etc.).

### APIs/Components

- **Backend APIs**:
  - `GET /api/products`: Retrieve products with optional filtering (keyword, category, price range, vehicle model).
  - `GET /api/products/:id/recommendations`: Get recommended products for a specific product.
  - `POST /api/products`: Create new product (admin only).
  - `PUT /api/products/:id`: Update product (admin only).
  - `DELETE /api/products/:id`: Delete product (admin only).
  - Authentication endpoints: `/api/auth/register`, `/api/auth/login`.
  - Order management: `/api/orders` for CRUD operations.
- **Frontend Components**:
  - `Header`: Navigation and user menu.
  - `SearchBar`: Product search functionality.
  - `ProductList`: Displays filtered/search results.
  - `ProductDetail`: Shows individual product info and recommendations.
  - Admin pages: Dashboard, product/user/order management.

### Workflow

- **Adding Products**: Admins use the AdminProducts page to create/update products via API calls to `/api/products`.
- **Getting Recommendations**: On ProductDetail page, when viewing a product, the frontend fetches recommendations from `/api/products/:id/recommendations` and displays them.
- **User Flow**: Users register/login, browse/search products, view details with recommendations, add to cart, place orders.

## Concerns & Challenges Faced

### Technical Difficulties

- **Database Connection**: Ensuring reliable MongoDB connection in different environments (development/production) using environment variables.
- **Authentication Security**: Implementing secure JWT token handling and password hashing to prevent common vulnerabilities.

### Solutions and Workarounds

- **Database**: Used Mongoose connection options and error handling for robust connectivity.
- **Security**: Employed bcryptjs for password hashing and express-validator for input sanitization.

### Improvements with More Time

- **Recommendation System**: Implement machine learning-based recommendations using user purchase history or collaborative filtering for better personalization.
- **Scalability**: Add caching (Redis), pagination for large product lists, and database indexing for improved performance.
- **Features**: Integrate payment gateway, real-time inventory updates, user reviews/ratings, and advanced search with Elasticsearch.
- **Testing**: Add comprehensive unit and integration tests using Jest and Supertest.
- **Deployment**: Set up CI/CD pipeline, containerization with Docker, and cloud deployment (AWS/Heroku).
- **UI/UX**: Enhance mobile responsiveness, add loading states, error handling, and accessibility features.
- **Security**: Implement rate limiting, input sanitization, and regular security audits.
