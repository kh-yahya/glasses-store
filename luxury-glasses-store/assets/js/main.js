document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    const featuredGrid = document.getElementById('featured-grid');
    const catalogGrid = document.getElementById('catalog-grid');
    const searchInput = document.getElementById('search-input');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const modal = document.getElementById('product-modal');
    const modalClose = document.querySelector('.modal-close');
    
    let products = [];
    const WHATSAPP_NUMBER = "1234567890"; // Replace with actual number

    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Fetch products from JSON
    fetch('data/products.json')
        .then(response => response.json())
        .then(data => {
            products = data;
            renderFeatured();
            renderCatalog(products);
        })
        .catch(error => console.error('Error loading products:', error));

    function createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${product.price}</p>
            </div>
        `;
        card.addEventListener('click', () => openModal(product));
        return card;
    }

    function renderFeatured() {
        if (!featuredGrid) return;
        const featured = products.filter(p => p.featured);
        featured.forEach(product => {
            featuredGrid.appendChild(createProductCard(product));
        });
    }

    function renderCatalog(filteredProducts) {
        if (!catalogGrid) return;
        catalogGrid.innerHTML = '';
        filteredProducts.forEach(product => {
            catalogGrid.appendChild(createProductCard(product));
        });
    }

    // Filtering logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            
            const filtered = filter === 'all' 
                ? products 
                : products.filter(p => p.category === filter || p.tags.includes(filter));
            
            renderCatalog(filtered);
        });
    });

    // Search logic
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = products.filter(p => 
            p.name.toLowerCase().includes(term) || 
            p.category.toLowerCase().includes(term)
        );
        renderCatalog(filtered);
    });

    // Modal logic
    function openModal(product) {
        document.getElementById('modal-img').src = product.image;
        document.getElementById('modal-category').textContent = product.category;
        document.getElementById('modal-name').textContent = product.name;
        document.getElementById('modal-desc').textContent = product.description;
        document.getElementById('modal-price').textContent = product.price;
        
        const waMsg = encodeURIComponent(`Hello! I'm interested in the ${product.name} model.`);
        document.getElementById('modal-whatsapp').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    modalClose.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
