// All 67 Perfumes Data
const perfumes = [
    { id: 1, name: "Dior Poison", petPrice: 350, glassPrice: 450, description: "A deep and mysterious floral fragrance with a rich, bold character." },
    { id: 2, name: "Black Opium", petPrice: 350, glassPrice: 450, description: "A sweet and addictive scent with coffee, vanilla, and warm notes." },
    { id: 3, name: "Gucci Flora", petPrice: 350, glassPrice: 450, description: "A soft and elegant floral perfume with a fresh feminine touch." },
    { id: 4, name: "Cool Water Men", petPrice: 350, glassPrice: 450, description: "A clean and refreshing aquatic scent with a cool masculine feel." },
    { id: 5, name: "Bvlgari Aqva Pour Homme", petPrice: 350, glassPrice: 450, description: "A marine-inspired fragrance with fresh citrus and watery notes." },
    { id: 6, name: "LV Ombre Nomade", petPrice: 350, glassPrice: 450, description: "A luxurious smoky oud fragrance with a dark and intense vibe." },
    { id: 7, name: "Azzaro Most Wanted", petPrice: 350, glassPrice: 450, description: "A warm and spicy scent with sweet, powerful appeal." },
    { id: 8, name: "Tom Ford Oud Wood", petPrice: 350, glassPrice: 450, description: "A smooth woody fragrance blended with soft oud and warm spices." },
    { id: 9, name: "Chanel Coco Mademoiselle", petPrice: 350, glassPrice: 450, description: "An elegant citrus-floral scent with a classy modern charm." },
    { id: 10, name: "Dior Sauvage", petPrice: 350, glassPrice: 450, description: "A fresh and spicy fragrance with a bold and rugged personality." },
    { id: 11, name: "Victoria's Secret Vanilla", petPrice: 350, glassPrice: 450, description: "A sweet creamy vanilla fragrance that feels warm and comforting." },
    { id: 12, name: "Diptyque / Tom Ford / Dunhill Icon", petPrice: 350, glassPrice: 450, description: "A refined woody-aromatic style with a smooth classy feel." },
    { id: 13, name: "Kayali 28 Vanilla", petPrice: 350, glassPrice: 450, description: "A rich and sugary vanilla scent with a soft warm finish." },
    { id: 14, name: "Creed Aventus", petPrice: 350, glassPrice: 450, description: "A fruity smoky fragrance known for its strong and confident character." },
    { id: 15, name: "Hugo Boss", petPrice: 350, glassPrice: 450, description: "A fresh and classic scent that feels clean, sharp, and timeless." },
    { id: 16, name: "Narciso Rodriguez For Her", petPrice: 350, glassPrice: 450, description: "A soft musky floral perfume with an elegant feminine aura." },
    { id: 17, name: "Victoria's Secret Pure Seduction", petPrice: 350, glassPrice: 450, description: "A fruity floral fragrance with a sweet playful vibe." },
    { id: 18, name: "Sandal One", petPrice: 350, glassPrice: 450, description: "A creamy sandalwood scent with a smooth and comforting feel." },
    { id: 19, name: "Chocolate Musk", petPrice: 350, glassPrice: 450, description: "A delicious sweet fragrance with chocolate and soft musky notes." },
    { id: 20, name: "Louis Vuitton Imagination", petPrice: 350, glassPrice: 450, description: "A bright citrus-amber scent with a clean luxurious freshness." },
    { id: 21, name: "Jean Paul Ultra Male", petPrice: 350, glassPrice: 450, description: "A bold sweet-spicy fragrance with strong youthful energy." },
    { id: 22, name: "Hugo Boss Green", petPrice: 350, glassPrice: 450, description: "A green fresh scent with a crisp and energetic character." },
    { id: 23, name: "Bubble Gum", petPrice: 350, glassPrice: 450, description: "A fun candy-like fragrance with a sweet playful mood." },
    { id: 24, name: "D&G Light Blue", petPrice: 350, glassPrice: 450, description: "A breezy citrus fragrance with a fresh airy Mediterranean feel." },
    { id: 25, name: "Armani Acqua di Gio", petPrice: 350, glassPrice: 450, description: "A fresh marine citrus scent with a clean and timeless appeal." },
    { id: 26, name: "Mon Paris", petPrice: 350, glassPrice: 450, description: "A sweet fruity-floral fragrance with a romantic and elegant style." },
    { id: 27, name: "Good Girl", petPrice: 350, glassPrice: 450, description: "A warm sweet floral scent with a bold and glamorous personality." },
    { id: 28, name: "One Million Lady", petPrice: 350, glassPrice: 450, description: "A rich sweet floral fragrance with a luxurious feminine touch." },
    { id: 29, name: "Burberry Weekend", petPrice: 350, glassPrice: 450, description: "A soft citrus-floral scent perfect for a relaxed fresh feel." },
    { id: 30, name: "Azzaro Legend", petPrice: 350, glassPrice: 450, description: "An aromatic woody fragrance with a smooth and masculine charm." },
    { id: 31, name: "CR7", petPrice: 350, glassPrice: 450, description: "A fresh sporty fragrance with citrus and youthful energy." },
    { id: 32, name: "Versace Eros", petPrice: 350, glassPrice: 450, description: "A bold minty-sweet scent with strong seductive appeal." },
    { id: 33, name: "Burberry Women", petPrice: 350, glassPrice: 450, description: "A fruity floral perfume with a soft elegant finish." },
    { id: 34, name: "Dunhill Icon", petPrice: 350, glassPrice: 450, description: "A classy citrus-woody fragrance with a sophisticated masculine style." },
    { id: 35, name: "Tom Ford Leather", petPrice: 350, glassPrice: 450, description: "A dark bold leather fragrance with a strong luxurious presence." },
    { id: 36, name: "Hugo Boss Bottled", petPrice: 350, glassPrice: 450, description: "A warm apple-cinnamon scent with a modern classic feel." },
    { id: 37, name: "Paco Rabanne Black XS", petPrice: 350, glassPrice: 450, description: "A sweet woody fragrance with an edgy youthful attitude." },
    { id: 38, name: "Cool Water Women", petPrice: 350, glassPrice: 450, description: "A fresh floral-aquatic scent with a clean feminine touch." },
    { id: 39, name: "Chocolate", petPrice: 350, glassPrice: 450, description: "A rich sweet fragrance that smells warm, creamy, and delicious." },
    { id: 40, name: "Bvlgari Man in Black", petPrice: 350, glassPrice: 450, description: "A spicy warm fragrance with deep intense masculine notes." },
    { id: 41, name: "Versace Bright Crystal", petPrice: 350, glassPrice: 450, description: "A light fresh floral scent with a bright elegant feel." },
    { id: 42, name: "One Million", petPrice: 350, glassPrice: 450, description: "A sweet spicy fragrance with a bold rich personality." },
    { id: 43, name: "Rasasi Hawas", petPrice: 350, glassPrice: 450, description: "A fresh sweet aquatic fragrance with strong modern appeal." },
    { id: 44, name: "Mont Blanc Legend", petPrice: 350, glassPrice: 450, description: "A fruity woody scent with a smooth confident style." },
    { id: 45, name: "Bleu de Chanel", petPrice: 350, glassPrice: 450, description: "A refined fresh woody fragrance with elegant masculine charm." },
    { id: 46, name: "YSL Y", petPrice: 350, glassPrice: 450, description: "A fresh aromatic fragrance with a clean modern masculine vibe." },
    { id: 47, name: "Armani Code", petPrice: 350, glassPrice: 450, description: "A warm sweet-spicy scent with a smooth seductive touch." },
    { id: 48, name: "Amouage Interlude Man", petPrice: 350, glassPrice: 450, description: "A smoky incense-rich fragrance with a strong luxurious character." },
    { id: 49, name: "Blue for Men", petPrice: 350, glassPrice: 450, description: "A light fresh aquatic scent with a cool everyday feel." },
    { id: 50, name: "Dunhill Desire Red", petPrice: 350, glassPrice: 450, description: "A sweet fruity-warm fragrance with a bold romantic touch." },
    { id: 51, name: "LV Rose des Vents", petPrice: 350, glassPrice: 450, description: "A soft rosy floral fragrance with a delicate luxurious feel." },
    { id: 52, name: "Hawas Flame", petPrice: 350, glassPrice: 450, description: "A sweet spicy intense scent with a bold energetic style." },
    { id: 53, name: "Berries Cocktail", petPrice: 350, glassPrice: 450, description: "A juicy fruity fragrance with a fun sweet twist." },
    { id: 54, name: "Fleur de Coton", petPrice: 350, glassPrice: 450, description: "A clean cotton-fresh scent that feels soft and airy." },
    { id: 55, name: "Victoria's Secret Bombshell", petPrice: 350, glassPrice: 450, description: "A bright fruity-floral fragrance with a glamorous youthful vibe." },
    { id: 56, name: "Miss Dior", petPrice: 350, glassPrice: 450, description: "A graceful floral perfume with a soft elegant romantic feel." },
    { id: 57, name: "Pure Oudi", petPrice: 350, glassPrice: 450, description: "A strong woody oud fragrance with a rich traditional depth." },
    { id: 58, name: "Blue Water", petPrice: 350, glassPrice: 450, description: "A cool aquatic fragrance with a fresh and breezy character." },
    { id: 59, name: "Skin", petPrice: 350, glassPrice: 450, description: "A soft clean musky scent that feels warm and natural." },
    { id: 60, name: "Armani Stronger With You", petPrice: 350, glassPrice: 450, description: "A sweet spicy fragrance with a warm modern charm." },
    { id: 61, name: "CK One", petPrice: 350, glassPrice: 450, description: "A fresh citrus unisex scent with a clean everyday appeal." },
    { id: 62, name: "Victoria's Secret Mango Temptation", petPrice: 350, glassPrice: 450, description: "A fruity mango-sweet fragrance with a tropical playful vibe." },
    { id: 63, name: "Lovely", petPrice: 350, glassPrice: 450, description: "A soft floral musk fragrance with a gentle elegant feel." },
    { id: 64, name: "Burberry Men", petPrice: 350, glassPrice: 450, description: "A woody fresh classic scent with a smooth masculine style." },
    { id: 65, name: "City of Stars", petPrice: 350, glassPrice: 450, description: "A sparkling citrus-musky fragrance with a bright modern feel." },
    { id: 66, name: "Tom Ford Tobacco Vanille", petPrice: 350, glassPrice: 450, description: "A warm sweet tobacco scent with rich vanilla depth." },
    { id: 67, name: "Hawas Ice", petPrice: 350, glassPrice: 450, description: "A cool fresh sweet fragrance with a crisp energetic finish." }
];

// Store for filtered products
let filteredPerfumes = [...perfumes];
let currentProduct = null;

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(perfumes);
    updateResultsCount(perfumes.length);
});

// Render products to grid
function renderProducts(products) {
    const grid = document.getElementById('productsGrid');
    
    if (products.length === 0) {
        grid.innerHTML = `
            <div class="no-results" style="grid-column: 1 / -1;">
                <div class="no-results-icon">🔍</div>
                <p class="no-results-text">No perfumes found. Try a different search or filter.</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = products.map(perfume => `
        <div class="product-card" onclick="openModal(${perfume.id})">
            <div class="product-icon">✨</div>
            <h3 class="product-name">${perfume.name}</h3>
            <div class="product-prices">
                <div class="price-item">
                    <span class="price-label">Pet Bottle</span>
                    <span class="price-value">₹${perfume.petPrice}</span>
                </div>
                <div class="price-item">
                    <span class="price-label">Glass Bottle</span>
                    <span class="price-value">₹${perfume.glassPrice}</span>
                </div>
            </div>
            <button class="view-details-btn">View Details</button>
        </div>
    `).join('');
}

// Toggle search bar
function toggleSearch() {
    const searchContainer = document.getElementById('searchContainer');
    const searchInput = document.getElementById('searchInput');
    searchContainer.classList.toggle('active');
    
    if (searchContainer.classList.contains('active')) {
        setTimeout(() => searchInput.focus(), 300);
    }
}

// Clear search
function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.value = '';
    document.getElementById('clearBtn').classList.remove('active');
    filterProducts();
}

// Filter products based on search and filter
function filterProducts() {
    const searchValue = document.getElementById('searchInput').value.toLowerCase();
    const filterValue = document.getElementById('filterSelect').value;
    const clearBtn = document.getElementById('clearBtn');
    
    // Show/hide clear button
    if (searchValue) {
        clearBtn.classList.add('active');
    } else {
        clearBtn.classList.remove('active');
    }
    
    // Start with all perfumes
    let filtered = [...perfumes];
    
    // Apply search filter
    if (searchValue) {
        filtered = filtered.filter(perfume => 
            perfume.name.toLowerCase().includes(searchValue)
        );
    }
    
    // Apply dropdown filter
    switch(filterValue) {
        case 'pet':
            // Already filtered by search, no price change needed
            break;
        case 'glass':
            // Already filtered by search, no price change needed
            break;
        case 'price-low':
            filtered.sort((a, b) => a.petPrice - b.petPrice);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.petPrice - a.petPrice);
            break;
        case 'az':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'za':
            filtered.sort((a, b) => b.name.localeCompare(a.name));
            break;
    }
    
    filteredPerfumes = filtered;
    renderProducts(filtered);
    updateResultsCount(filtered.length);
}

// Update results count
function updateResultsCount(count) {
    const resultsCount = document.getElementById('resultsCount');
    resultsCount.textContent = `Showing ${count} perfume${count !== 1 ? 's' : ''}`;
}

// Open product modal
function openModal(productId) {
    const product = perfumes.find(p => p.id === productId);
    if (!product) return;
    
    currentProduct = product;
    
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalDescription').textContent = product.description;
    
    const modal = document.getElementById('productModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Reset to pet bottle selection
    document.querySelector('input[name="bottleType"][value="pet"]').checked = true;
}

// Close modal when clicking outside
document.getElementById('productModal').addEventListener('click', (e) => {
    if (e.target.id === 'productModal') {
        closeModal();
    }
});

// Order on WhatsApp
function orderOnWhatsApp() {
    if (!currentProduct) return;
    
    const selectedBottleType = document.querySelector('input[name="bottleType"]:checked').value;
    const bottleText = selectedBottleType === 'pet' ? 'Pet Bottle' : 'Glass Bottle';
    const price = selectedBottleType === 'pet' ? currentProduct.petPrice : currentProduct.glassPrice;
    
    const message = `Hi VM Mystique! 

I'd like to order:
📦 Product: ${currentProduct.name}
🛍️ Type: ${bottleText}
💰 Price: ₹${price}

Please confirm availability and delivery time.`;
    
    const whatsappUrl = `https://wa.me/918073099733?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Scroll to top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Handle bottom nav active state
document.querySelectorAll('.bottom-nav .nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
        // Don't prevent default for external links
        if (!this.getAttribute('href').startsWith('#')) {
            return;
        }
        
        e.preventDefault();
        
        // Remove active from all
        document.querySelectorAll('.bottom-nav .nav-item').forEach(nav => {
            nav.classList.remove('active');
        });
        
        // Add active to clicked
        this.classList.add('active');
        
        // Handle scroll
        const target = this.getAttribute('href');
        if (target === '#') {
            scrollToTop();
        } else {
            const element = document.querySelector(target);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});
