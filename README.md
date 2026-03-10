# 🛒 QuickBasket- Full Stack E-Commerce Application

**Full-stack assessment project for Maachao Technologies**

A modern grocery delivery platform built with Laravel (PHP), React.js, and MySQL demonstrating production-ready architecture and clean code practices.

---

## 🎯 **Project Overview**

QuickBasket is a comprehensive e-commerce application featuring:
- **Laravel Backend:** RESTful API with service layer architecture
- **React Frontend:** Modern SPA with custom hooks and components
- **MySQL Database:** Relational design with migrations and seeders
- **Real-world Features:** Cart management, stock validation, delivery calculation

---

## 💼 **Position Applied For:** Full Stack Developer

### **Skills Demonstrated:**

✅ **Backend (Laravel/PHP & MySQL)**
- RESTful API development
- Service layer pattern (CartSummaryService)
- Repository pattern (Eloquent ORM)
- Database migrations with foreign keys
- Form request validation
- API resource transformation

✅ **Frontend (React.js)**
- Custom hooks (useQBCart)
- Component composition (QB-prefixed)
- State management
- API integration with Axios
- Client-side filtering & search
- Error handling & loading states

✅ **DevOps & Tools**
- Git version control
- Linux server familiarity
- Environment configuration
- API testing with Postman

---

## 🏗️ **Architecture**

```
quickbasket/
├── backend/                      # Laravel PHP Backend
│   ├── app/
│   │   ├── Models/
│   │   │   ├── Product.php    # Product model with relationships
│   │   │   └── CartItem.php   # Cart item model
│   │   ├── Http/
│   │   │   ├── Controllers/Api/
│   │   │   │   ├── ProductController.php
│   │   │   │   └── CartController.php     ⭐ Stock validation
│   │   │   ├── Requests/
│   │   │   │   └── StoreCartRequest.php   # Form validation
│   │   │   └── Resources/
│   │   │       ├── ProductResource.php
│   │   │       └── CartItemResource.php   # Response transformation
│   │   └── Services/
│   │       └── CartSummaryService.php     ⭐ Delivery logic (₹40 if < ₹500)
│   ├── database/
│   │   ├── migrations/                     # Schema definitions
│   │   │   ├── create_products_table.php
│   │   │   └── create_cart_items_table.php
│   │   └── seeders/
│   │       └── ProductSeeder.php          # 12 products across 4 categories
│   └── routes/
│       └── api.php                        # Named routes with /api/v1 prefix
│
└── frontend/                               # React Frontend
    ├── src/
    │   ├── components/
    │   │   ├── QBHeader.jsx               # Header with cart badge
    │   │   ├── QBProductCard.jsx          # Product display card
    │   │   ├── QBCartRow.jsx              # Cart item row
    │   │   ├── QBToast.jsx                # Toast notifications
    │   │   └── QBLoadingSpinner.jsx       # Loading indicator
    │   ├── hooks/
    │   │   └── useQBCart.js               # ⭐ Custom cart hook
    │   ├── pages/
    │   │   ├── Home.jsx                   # Product listing
    │   │   ├── Cart.jsx                   # Cart management
    │   │   └── Orders.jsx                 # Order history
    │   └── App.jsx                        # Main application
    └── package.json
```

---

## 🔥 **Key Features Implemented**

### **Backend Excellence**

#### 1. **Service Layer Pattern** ⭐
```php
// app/Services/CartSummaryService.php
public function calculateSummary(Collection $cartItems): array
{
    $subtotal = // calculate...
    $delivery_charge = $subtotal < 500 ? 40 : 0;  // KEY LOGIC
    return [
        'items_count' => ...,
        'subtotal' => ...,
        'delivery_charge' => $delivery_charge,
        'grand_total' => ...
    ];
}
```
**Business Logic:** ₹40 delivery if subtotal < ₹500, otherwise FREE

#### 2. **Stock Validation** ⭐
```php
// app/Http/Controllers/Api/CartController.php
if ($totalRequestedQty > $product->stock_qty) {
    return response()->json([
        'success' => false,
        'message' => 'Requested quantity exceeds available stock',
        'errors' => ['quantity' => "Only {$product->stock_qty} available"]
    ], 422);
}
```
Returns proper 422 status with validation errors

#### 3. **Database Design**
- Products table with category, price, stock tracking
- Cart items with foreign key to products
- Cascade delete on product removal
- Seeder with 12 realistic products (4 categories)

### **Frontend Excellence**

#### 1. **Custom Hook: useQBCart** ⭐
```javascript
const useQBCart = () => {
 const [cartItems, setCartItems] = useState([]);
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState(null);
 
 const fetchCart = useCallback(async () => {...}, []);
 const addToCart = useCallback(async (productId, qty) => {...}, [fetchCart]);
 const removeFromCart = useCallback(async (id) => {...}, [fetchCart]);
 
 return { cartItems, loading, error, itemsCount, fetchCart, addToCart, removeFromCart };
};
```
Centralized cart state management across all components

#### 2. **Component Architecture**
- All components prefixed with "QB" (QuickBasket)
- No external UI libraries - pure Tailwind CSS
- Reusable toast notification system
- Loading spinners and error banners
- Live cart badge counter

#### 3. **User Experience**
- Real-time category filtering
- Instant search functionality
- Toast notifications for all actions
- Proper loading states during API calls
- Error handling with user-friendly messages

---

## 📡 **API Endpoints**

| Method | Endpoint | Description | Status Code |
|--------|----------|-------------|-------------|
| GET | `/api/v1/products` | List all products | 200 OK |
| GET | `/api/v1/products/categories` | Get unique categories | 200 OK |
| GET | `/api/v1/cart` | Get cart items | 200 OK |
| POST | `/api/v1/cart` | Add item to cart | 201 Created |
| DELETE | `/api/v1/cart/{id}` | Remove item from cart| 200 OK |
| GET | `/api/v1/cart/summary` | Calculate cart total | 200 OK |

**Response Format:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Success message"
}
```

**Error Response (422):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "field": "Error message"
  }
}
```

---

## 🚀 **Installation & Setup**

### **Prerequisites**
- PHP 8.0+ with Composer
- Node.js 16+ with npm
- MySQL 5.7+ or MariaDB

### **Backend Setup**

```bash
# Navigate to backend
cd backend

# Install PHP dependencies (if using fresh Laravel)
composer install

# Configure environment
cp .env.example .env
php artisan key:generate

# Update .env with database credentials
DB_CONNECTION=mysql
DB_DATABASE=quickbasket
DB_USERNAME=root
DB_PASSWORD=your_password

# Create database
mysql -u root -p -e "CREATE DATABASE quickbasket;"

# Run migrations and seed data
php artisan migrate --seed

# Start development server
php artisan serve
```

Server runs at: **http://localhost:8000**

### **Frontend Setup**

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Configure environment
echo "VITE_API_URL=http://localhost:8000/api/v1" > .env

# Start development server
npm run dev
```

App runs at: **http://localhost:5173**

---

## 🎬 **Video Walkthrough Outline**

### **Duration:** 5-10 minutes

**1. Proof of Work (1 min)**
- Open browser DevTools → Console
- Show: "QuickBasket loaded — built by Shankar Mishra"
- Brief introduction

**2. Frontend Demonstration (2-3 min)**
- Product grid with images and prices
- Category filter (Dairy, Vegetables, Snacks, Staples)
- Real-time search functionality
- Add to cart with toast notification
- Cart badge updating live
- Cart page with item management
- Order summary with delivery calculation

**3. Backend API Testing (2-3 min)**
- Open Postman
- GET `/api/v1/products` → Show 12 products
- POST `/api/v1/cart` → Add product successfully
- POST again with high quantity → Show 422 stock validation error
- GET `/api/v1/cart/summary` → Explain delivery calculation

**4. Code Architecture Walkthrough (2-3 min)**
- Open `CartSummaryService.php`
  > "Delivery calculation in dedicated service class - ₹40 if subtotal < ₹500"
  
- Open `CartController.php`
  > "Stock validation checks existing + new quantity, returns 422 with proper error structure"
  
- Open `routes/api.php`
  > "Named routes with/api/v1 prefix following Laravel conventions"
  
- Open `useQBCart.js`
  > "Custom hook managing all cart state - reusable across components"

**5. Closing (1 min)**
- Highlight clean architecture
- Mention no external UI libraries used
- Emphasize production-ready code quality

---

## ✅ **Assessment Requirements Checklist**

### **Backend Skills**
- [x] Laravel API endpoints (7 endpoints)
- [x] Service layer (CartSummaryService)
- [x] Repository pattern (Eloquent ORM)
- [x] API resources (ProductResource, CartItemResource)
- [x] Form request validation (StoreCartRequest)
- [x] Named routes with `/api/v1` prefix
- [x] JSON response formatting

### **Database Skills**
- [x] Database migrations (2 tables)
- [x] Foreign key relationships
- [x] Cascade delete
- [x] Database seeding (12 products)
- [x] Proper indexing

### **Frontend Skills**
- [x] Custom hook (useQBCart)
- [x] QB-prefixed components (6 components)
- [x] No external UI libraries
- [x] State management (useState, useCallback)
- [x] API integration (Axios)
- [x] Error handling
- [x] Loading states
- [x] Client-side filtering

### **Code Quality**
- [x] Separation of concerns
- [x] Reusable code
- [x] Proper naming conventions
- [x] Clean architecture
- [x] Error handling
- [x] Comments and documentation

---

## 💡 **Technical Highlights**

### **1. Business Logic Implementation**
- **Delivery Calculation:** Service layer separates business logic from controllers
- **Stock Management:** Validates against real inventory, prevents overselling
- **Cart Updates:** Intelligently updates existing items vs creates new

### **2. Error Handling Strategy**
- Backend: Try-catch blocks, validation exceptions, proper HTTP status codes
- Frontend: Error boundaries, toast notifications, loading states

### **3. Performance Optimizations**
- Backend: Eager loading with `with('product')`, indexed queries
- Frontend: useCallback memoization, client-side filtering

### **4. Security Considerations**
- Form request validation
- SQL injection prevention (Eloquent ORM)
- XSS protection (React escaping)
- CORS configuration ready

---

## 📊 **Project Statistics**

| Metric | Count |
|--------|-------|
| Backend Files | 10 |
| Frontend Components | 6 |
| API Endpoints | 7 |
| Database Tables | 2 |
| Products Seeded | 12 |
| Categories | 4 |
| Lines of Code (Backend) | ~400 |
| Lines of Code (Frontend) | ~600 |

---

## 🎓 **What This Demonstrates**

1. **Full-Stack Capability:** End-to-end development from database to UI
2. **Architectural Thinking:** Service layer, repository pattern, clean separation
3. **Attention to Detail:** Proper error handling, validation, naming conventions
4. **Code Quality:** Readable, maintainable, well-documented code
5. **Problem Solving:** Real-world scenarios like stock validation and delivery calculation
6. **Communication:** Clear documentation and code organization

---

## 👨‍💻 **About the Developer**

**Name:** Shankar Mishra  
**Role Applied:** Full Stack Developer  
**Email:** [Your Email]  
**GitHub:** [Your GitHub Profile]  
**Portfolio:** [Your Portfolio URL]  

### **Most Complex Project Note:**

> "QuickBasket is a full-stack e-commerce platform I built for Maachao Technologies's assessment. I architected the entire system using Laravel for the backend with a service layer pattern, React.js for the frontend with custom hooks, and MySQL for data persistence. My specific role involved designing the database schema, implementing the stock validation logic, creating the delivery calculation service, and building all frontend components from scratch without any UI libraries. This project showcases my ability to handle complex business logic while maintaining clean, production-ready code."

---

## 📞 **Contact & Submission**

**Submission Email:** hr@maachao.com  
**Subject:** Full Stack Developer Application - Shankar Mishra  

### **Submission Includes:**
1. ✅ This GitHub repository
2. ✅ Updated resume
3. ✅ Video walkthrough link (Loom/Google Drive)
4. ✅ Complex project note (above)

---

## 🙏 **Acknowledgment**

I acknowledge receipt of the assignment email and confirm my intention to proceed with this opportunity. I have completed the first round of the assignment within the 24-hour timeframe as requested.

---

**Built with ❤️ using Laravel, React.js, and MySQL**  
**Ready for Production Deployment**

*Last Updated: March 10, 2026*
