// Product Management System
class ProductManager {
    constructor() {
        this.products = this.loadProducts();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderProducts();
    }

    // Sample product data - in a real application, this would come from a database
    loadProducts() {
        return {
            hots: [
                {
                    id: 1,
                    name: "Spicy Chicken Wings",
                    price: 12.99,
                    image: "https://picsum.photos/seed/hot1/300/200.jpg",
                    specifications: {
                        "Serving Size": "6 pieces",
                        "Spice Level": "Hot",
                        "Cooking Time": "15 mins",
                        "Calories": "280"
                    }
                },
                {
                    id: 2,
                    name: "Fiery Beef Tacos",
                    price: 9.99,
                    image: "https://picsum.photos/seed/hot2/300/200.jpg",
                    specifications: {
                        "Serving Size": "3 tacos",
                        "Spice Level": "Medium-Hot",
                        "Cooking Time": "10 mins",
                        "Calories": "350"
                    }
                },
                {
                    id: 3,
                    name: "Hot Sauce Collection",
                    price: 24.99,
                    image: "https://picsum.photos/seed/hot3/300/200.jpg",
                    specifications: {
                        "Quantity": "3 bottles",
                        "Spice Range": "Mild to Extreme",
                        "Shelf Life": "2 years",
                        "Origin": "Various"
                    }
                },
                {
                    id: 4,
                    name: "Spicy Ramen Bowl",
                    price: 14.99,
                    image: "https://picsum.photos/seed/hot4/300/200.jpg",
                    specifications: {
                        "Serving Size": "1 bowl",
                        "Spice Level": "Very Hot",
                        "Cooking Time": "8 mins",
                        "Calories": "420"
                    }
                },
                {
                    id: 5,
                    name: "Jalapeno Poppers",
                    price: 8.99,
                    image: "https://picsum.photos/seed/hot5/300/200.jpg",
                    specifications: {
                        "Serving Size": "6 pieces",
                        "Spice Level": "Medium",
                        "Cooking Time": "12 mins",
                        "Calories": "180"
                    }
                },
                {
                    id: 6,
                    name: "Spicy Pizza Slice",
                    price: 7.99,
                    image: "https://picsum.photos/seed/hot6/300/200.jpg",
                    specifications: {
                        "Serving Size": "1 slice",
                        "Spice Level": "Hot",
                        "Cooking Time": "5 mins",
                        "Calories": "320"
                    }
                }
            ],
            sweets: [
                {
                    id: 7,
                    name: "Chocolate Cake",
                    price: 18.99,
                    image: "https://picsum.photos/seed/sweet1/300/200.jpg",
                    specifications: {
                        "Serving Size": "6 slices",
                        "Flavor": "Dark Chocolate",
                        "Shelf Life": "3 days",
                        "Calories": "450"
                    }
                },
                {
                    id: 8,
                    name: "Vanilla Ice Cream",
                    price: 6.99,
                    image: "https://picsum.photos/seed/sweet2/300/200.jpg",
                    specifications: {
                        "Serving Size": "2 scoops",
                        "Flavor": "Vanilla Bean",
                        "Storage": "Frozen",
                        "Calories": "280"
                    }
                },
                {
                    id: 9,
                    name: "Strawberry Cheesecake",
                    price: 22.99,
                    image: "https://picsum.photos/seed/sweet3/300/200.jpg",
                    specifications: {
                        "Serving Size": "8 slices",
                        "Flavor": "Strawberry",
                        "Shelf Life": "4 days",
                        "Calories": "380"
                    }
                },
                {
                    id: 10,
                    name: "Caramel Macchiato",
                    price: 5.99,
                    image: "https://picsum.photos/seed/sweet4/300/200.jpg",
                    specifications: {
                        "Size": "Medium",
                        "Flavor": "Caramel",
                        "Temperature": "Hot/Cold",
                        "Calories": "190"
                    }
                },
                {
                    id: 11,
                    name: "Honey Glazed Donuts",
                    price: 9.99,
                    image: "https://picsum.photos/seed/sweet5/300/200.jpg",
                    specifications: {
                        "Quantity": "6 pieces",
                        "Flavor": "Honey Glazed",
                        "Shelf Life": "2 days",
                        "Calories": "220"
                    }
                },
                {
                    id: 12,
                    name: "Apple Pie",
                    price: 16.99,
                    image: "https://picsum.photos/seed/sweet6/300/200.jpg",
                    specifications: {
                        "Serving Size": "8 slices",
                        "Flavor": "Apple Cinnamon",
                        "Shelf Life": "3 days",
                        "Calories": "320"
                    }
                }
            ]
        };
    }

    setupEventListeners() {
        // Mobile menu toggle
        const mobileMenu = document.getElementById('mobile-menu');
        const navMenu = document.querySelector('.nav-menu');

        if (mobileMenu) {
            mobileMenu.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
        }

        // Search functionality
        const searchInputs = document.querySelectorAll('#searchInput');
        searchInputs.forEach(input => {
            input.addEventListener('input', (e) => {
                this.filterProducts(e.target.value);
            });
        });

        // Sort functionality
        const sortSelects = document.querySelectorAll('#sortSelect');
        sortSelects.forEach(select => {
            select.addEventListener('change', (e) => {
                this.sortProducts(e.target.value);
            });
        });
    }

    renderProducts() {
        const currentPage = this.getCurrentPage();
        const grid = document.getElementById(`${currentPage}ProductsGrid`);
        const noProducts = document.getElementById(`no${currentPage.charAt(0).toUpperCase() + currentPage.slice(1)}Products`);

        if (!grid) return;

        const products = this.products[currentPage] || [];
        
        if (products.length === 0) {
            grid.style.display = 'none';
            if (noProducts) noProducts.style.display = 'block';
            return;
        }

        grid.style.display = 'grid';
        if (noProducts) noProducts.style.display = 'none';

        grid.innerHTML = products.map(product => this.createProductCard(product)).join('');
    }

    createProductCard(product) {
        const specsHtml = Object.entries(product.specifications)
            .map(([key, value]) => `
                <div class="spec-item">
                    <span class="spec-label">${key}:</span>
                    <span class="spec-value">${value}</span>
                </div>
            `).join('');

        return `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <div class="product-specs">
                        ${specsHtml}
                    </div>
                    <div class="product-actions">
                        <button class="btn btn-primary" onclick="productManager.addToCart(${product.id})">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                        <button class="btn btn-secondary" onclick="productManager.viewDetails(${product.id})">
                            <i class="fas fa-eye"></i> View
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    getCurrentPage() {
        const path = window.location.pathname;
        const filename = path.split('/').pop();
        
        if (filename === 'hots.html') return 'hots';
        if (filename === 'sweets.html') return 'sweets';
        return 'hots'; // default
    }

    filterProducts(searchTerm) {
        const currentPage = this.getCurrentPage();
        const grid = document.getElementById(`${currentPage}ProductsGrid`);
        
        if (!grid) return;

        const products = this.products[currentPage] || [];
        const filtered = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            Object.values(product.specifications).some(spec => 
                spec.toString().toLowerCase().includes(searchTerm.toLowerCase())
            )
        );

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div class="no-products" style="grid-column: 1 / -1;">
                    <i class="fas fa-search"></i>
                    <h3>No products found</h3>
                    <p>Try searching with different keywords</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = filtered.map(product => this.createProductCard(product)).join('');
    }

    sortProducts(sortBy) {
        const currentPage = this.getCurrentPage();
        let products = [...(this.products[currentPage] || [])];

        switch(sortBy) {
            case 'price-low':
                products.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                products.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                products.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                products = this.products[currentPage] || [];
        }

        const grid = document.getElementById(`${currentPage}ProductsGrid`);
        if (grid) {
            grid.innerHTML = products.map(product => this.createProductCard(product)).join('');
        }
    }

    addToCart(productId) {
        const product = this.findProductById(productId);
        if (product) {
            // In a real application, this would add to a shopping cart
            alert(`Added "${product.name}" to cart!`);
        }
    }

    viewDetails(productId) {
        const product = this.findProductById(productId);
        if (product) {
            // In a real application, this would navigate to a product details page
            alert(`Product Details:\n\nName: ${product.name}\nPrice: $${product.price}\n\nSpecifications:\n${Object.entries(product.specifications).map(([k, v]) => `${k}: ${v}`).join('\n')}`);
        }
    }

    findProductById(productId) {
        for (const category in this.products) {
            const product = this.products[category].find(p => p.id === productId);
            if (product) return product;
        }
        return null;
    }

    // Methods for managing products (add, edit, delete)
    addProduct(category, product) {
        if (!this.products[category]) {
            this.products[category] = [];
        }
        product.id = Date.now(); // Simple ID generation
        this.products[category].push(product);
        this.renderProducts();
    }

    updateProduct(category, productId, updatedProduct) {
        const index = this.products[category].findIndex(p => p.id === productId);
        if (index !== -1) {
            this.products[category][index] = { ...updatedProduct, id: productId };
            this.renderProducts();
        }
    }

    deleteProduct(category, productId) {
        const index = this.products[category].findIndex(p => p.id === productId);
        if (index !== -1) {
            this.products[category].splice(index, 1);
            this.renderProducts();
        }
    }
}

// Initialize the product manager when the page loads
let productManager;
document.addEventListener('DOMContentLoaded', () => {
    productManager = new ProductManager();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ProductManager;
}
