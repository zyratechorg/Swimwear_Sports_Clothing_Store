// Main eCommerce Interactions

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initCartWishlistCounters();
  initProductInteractions();
  initToastNotificationSystem();
  initSizeGuideConverter();
  initQuantityControls();
  initShopFilters();
  initCartCheckoutLogic();
  initRecentlyViewed();
  initTeamOrderLogic();
  initPasswordToggle();
  initRtlToggle();
  initBackToTop();
});

/* ==========================================================================
   1. NAVBAR & NAVIGATION
   ========================================================================== */
function initNavbar() {
  const navbar = document.querySelector('.custom-navbar');
  
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('sticky-nav');
      } else {
        navbar.classList.remove('sticky-nav');
      }
    });
  }

  // Active navigation link highlighting based on path
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .dropdown-menu-item');
  
  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    let isActive = false;
    
    if (linkPath === currentPath) {
      isActive = true;
    } else if ((currentPath === 'index.html' || currentPath === 'home-2.html') && link.id === 'homeDropdown') {
      isActive = true;
    } else if (currentPath === 'blog-details.html' && linkPath === 'blog.html') {
      isActive = true;
    }
    
    if (isActive) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ==========================================================================
   2. COUNTERS STATE (Cart & Wishlist)
   ========================================================================== */
function initCartWishlistCounters() {
  // Load state from localStorage or initialize defaults
  let cart = JSON.parse(localStorage.getItem('sports_store_cart')) || [];
  let wishlist = JSON.parse(localStorage.getItem('sports_store_wishlist')) || [];
  
  updateCountersUI(cart.length, wishlist.length);
}

function updateCountersUI(cartCount, wishlistCount) {
  const cartBadges = document.querySelectorAll('.cart-count-badge');
  const wishlistBadges = document.querySelectorAll('.wishlist-count-badge');
  
  cartBadges.forEach(badge => {
    badge.textContent = cartCount;
    badge.style.display = cartCount > 0 ? 'flex' : 'none';
  });
  
  wishlistBadges.forEach(badge => {
    badge.textContent = wishlistCount;
    badge.style.display = wishlistCount > 0 ? 'flex' : 'none';
  });
}

/* ==========================================================================
   3. PRODUCT QUICK ACTIONS (Add to Cart / Add to Wishlist)
   ========================================================================== */
function initProductInteractions() {
  // Add to Cart Buttons
  document.addEventListener('click', (e) => {
    const cartBtn = e.target.closest('.add-to-cart-btn');
    if (cartBtn) {
      e.preventDefault();
      const productId = cartBtn.dataset.productId || '101';
      const productName = cartBtn.dataset.productName || 'Premium Hydro-Shield Swimsuit';
      const productPrice = parseFloat(cartBtn.dataset.productPrice || '89.99');
      const productImage = cartBtn.dataset.productImage || 'assets/images/swimwear/swim1.webp';
      
      addToCart(productId, productName, productPrice, productImage);
    }
    
    // Add to Wishlist Buttons
    const wishlistBtn = e.target.closest('.add-to-wishlist-btn');
    if (wishlistBtn) {
      e.preventDefault();
      const productId = wishlistBtn.dataset.productId || '101';
      const productName = wishlistBtn.dataset.productName || 'Premium Hydro-Shield Swimsuit';
      const productPrice = parseFloat(wishlistBtn.dataset.productPrice || '89.99');
      const productImage = wishlistBtn.dataset.productImage || 'assets/images/swimwear/swim1.webp';
      
      toggleWishlist(productId, productName, productPrice, productImage, wishlistBtn);
    }
  });
}

function addToCart(id, name, price, img, quantity = 1) {
  let cart = JSON.parse(localStorage.getItem('sports_store_cart')) || [];
  
  const existingItemIndex = cart.findIndex(item => item.id === id);
  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity;
  } else {
    cart.push({ id, name, price, img, quantity });
  }
  
  localStorage.setItem('sports_store_cart', JSON.stringify(cart));
  initCartWishlistCounters();
  showNotificationToast(`Added ${name} to your Cart!`, 'success');
}

function toggleWishlist(id, name, price, img, btnElement) {
  let wishlist = JSON.parse(localStorage.getItem('sports_store_wishlist')) || [];
  
  const existingItemIndex = wishlist.findIndex(item => item.id === id);
  if (existingItemIndex > -1) {
    wishlist.splice(existingItemIndex, 1);
    localStorage.setItem('sports_store_wishlist', JSON.stringify(wishlist));
    btnElement.classList.remove('active');
    btnElement.style.color = '';
    showNotificationToast(`Removed ${name} from Wishlist`, 'info');
  } else {
    wishlist.push({ id, name, price, img });
    localStorage.setItem('sports_store_wishlist', JSON.stringify(wishlist));
    btnElement.classList.add('active');
    btnElement.style.color = '#F97316'; // Energy Orange
    showNotificationToast(`Saved ${name} to Wishlist!`, 'success');
  }
  
  initCartWishlistCounters();
  
  // If we are currently on the wishlist page, refresh the list
  if (window.location.pathname.includes('wishlist.html')) {
    renderWishlistPage();
  }
}

/* ==========================================================================
   4. TOAST NOTIFICATION SYSTEM
   ========================================================================== */
let toastContainer;
function initToastNotificationSystem() {
  toastContainer = document.createElement('div');
  toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
  toastContainer.style.zIndex = '9999';
  document.body.appendChild(toastContainer);
}

window.showNotificationToast = function(message, type = 'success') {
  if (!toastContainer) initToastNotificationSystem();
  
  const toastId = 'toast-' + Date.now();
  const icon = type === 'success' ? 'fa-check-circle' : type === 'info' ? 'fa-info-circle' : 'fa-exclamation-triangle';
  const color = type === 'success' ? '#10B981' : type === 'info' ? '#38BDF8' : '#F59E0B';
  
  const toastHTML = `
    <div id="${toastId}" class="toast align-items-center text-white border-0" role="alert" aria-live="assertive" aria-atomic="true" style="background-color: var(--surface); color: var(--text-primary) !important; border: 1px solid var(--border-color) !important; box-shadow: var(--glass-shadow);">
      <div class="d-flex">
        <div class="toast-body d-flex align-items-center gap-2">
          <i class="fas ${icon}" style="color: ${color}; font-size: 1.2rem;"></i>
          <span style="color: var(--text-primary); font-weight: 500;">${message}</span>
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close" style="filter: invert(0.5);"></button>
      </div>
    </div>
  `;
  
  toastContainer.insertAdjacentHTML('beforeend', toastHTML);
  const toastEl = document.getElementById(toastId);
  
  // Bootstrap 5 Toast API
  if (window.bootstrap && window.bootstrap.Toast) {
    const bsToast = new bootstrap.Toast(toastEl, { delay: 4000 });
    bsToast.show();
    toastEl.addEventListener('hidden.bs.toast', () => {
      toastEl.remove();
    });
  } else {
    // Fallback if bootstrap is not fully loaded
    toastEl.classList.add('show');
    setTimeout(() => {
      toastEl.remove();
    }, 4000);
  }
}

/* ==========================================================================
   5. SIZE GUIDE CONVERTER
   ========================================================================== */
function initSizeGuideConverter() {
  const toggleUnitBtn = document.getElementById('toggle-unit-btn');
  if (!toggleUnitBtn) return;
  
  let unit = 'cm'; // Default metric
  
  toggleUnitBtn.addEventListener('click', () => {
    unit = unit === 'cm' ? 'inches' : 'cm';
    toggleUnitBtn.textContent = `Switch to ${unit === 'cm' ? 'Inches' : 'CM'}`;
    
    const measurements = document.querySelectorAll('.measurement-val');
    measurements.forEach(el => {
      const val = parseFloat(el.getAttribute('data-cm'));
      if (unit === 'inches') {
        const inchesVal = (val / 2.54).toFixed(1);
        el.textContent = `${inchesVal}"`;
      } else {
        el.textContent = `${val} cm`;
      }
    });
  });
}

/* ==========================================================================
   6. QUANTITY CONTROLS
   ========================================================================== */
function initQuantityControls() {
  document.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('.qty-btn');
    if (!qtyBtn) return;
    
    const input = qtyBtn.parentElement.querySelector('.qty-input');
    if (!input) return;
    
    let currentVal = parseInt(input.value) || 1;
    if (qtyBtn.classList.contains('qty-plus')) {
      input.value = currentVal + 1;
    } else if (qtyBtn.classList.contains('qty-minus') && currentVal > 1) {
      input.value = currentVal - 1;
    }
    
    // Trigger input change event for binding calculations
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
}

/* ==========================================================================
   7. SHOP FILTER LOGIC (Filters Dummy catalog on shop.html)
   ========================================================================== */
function initShopFilters() {
  const shopGrid = document.querySelector('.shop-products-grid');
  if (!shopGrid) return;
  
  const filterCheckboxes = document.querySelectorAll('.filter-checkbox');
  const priceRange = document.getElementById('price-range-slider');
  const priceValue = document.getElementById('price-range-val');
  const sortSelect = document.getElementById('shop-sort-by');
  const gridViewBtn = document.getElementById('grid-view-btn');
  const listViewBtn = document.getElementById('list-view-btn');
  
  if (priceRange && priceValue) {
    priceRange.addEventListener('input', () => {
      priceValue.textContent = `$${priceRange.value}`;
      applyFilters();
    });
  }

  filterCheckboxes.forEach(box => {
    box.addEventListener('change', applyFilters);
  });

  if (sortSelect) {
    sortSelect.addEventListener('change', applySort);
  }

  // Grid/List toggle handlers
  if (gridViewBtn && listViewBtn) {
    gridViewBtn.addEventListener('click', () => {
      shopGrid.classList.remove('list-view');
      gridViewBtn.classList.add('active');
      listViewBtn.classList.remove('active');
    });
    listViewBtn.addEventListener('click', () => {
      shopGrid.classList.add('list-view');
      listViewBtn.classList.add('active');
      gridViewBtn.classList.remove('active');
    });
  }
}

function applyFilters() {
  const cards = document.querySelectorAll('.shop-products-grid .product-card-col');
  const checkedSports = Array.from(document.querySelectorAll('.filter-sport:checked')).map(el => el.value);
  const checkedGenders = Array.from(document.querySelectorAll('.filter-gender:checked')).map(el => el.value);
  const checkedBrands = Array.from(document.querySelectorAll('.filter-brand:checked')).map(el => el.value);
  const checkedSizes = Array.from(document.querySelectorAll('.filter-size:checked')).map(el => el.value);
  const priceRange = document.getElementById('price-range-slider');
  const maxPrice = priceRange ? parseFloat(priceRange.value) : Infinity;

  cards.forEach(col => {
    const card = col.querySelector('.product-card');
    if (!card) return;
    
    const sport = card.dataset.sport;
    const gender = card.dataset.gender;
    const brand = card.dataset.brand;
    const sizes = card.dataset.sizes ? card.dataset.sizes.split(',') : [];
    const price = parseFloat(card.dataset.price);
    
    let matchSport = checkedSports.length === 0 || checkedSports.includes(sport);
    let matchGender = checkedGenders.length === 0 || checkedGenders.includes(gender);
    let matchBrand = checkedBrands.length === 0 || checkedBrands.includes(brand);
    let matchSize = checkedSizes.length === 0 || checkedSizes.some(s => sizes.includes(s));
    let matchPrice = price <= maxPrice;
    
    if (matchSport && matchGender && matchBrand && matchSize && matchPrice) {
      col.style.display = 'block';
    } else {
      col.style.display = 'none';
    }
  });
}

function applySort() {
  const shopGrid = document.querySelector('.shop-products-grid');
  const sortSelect = document.getElementById('shop-sort-by');
  if (!shopGrid || !sortSelect) return;
  
  const cols = Array.from(shopGrid.querySelectorAll('.product-card-col'));
  const sortBy = sortSelect.value;
  
  cols.sort((a, b) => {
    const priceA = parseFloat(a.querySelector('.product-card').dataset.price);
    const priceB = parseFloat(b.querySelector('.product-card').dataset.price);
    
    if (sortBy === 'price-low') {
      return priceA - priceB;
    } else if (sortBy === 'price-high') {
      return priceB - priceA;
    }
    // Default or name
    return 0;
  });
  
  // Re-append items in new sorted order
  cols.forEach(col => shopGrid.appendChild(col));
}

/* ==========================================================================
   8. CART & CHECKOUT PAGE UI LOGIC
   ========================================================================== */
function initCartCheckoutLogic() {
  const cartTableBody = document.getElementById('cart-table-body');
  
  if (cartTableBody) {
    renderCartPage();
    
    // Apply promo code action
    const applyCouponBtn = document.getElementById('apply-coupon-btn');
    if (applyCouponBtn) {
      applyCouponBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const codeInput = document.getElementById('coupon-code-input');
        if (codeInput && codeInput.value.trim().toUpperCase() === 'FITNESS20') {
          localStorage.setItem('cart_discount', '0.20'); // 20% discount
          showNotificationToast('Coupon applied: 20% Discount!', 'success');
          renderCartPage();
        } else {
          showNotificationToast('Invalid Coupon Code', 'warning');
        }
      });
    }
  }

  // Wishlist page rendering
  if (window.location.pathname.includes('wishlist.html')) {
    renderWishlistPage();
  }
  
  // Checkout Multi-step logic
  const checkoutContainer = document.querySelector('.checkout-container');
  if (checkoutContainer) {
    setupCheckoutStepper();
  }
}

function renderCartPage() {
  const container = document.getElementById('cart-table-body');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartDiscountEl = document.getElementById('cart-discount');
  const cartTotalEl = document.getElementById('cart-total');
  const cartWrapper = document.getElementById('cart-page-wrapper');
  
  if (!container) return;
  
  let cart = JSON.parse(localStorage.getItem('sports_store_cart')) || [];
  
  if (cart.length === 0) {
    if (cartWrapper) {
      cartWrapper.innerHTML = `
        <div class="text-center py-5">
          <i class="fas fa-shopping-bag fa-4x text-muted mb-3"></i>
          <h3>Your shopping cart is empty</h3>
          <p>Explore our premium collections and add top sportswear to your cart!</p>
          <a href="shop.html" class="btn btn-sport btn-sport-primary mt-3">Go Shop</a>
        </div>
      `;
    }
    return;
  }
  
  container.innerHTML = '';
  let subtotal = 0;
  
  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    
    const trHTML = `
      <tr>
        <td class="py-4">
          <div class="cart-product-cell">
            <img src="${item.img}" alt="${item.name}" class="cart-product-img">
            <div>
              <h6 class="mb-1">${item.name}</h6>
              <span class="text-muted text-sm">SKU: SW-${item.id}</span>
            </div>
          </div>
        </td>
        <td class="py-4 price">$${item.price.toFixed(2)}</td>
        <td class="py-4">
          <div class="quantity-control">
            <button class="qty-btn qty-minus" data-index="${index}"><i class="fas fa-minus"></i></button>
            <input type="text" value="${item.quantity}" class="cart-qty-input" data-index="${index}" readonly>
            <button class="qty-btn qty-plus" data-index="${index}"><i class="fas fa-plus"></i></button>
          </div>
        </td>
        <td class="py-4 price">$${itemTotal.toFixed(2)}</td>
        <td class="py-4 text-end">
          <button class="btn btn-sm btn-link text-danger remove-cart-item-btn" data-index="${index}">
            <i class="fas fa-trash-alt"></i>
          </button>
        </td>
      </tr>
    `;
    container.insertAdjacentHTML('beforeend', trHTML);
  });
  
  // Calculate discount & totals
  const discountRate = parseFloat(localStorage.getItem('cart_discount') || '0.00');
  const discountVal = subtotal * discountRate;
  const shippingVal = subtotal > 150 || subtotal === 0 ? 0.00 : 15.00;
  const total = subtotal - discountVal + shippingVal;
  
  if (cartSubtotalEl) cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (cartDiscountEl) cartDiscountEl.textContent = `-$${discountVal.toFixed(2)}`;
  
  const shippingEl = document.getElementById('cart-shipping');
  if (shippingEl) shippingEl.textContent = shippingVal === 0 ? 'FREE' : `$${shippingVal.toFixed(2)}`;
  
  if (cartTotalEl) cartTotalEl.textContent = `$${total.toFixed(2)}`;
  
  // Remove handler
  const removeButtons = document.querySelectorAll('.remove-cart-item-btn');
  removeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.index);
      cart.splice(index, 1);
      localStorage.setItem('sports_store_cart', JSON.stringify(cart));
      initCartWishlistCounters();
      renderCartPage();
      showNotificationToast('Item removed from cart', 'info');
    });
  });

  // Quantity Change listeners
  const quantityInputs = document.querySelectorAll('.cart-qty-input');
  quantityInputs.forEach(input => {
    input.addEventListener('change', () => {
      const idx = parseInt(input.dataset.index);
      const val = parseInt(input.value) || 1;
      cart[idx].quantity = val;
      localStorage.setItem('sports_store_cart', JSON.stringify(cart));
      initCartWishlistCounters();
      renderCartPage();
    });
  });
}

function renderWishlistPage() {
  const container = document.getElementById('wishlist-grid-wrapper');
  if (!container) return;
  
  let wishlist = JSON.parse(localStorage.getItem('sports_store_wishlist')) || [];
  
  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="text-center py-5 w-100">
        <i class="far fa-heart fa-4x text-muted mb-3"></i>
        <h3>Your Wishlist is Empty</h3>
        <p>Save items here to purchase later!</p>
        <a href="shop.html" class="btn btn-sport btn-sport-primary mt-3">Shop Now</a>
      </div>
    `;
    return;
  }
  
  container.innerHTML = '';
  wishlist.forEach(item => {
    const cardHTML = `
      <div class="col-md-3 col-sm-6 mb-4">
        <div class="product-card">
          <div class="product-card-img-wrapper">
            <img src="${item.img}" alt="${item.name}" class="product-card-img">
            <div class="product-card-actions">
              <button class="product-action-btn add-to-cart-btn" data-product-id="${item.id}" data-product-name="${item.name}" data-product-price="${item.price}" data-product-image="${item.img}">
                <i class="fas fa-shopping-cart"></i>
              </button>
              <button class="product-action-btn add-to-wishlist-btn active" style="color: #F97316;" data-product-id="${item.id}" data-product-name="${item.name}" data-product-price="${item.price}" data-product-image="${item.img}">
                <i class="fas fa-heart"></i>
              </button>
            </div>
          </div>
          <div class="product-card-info text-center">
            <h6 class="product-card-title mt-2 mb-2"><a href="product-details.html">${item.name}</a></h6>
            <div class="product-card-bottom justify-content-center">
              <span class="product-card-price price">$${item.price.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', cardHTML);
  });
}

function setupCheckoutStepper() {
  const steps = document.querySelectorAll('.step-item');
  const forms = document.querySelectorAll('.checkout-form-step');
  const nextBtns = document.querySelectorAll('.btn-next-step');
  const prevBtns = document.querySelectorAll('.btn-prev-step');
  
  let currentStep = 0;
  
  function updateStepsUI() {
    steps.forEach((step, idx) => {
      step.classList.remove('active', 'completed');
      if (idx === currentStep) {
        step.classList.add('active');
      } else if (idx < currentStep) {
        step.classList.add('completed');
      }
    });
    
    forms.forEach((form, idx) => {
      form.style.display = idx === currentStep ? 'block' : 'none';
    });
    
    // Auto populate Checkout Order summary from localStorage
    renderCheckoutSummary();
  }
  
  nextBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      // Simple custom validation logic on active inputs
      const currentForm = forms[currentStep];
      const requiredInputs = currentForm.querySelectorAll('[required]');
      let isValid = true;
      
      requiredInputs.forEach(input => {
        if (!input.value.trim()) {
          input.classList.add('is-invalid');
          isValid = false;
        } else {
          input.classList.remove('is-invalid');
        }
      });
      
      if (isValid) {
        currentStep++;
        updateStepsUI();
      } else {
        showNotificationToast('Please fill out all required fields.', 'warning');
      }
    });
  });
  
  prevBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      currentStep--;
      updateStepsUI();
    });
  });
  
  updateStepsUI();
}

function renderCheckoutSummary() {
  const container = document.getElementById('checkout-items-summary');
  if (!container) return;
  
  let cart = JSON.parse(localStorage.getItem('sports_store_cart')) || [];
  let subtotal = 0;
  
  container.innerHTML = '';
  cart.forEach(item => {
    subtotal += item.price * item.quantity;
    container.insertAdjacentHTML('beforeend', `
      <div class="d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom">
        <div>
          <span style="font-weight:600; color: var(--text-primary);">${item.name}</span>
          <br><small class="text-muted">Qty: ${item.quantity}</small>
        </div>
        <span class="price">$${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    `);
  });
  
  const discountRate = parseFloat(localStorage.getItem('cart_discount') || '0.00');
  const discountVal = subtotal * discountRate;
  const shippingVal = subtotal > 150 || subtotal === 0 ? 0.00 : 15.00;
  const total = subtotal - discountVal + shippingVal;
  
  const summaryHTML = `
    <div class="d-flex justify-content-between mb-2">
      <span>Subtotal</span>
      <span class="price">$${subtotal.toFixed(2)}</span>
    </div>
    <div class="d-flex justify-content-between mb-2 text-success">
      <span>Discount</span>
      <span class="price">-$${discountVal.toFixed(2)}</span>
    </div>
    <div class="d-flex justify-content-between mb-3">
      <span>Shipping</span>
      <span class="price">${shippingVal === 0 ? 'FREE' : `$${shippingVal.toFixed(2)}`}</span>
    </div>
    <div class="d-flex justify-content-between pt-3 border-top" style="font-size: 1.2rem; font-weight:700; color:var(--primary);">
      <span>Total</span>
      <span class="price" id="checkout-total-val">$${total.toFixed(2)}</span>
    </div>
  `;
  container.insertAdjacentHTML('beforeend', summaryHTML);
}

/* ==========================================================================
   9. RECENTLY VIEWED PRODUCTS
   ========================================================================== */
function initRecentlyViewed() {
  const path = window.location.pathname;
  if (!path.includes('product-details.html')) return;
  
  // If we are on details page, save this product mock to recently viewed
  let recentlyViewed = JSON.parse(localStorage.getItem('recently_viewed_sports')) || [];
  
  const currentProduct = {
    id: '102',
    name: 'Aero-Fit Premium Compression Top',
    price: 64.99,
    img: 'assets/images/activewear/active1.webp'
  };
  
  // Avoid duplicate entries
  recentlyViewed = recentlyViewed.filter(item => item.id !== currentProduct.id);
  recentlyViewed.unshift(currentProduct);
  
  // Keep only last 4 items
  if (recentlyViewed.length > 4) {
    recentlyViewed.pop();
  }
  
  localStorage.setItem('recently_viewed_sports', JSON.stringify(recentlyViewed));
  renderRecentlyViewedUI();
}

function renderRecentlyViewedUI() {
  const container = document.getElementById('recently-viewed-container');
  if (!container) return;
  
  let recentlyViewed = JSON.parse(localStorage.getItem('recently_viewed_sports')) || [];
  if (recentlyViewed.length === 0) return;
  
  container.innerHTML = '';
  recentlyViewed.forEach(item => {
    const html = `
      <div class="col-md-3 col-sm-6 mb-3">
        <div class="product-card">
          <div class="product-card-img-wrapper" style="padding-top:100%;">
            <img src="${item.img}" alt="${item.name}" class="product-card-img">
            <div class="product-card-actions">
              <button class="product-action-btn add-to-cart-btn" data-product-id="${item.id}" data-product-name="${item.name}" data-product-price="${item.price}" data-product-image="${item.img}">
                <i class="fas fa-shopping-cart"></i>
              </button>
            </div>
          </div>
          <div class="product-card-info text-center p-3">
            <h6 class="product-card-title mb-1" style="font-size:0.9rem;"><a href="product-details.html">${item.name}</a></h6>
            <span class="product-card-price price" style="font-size:1rem;">$${item.price.toFixed(2)}</span>
          </div>
        </div>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', html);
  });
}

/* ==========================================================================
   10. TEAM ORDER LOGIC (Form summary presentation)
   ========================================================================== */
function initTeamOrderLogic() {
  const teamForm = document.getElementById('team-order-form');
  if (!teamForm) return;
  
  teamForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simple custom presentation
    const name = document.getElementById('team-name').value;
    const sport = document.getElementById('sport-type').value;
    const qty = document.getElementById('team-quantity').value;
    
    showNotificationToast(`Thank you! Enquiry for ${name} (${qty} items for ${sport}) submitted successfully.`, 'success');
    teamForm.reset();
  });
}

/* ==========================================================================
   11. PASSWORD TOGGLE VISIBILITY
   ========================================================================== */
function initPasswordToggle() {
  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('.toggle-password-btn');
    if (!toggleBtn) return;
    
    const targetId = toggleBtn.getAttribute('data-target');
    const input = targetId ? document.querySelector(targetId) : toggleBtn.parentElement.querySelector('input');
    
    if (input) {
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        if (isPassword) {
          icon.classList.remove('fa-eye', 'far');
          icon.classList.add('fa-eye-slash', 'fas');
        } else {
          icon.classList.remove('fa-eye-slash', 'fas');
          icon.classList.add('fa-eye', 'far');
        }
      }
    }
  });
}

/* ==========================================================================
   12. RTL LAYOUT TOGGLE
   ========================================================================== */
function initRtlToggle() {
  const rtlToggleBtns = document.querySelectorAll('.rtl-toggle-btn');
  
  function updateRtlState(isRtl) {
    if (isRtl) {
      document.documentElement.setAttribute('dir', 'rtl');
      localStorage.setItem('rtl', 'true');
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
      localStorage.setItem('rtl', 'false');
    }
    
    // Update text on all toggle buttons
    rtlToggleBtns.forEach(btn => {
      btn.textContent = isRtl ? 'LTR' : 'RTL';
    });
  }
  
  // Set initial text state for all buttons on page load
  const isCurrentlyRtl = localStorage.getItem('rtl') === 'true';
  rtlToggleBtns.forEach(btn => {
    btn.textContent = isCurrentlyRtl ? 'LTR' : 'RTL';
  });
  
  // Bind click listener
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.rtl-toggle-btn');
    if (!btn) return;
    
    e.preventDefault();
    const currentRtl = localStorage.getItem('rtl') === 'true';
    updateRtlState(!currentRtl);
  });
}

/* ==========================================================================
   13. BACK TO TOP BUTTON LOGIC
   ========================================================================== */
function initBackToTop() {
  let backToTopBtn = document.getElementById('backToTop');

  // Fallback: create button dynamically if not present in static HTML
  if (!backToTopBtn) {
    backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'backToTop';
    backToTopBtn.className = 'back-to-top-btn';
    backToTopBtn.setAttribute('aria-label', 'Back to Top');
    backToTopBtn.setAttribute('title', 'Back to Top');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(backToTopBtn);
  }

  // Scroll listener to toggle button visibility
  const toggleBackToTop = () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  };

  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();

  // Smooth scroll back to top on click
  backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

