/**
 * Aurea Beauty Lab - Theme JavaScript
 * Premium Beauty E-commerce Theme
 */

(function() {
  'use strict';

  // ========================================
  // Mobile Menu Toggle
  // ========================================
  
  const mobileMenuToggle = document.querySelector('.header__menu-toggle');
  const mobileMenu = document.querySelector('.header__mobile-menu');
  
  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isExpanded);
      mobileMenu.setAttribute('aria-hidden', isExpanded);
    });
  }

  // ========================================
  // Cart Functionality
  // ========================================
  
  function updateCartCount(count) {
    const cartCountElements = document.querySelectorAll('[data-cart-count]');
    cartCountElements.forEach(element => {
      element.textContent = count;
      element.style.display = count > 0 ? 'flex' : 'none';
    });
  }

  // Add to Cart
  document.addEventListener('click', function(e) {
    if (e.target.closest('[data-add-to-cart]')) {
      e.preventDefault();
      const button = e.target.closest('[data-add-to-cart]');
      const variantId = button.dataset.variantId;
      
      if (!variantId) return;
      
      // Show loading state
      button.disabled = true;
      const originalText = button.innerHTML;
      button.innerHTML = 'Adicionando...';
      
      fetch(window.routes.cart_add_url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: [{
            id: variantId,
            quantity: 1
          }]
        })
      })
      .then(response => response.json())
      .then(data => {
        // Update cart count
        fetch(window.routes.cart_url + '.js')
          .then(response => response.json())
          .then(cart => {
            updateCartCount(cart.item_count);
            
            // Show success message
            button.innerHTML = '✓ Adicionado!';
            setTimeout(() => {
              button.innerHTML = originalText;
              button.disabled = false;
            }, 2000);
            
            // Open cart drawer if exists
            const cartDrawer = document.querySelector('[data-cart-drawer]');
            if (cartDrawer) {
              cartDrawer.classList.add('is-open');
            }
          });
      })
      .catch(error => {
        console.error('Error:', error);
        button.innerHTML = 'Erro';
        setTimeout(() => {
          button.innerHTML = originalText;
          button.disabled = false;
        }, 2000);
      });
    }
  });

  // ========================================
  // Search Functionality
  // ========================================
  
  const searchToggle = document.querySelector('[aria-label*="search"], [aria-label*="Search"]');
  
  if (searchToggle) {
    searchToggle.addEventListener('click', function() {
      // Implement search modal/drawer
      console.log('Search clicked');
    });
  }

  // ========================================
  // Smooth Scroll for Anchor Links
  // ========================================
  
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ========================================
  // Sticky Header on Scroll
  // ========================================
  
  const header = document.querySelector('.header--sticky');
  
  if (header) {
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 100) {
        header.classList.add('header--scrolled');
      } else {
        header.classList.remove('header--scrolled');
      }
      
      lastScroll = currentScroll;
    });
  }

  // ========================================
  // Product Image Gallery
  // ========================================
  
  const productImages = document.querySelectorAll('[data-product-image]');
  const mainImage = document.querySelector('[data-main-image]');
  
  if (productImages.length && mainImage) {
    productImages.forEach(image => {
      image.addEventListener('click', function() {
        const newSrc = this.dataset.productImage;
        mainImage.src = newSrc;
        
        // Update active state
        productImages.forEach(img => img.classList.remove('active'));
        this.classList.add('active');
      });
    });
  }

  // ========================================
  // Quantity Selector
  // ========================================
  
  document.addEventListener('click', function(e) {
    if (e.target.matches('[data-quantity-minus]')) {
      const input = e.target.nextElementSibling;
      const currentValue = parseInt(input.value);
      if (currentValue > 1) {
        input.value = currentValue - 1;
        input.dispatchEvent(new Event('change'));
      }
    }
    
    if (e.target.matches('[data-quantity-plus]')) {
      const input = e.target.previousElementSibling;
      const currentValue = parseInt(input.value);
      input.value = currentValue + 1;
      input.dispatchEvent(new Event('change'));
    }
  });

  // ========================================
  // Newsletter Form
  // ========================================
  
  const newsletterForm = document.querySelector('.newsletter__form');
  
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      const button = this.querySelector('button[type="submit"]');
      const originalText = button.innerHTML;
      
      button.disabled = true;
      button.innerHTML = 'Enviando...';
      
      // Form will submit normally, this is just for UX
      setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
      }, 3000);
    });
  }

  // ========================================
  // Initialize on DOM Ready
  // ========================================
  
  function init() {
    // Fetch initial cart count
    if (window.routes && window.routes.cart_url) {
      fetch(window.routes.cart_url + '.js')
        .then(response => response.json())
        .then(cart => {
          updateCartCount(cart.item_count);
        })
        .catch(error => console.error('Error fetching cart:', error));
    }
    
    // Add animation classes to elements as they enter viewport
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    document.querySelectorAll('.product-card, .footer__column').forEach(el => {
      observer.observe(el);
    });
  }

  // Run init when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
