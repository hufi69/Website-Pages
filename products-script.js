// Products Array
const products = [
    {
        id: 1,
        name: "Premium Laptop",
        price: 1299,
        oldPrice: 1599,
        discount: 19,
        stock: 25,
        icon: "bi-laptop",
        category: "Laptops",
        description: "High-performance laptop with latest processor, 16GB RAM, and stunning 4K display. Perfect for work and gaming.",
        features: "Intel Core i7<br>16GB RAM<br>512GB SSD<br>4K Display<br>NVIDIA Graphics"
    },
    {
        id: 2,
        name: "Smartphone 5G",
        price: 899,
        oldPrice: 1099,
        discount: 18,
        stock: 0,
        icon: "bi-phone",
        category: "Phones",
        description: "Latest smartphone with 5G, amazing camera, and all-day battery life.",
        features: "108MP Camera<br>6.7 AMOLED Display<br>5G Ready<br>8GB RAM<br>Fast Charging"
    },
    {
        id: 3,
        name: "Wireless Headphones",
        price: 349,
        oldPrice: 449,
        discount: 22,
        stock: 67,
        icon: "bi-headphones",
        category: "Audio",
        description: "Premium wireless headphones with noise cancellation and 40-hour battery life.",
        features: "Noise Cancellation<br>40-hour Battery<br>Premium Sound<br>Comfortable<br>Bluetooth 5.0"
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 449,
        oldPrice: 599,
        discount: 25,
        stock: 38,
        icon: "bi-smartwatch",
        category: "Wearables",
        description: "Track your fitness and stay connected with this premium smartwatch.",
        features: "Heart Rate Monitor<br>GPS Tracking<br>Water Resistant<br>5-day Battery<br>100+ Workouts"
    },
    {
        id: 5,
        name: "Gaming Keyboard",
        price: 159,
        oldPrice: 199,
        discount: 20,
        stock: 0,
        icon: "bi-keyboard",
        category: "Gaming",
        description: "Mechanical gaming keyboard with RGB lighting and programmable keys.",
        features: "Mechanical Switches<br>RGB Lights<br>Programmable Keys<br>Anti-ghosting<br>Wrist Rest"
    },
    {
        id: 6,
        name: "4K Webcam",
        price: 199,
        oldPrice: 249,
        discount: 20,
        stock: 54,
        icon: "bi-camera-video",
        category: "Accessories",
        description: "Crystal clear 4K webcam with auto-focus and low-light correction.",
        features: "4K Resolution<br>Auto Focus<br>Wide Angle<br>Built-in Mic<br>Low Light Mode"
    },
    {
        id: 7,
        name: "Tablet Pro",
        price: 599,
        oldPrice: 749,
        discount: 20,
        stock: 0,
        icon: "bi-tablet",
        category: "Tablets",
        description: "Powerful tablet with stunning display and all-day battery life.",
        features: "11 Retina Display<br>Powerful Chip<br>256GB Storage<br>Stylus Support<br>10-hour Battery"
    },
    {
        id: 8,
        name: "Wireless Mouse",
        price: 79,
        oldPrice: 99,
        discount: 20,
        stock: 120,
        icon: "bi-mouse",
        category: "Accessories",
        description: "Ergonomic wireless mouse with precision tracking and long battery life.",
        features: "Ergonomic Design<br>Wireless<br>Rechargeable<br>Adjustable DPI<br>Silent Clicks"
    }
];


function displayProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    // Loop through all products
    for (let i = 0; i < products.length; i++) {
        const product = products[i];
        
        // Check if out of stock
        let stockBadge = '';
        let buttonDisabled = '';
        let buttonText = '';
        let cardClass = '';
        
        if (product.stock === 0) {
           
            stockBadge = '<span class="badge-stock badge-out">OUT OF STOCK</span>';
            buttonDisabled = 'disabled';
            buttonText = '<i class="bi bi-x-circle"></i> Out of Stock';
            cardClass = 'out-of-stock';
        } else {
            // In stock
            stockBadge = `<span class="badge-stock">${product.stock} Available</span>`;
            buttonDisabled = '';
            buttonText = '<i class="bi bi-eye"></i> View Details';
            cardClass = '';
        }
        
       
        let discountBadge = '';
        if (product.discount > 0) {
            discountBadge = `<span class="badge-discount">${product.discount}% OFF</span>`;
        }
        

     
        const card = `
            <div class="col-md-6 col-lg-3">
                <div class="product-card ${cardClass}">
                    <div class="product-img">
                        ${stockBadge}
                        ${discountBadge}
                        <i class="bi ${product.icon}"></i>
                    </div>
                    <div class="product-body">
                        <h5 class="product-name">${product.name}</h5>
                        <div class="product-price">
                            $${product.price}
                            <span class="old-price">$${product.oldPrice}</span>
                        </div>
                        <button class="view-btn" onclick="showDetails(${product.id})" ${buttonDisabled}>
                            ${buttonText}
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        grid.innerHTML += card;
    }
}


function showDetails(productId) {
    
    let product = null;
    for (let i = 0; i < products.length; i++) {
        if (products[i].id === productId) {
            product = products[i];
            break;
        }
    }
    
    if (product) {
        
        document.getElementById('modalImage').innerHTML = `<i class="bi ${product.icon}"></i>`;
        document.getElementById('modalName').textContent = product.name;
        document.getElementById('modalPrice').innerHTML = `$${product.price} <span class="old-price">$${product.oldPrice}</span>`;
        
        
        const stockBadge = document.getElementById('modalStock');
        if (product.stock === 0) {
            stockBadge.textContent = 'OUT OF STOCK';
            stockBadge.className = 'badge badge-out-modal';
        } else {
            stockBadge.textContent = `${product.stock} In Stock`;
            stockBadge.className = 'badge badge-in';
        }
        
        
        const discountBadge = document.getElementById('modalDiscount');
        if (product.discount > 0) {
            discountBadge.textContent = `${product.discount}% OFF`;
            discountBadge.className = 'badge badge-disc';
            discountBadge.style.display = 'inline-block';
        } else {
            discountBadge.style.display = 'none';
        }
        
        
        document.getElementById('modalDescription').textContent = product.description;
        document.getElementById('modalFeatures').innerHTML = product.features;
        document.getElementById('modalCategory').textContent = product.category;
        
       
        const cartBtn = document.getElementById('addToCartButton');
        if (product.stock === 0) {
            cartBtn.disabled = true;
            cartBtn.innerHTML = '<i class="bi bi-x-circle"></i> Out of Stock';
            cartBtn.className = 'btn btn-secondary btn-lg w-100';
        } else {
            cartBtn.disabled = false;
            cartBtn.innerHTML = '<i class="bi bi-cart-plus"></i> Add to Cart';
            cartBtn.className = 'btn btn-warning btn-lg w-100';
        }
        
        
        document.getElementById('productModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}


function closeModal() {
    document.getElementById('productModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}


document.addEventListener('click', function(e) {
    const modal = document.getElementById('productModal');
    if (e.target === modal) {
        closeModal();
    }
});


document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});


window.onload = function() {
    displayProducts();
};

