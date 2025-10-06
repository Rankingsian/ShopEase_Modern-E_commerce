# ShopEase - Modern E-commerce Website

A modern, responsive e-commerce website built with Flask, Tailwind CSS, and Alpine.js.

## Features

- 🏠 **Homepage** with hero section, categories, featured products, deals, and testimonials
- 🛍️ **Product Listing** with filters, sorting, and pagination
- 📦 **Product Detail** page with image gallery, reviews, and related products
- 🛒 **Shopping Cart** with quantity management and promo codes
- 💳 **Checkout** process with shipping and payment forms
- 🔐 **Authentication** (Login/Register pages)
- 👤 **User Profile** management
- 🎨 **Admin Dashboard** for managing products, orders, and customers
- 📱 **Fully Responsive** design for mobile, tablet, and desktop
- ⚡ **Interactive UI** with Alpine.js components

## Tech Stack

- **Backend**: Flask (Python)
- **Frontend**: HTML5, Tailwind CSS, Alpine.js
- **Icons**: Font Awesome
- **JavaScript**: Vanilla JS with Alpine.js for reactivity

## Project Structure

```
e-commerce/
├── website/
│   ├── __init__.py          # Flask app factory
│   ├── views.py             # Main routes
│   ├── auth.py              # Authentication routes
│   ├── admin.py             # Admin routes
│   ├── static/
│   │   ├── css/
│   │   │   └── styles.css   # Custom CSS
│   │   ├── js/
│   │   │   └── app.js       # JavaScript functionality
│   │   └── images/          # Image assets
│   └── templates/
│       ├── base.html        # Base template
│       ├── index.html       # Homepage
│       ├── products.html    # Product listing
│       ├── product_detail.html
│       ├── cart.html        # Shopping cart
│       ├── checkout.html    # Checkout page
│       ├── login.html       # Login page
│       ├── register.html    # Registration page
│       └── admin/           # Admin templates
│           ├── base.html
│           ├── dashboard.html
│           └── products.html
├── main.py                  # Application entry point
└── README.md               # This file
```

## Installation & Setup

### Prerequisites

- Python 3.7 or higher
- pip (Python package manager)

### Step 1: Install Flask

```bash
pip install flask
```

### Step 2: Navigate to Project Directory

```bash
cd /home/aian_tech/projects/flask_projects/e-commerce
```

### Step 3: Run the Application

```bash
python main.py
```

Or if you're using Python 3:

```bash
python3 main.py
```

### Step 4: Access the Website

Open your web browser and navigate to:

```
http://localhost:5000
```

Or if accessing from another device on the same network:

```
http://YOUR_IP_ADDRESS:5000
```

## Available Routes

### Public Routes
- `/` - Homepage
- `/products` - Product listing page
- `/product/<id>` - Product detail page
- `/cart` - Shopping cart
- `/checkout` - Checkout page
- `/auth/login` - Login page
- `/auth/register` - Registration page

### Admin Routes
- `/admin` or `/admin/dashboard` - Admin dashboard
- `/admin/products` - Product management
- `/admin/orders` - Order management
- `/admin/customers` - Customer management
- `/admin/categories` - Category management

## Features Overview

### 1. Homepage
- Hero section with call-to-action
- Featured product categories
- Product showcase
- Daily deals with countdown timer
- Customer testimonials
- Newsletter subscription

### 2. Product Listing
- Grid/List view toggle
- Advanced filtering (category, price, brand, rating)
- Sorting options
- Pagination
- Product cards with ratings and "Add to Cart"

### 3. Product Detail
- Image gallery with zoom
- Product specifications
- Color/size selection
- Quantity selector
- Customer reviews and ratings
- Related products
- Add to cart functionality

### 4. Shopping Cart
- View cart items
- Update quantities
- Remove items
- Apply promo codes
- Calculate subtotal, shipping, and tax
- Proceed to checkout

### 5. Checkout
- Multi-step checkout process
- Shipping information form
- Shipping method selection
- Payment information
- Order summary

### 6. Admin Dashboard
- Sales overview with statistics
- Recent orders table
- Top products
- Product management (CRUD operations)
- Order management
- Customer management

## Customization

### Changing Colors
The site uses Tailwind CSS with indigo as the primary color. To change colors, update the color classes in the templates:
- `bg-indigo-600` → `bg-blue-600` (or any Tailwind color)
- `text-indigo-600` → `text-blue-600`

### Adding Database
This is a frontend-only implementation. To add database functionality:

1. Install Flask-SQLAlchemy:
```bash
pip install flask-sqlalchemy
```

2. Create models in `website/models.py`
3. Update routes to interact with the database
4. Initialize database in `website/__init__.py`

### Adding User Authentication
To implement real authentication:

1. Install Flask-Login:
```bash
pip install flask-login
```

2. Create User model
3. Implement login/logout functionality
4. Add session management

## Development Mode

The application runs in debug mode by default, which provides:
- Auto-reload on code changes
- Detailed error pages
- Interactive debugger

To disable debug mode for production, edit `main.py`:
```python
app.run(debug=False, host='0.0.0.0', port=5000)
```

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## Notes

- This is a **frontend template** with placeholder data
- Database integration is not included (comments indicate where to add it)
- Payment processing is not implemented (UI only)
- Images use Unsplash placeholder URLs
- Cart and wishlist use browser localStorage

## Future Enhancements

- [ ] Add database integration (SQLAlchemy)
- [ ] Implement user authentication (Flask-Login)
- [ ] Add payment gateway integration (Stripe/PayPal)
- [ ] Implement search functionality
- [ ] Add email notifications
- [ ] Product reviews and ratings system
- [ ] Order tracking
- [ ] Wishlist functionality
- [ ] Product comparison
- [ ] Multi-language support

## Troubleshooting

### Port Already in Use
If port 5000 is already in use, change it in `main.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

### Templates Not Found
Make sure you're running the app from the project root directory where `main.py` is located.

### Static Files Not Loading
Check that the `static` folder structure is correct and files are in the right locations.

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please check the code comments or Flask documentation at https://flask.palletsprojects.com/

---

**Happy Coding! 🚀**
