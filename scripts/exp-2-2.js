// Experiment 2.2 - Dynamic Product Filter JavaScript

// Sample product data
const products = [
    { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 79.99, emoji: '🎧', description: 'High-quality sound' },
    { id: 2, name: 'Smart Watch', category: 'Electronics', price: 199.99, emoji: '⌚', description: 'Track your fitness' },
    { id: 3, name: 'Blue T-Shirt', category: 'Fashion', price: 29.99, emoji: '👕', description: 'Comfortable cotton' },
    { id: 4, name: 'Running Shoes', category: 'Fashion', price: 119.99, emoji: '👟', description: 'Perfect for jogging' },
    { id: 5, name: 'Coffee Maker', category: 'Home', price: 89.99, emoji: '☕', description: 'Brew your morning' },
    { id: 6, name: 'LED Lamp', category: 'Home', price: 49.99, emoji: '💡', description: 'Adjustable lighting' },
    { id: 7, name: 'Basketball', category: 'Sports', price: 39.99, emoji: '🏀', description: 'Official size' },
    { id: 8, name: 'Yoga Mat', category: 'Sports', price: 34.99, emoji: '🧘', description: 'Non-slip surface' },
    { id: 9, name: 'Bluetooth Speaker', category: 'Electronics', price: 59.99, emoji: '🔊', description: 'Portable sound' },
    { id: 10, name: 'Winter Jacket', category: 'Fashion', price: 159.99, emoji: '🧥', description: 'Warm and stylish' },
    { id: 11, name: 'Plant Pot', category: 'Home', price: 24.99, emoji: '🪴', description: 'Ceramic design' },
    { id: 12, name: 'Dumbbell Set', category: 'Sports', price: 99.99, emoji: '🏋️', description: 'Build muscle' }
];

let filteredProducts = [...products];

document.addEventListener('DOMContentLoaded', function() {
    // Initialize event listeners
    document.getElementById('searchInput').addEventListener('input', applyFilters);
    document.getElementById('minPrice').addEventListener('input', applyFilters);
    document.getElementById('maxPrice').addEventListener('input', applyFilters);
    document.querySelectorAll('.category-filter').forEach(checkbox => {
        checkbox.addEventListener('change', applyFilters);
    });

    // Initial render
    renderProducts(products);
});

function renderProducts(productsToShow) {
    const productsGrid = document.getElementById('productsGrid');
    const noProducts = document.getElementById('noProducts');
    const resultCount = document.getElementById('resultCount');

    productsGrid.innerHTML = '';
    resultCount.textContent = productsToShow.length;

    if (productsToShow.length === 0) {
        noProducts.style.display = 'block';
        return;
    }

    noProducts.style.display = 'none';

    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-category">${product.category}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-description">${product.description}</div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const selectedCategories = Array.from(document.querySelectorAll('.category-filter:checked'))
        .map(checkbox => checkbox.value);
    const minPrice = parseFloat(document.getElementById('minPrice').value) || 0;
    const maxPrice = parseFloat(document.getElementById('maxPrice').value) || Infinity;

    filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
        const matchesPrice = product.price >= minPrice && product.price <= maxPrice;

        return matchesSearch && matchesCategory && matchesPrice;
    });

    renderProducts(filteredProducts);
}

function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.querySelectorAll('.category-filter').forEach(checkbox => checkbox.checked = false);
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    filteredProducts = [...products];
    renderProducts(filteredProducts);
}
