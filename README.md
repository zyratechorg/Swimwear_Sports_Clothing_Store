# Velocity Sports - Swimwear & Sports Clothing Store

Velocity Sports is a commercial-grade, premium Swimwear & Sports Clothing Store eCommerce HTML template package suitable for swimwear brands, outdoor trainers, fitness clubs, and athletic teams.

## Tech Stack & Architecture
- **HTML5**: Semantic structured layout tags, SEO metadata tags on every page, WCAG 2.1 AA color contrast compliant.
- **CSS3**: Custom properties system (light/dark variables), custom typography layouts (Montserrat, Inter, Manrope), glassmorphism banner modules.
- **Bootstrap 5**: CSS layout and responsive grids.
- **Vanilla JavaScript**: Sticky navigation bar handlers, dark theme state persistence in `localStorage`, item addition trackers, size guides conversion modals, dynamic catalog filtration, recently-viewed caches.
- **GSAP**: Staged reveals, scroll triggers, numeric statistic increments.

## Project Structure
```
/Swimwear_Sports_Clothing_Store/
├── index.html              # Home Page 1 (Swimwear focus)
├── home-2.html             # Home Page 2 (Activewear focus)
├── shop.html               # Product catalog with sidebar filter
├── product-details.html    # Specs tabs, zoom gallery, and metric size guide
├── brands.html             # Featured manufacturer logs & stories
├── wishlist.html           # Saved fitness items tracker
├── cart.html               # Quantity controls, shipping estimator, promo codes
├── checkout.html           # Stepper forms for secure billing inputs
├── blog.html               # Sports and healthy diet articles grid
├── blog-details.html       # Article body, comments list and reply forms
├── contact.html            # Contact forms, location hours, embedded maps
├── team-order.html         # Custom teamwear customization quotes
├── login.html              # User credential form
├── signup.html             # User registration with preference choices
├── 404.html                # Error screen with direct redirects
│
├── assets/
│   ├── css/
│   │   ├── bootstrap.min.css  # Core layout grid
│   │   ├── style.css          # Main light design system & layout styles
│   │   ├── dark.css           # Dark theme variable configurations
│   │   └── animations.css     # Transitions & entry reveals
│   │
│   ├── js/
│   │   ├── main.js            # Main interactive components & loaders
│   │   ├── theme-toggle.js    # Immediate light/dark local theme toggle
│   │   └── animations.js      # GSAP motion controls
│   │
│   └── images/                # High-res Unsplash local assets (hero, swimwear, activewear)
```

## Features Demo Guidelines
1. **Light & Dark Toggle**: Located in the main navigation bar. Toggling theme updates the UI colors instantly and saves selection across pages using `localStorage`.
2. **Catalog Filters**: Visit `shop.html` and check filters under Sport, Gender, Brand, or move the price slider to filter catalog products immediately.
3. **Interactive Size Guide**: Visit `product-details.html` and click **Interactive Size Guide**. Toggle the conversion switch button to witness metric/imperial updates in the dimensions table.
4. **Cart Calculations & Coupon**: Add items from any product card. Go to `cart.html` and apply code `FITNESS20` to redeem a 20% discount on order subtotals.
5. **Team Quotes**: Send customized kit queries via the form on `team-order.html`.
