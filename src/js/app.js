// State Management
let allMenus = [];
let filteredMenus = [];
let currentCategory = 'all';
let currentSort = 'default';
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// DOM Elements
const menuGrid = document.getElementById('menuGrid');
const loadingState = document.getElementById('loadingState');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const filterBtns = document.querySelectorAll('.filter-btn');
const darkModeToggle = document.getElementById('darkModeToggle');
const favoritesBtn = document.getElementById('favoritesBtn');
const favoritesModal = document.getElementById('favoritesModal');
const closeFavoritesModal = document.getElementById('closeFavoritesModal');
const favoritesContent = document.getElementById('favoritesContent');
const favoritesCount = document.getElementById('favoritesCount');
const installBtn = document.getElementById('installBtn');
const onlineStatus = document.getElementById('onlineStatus');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initDarkMode();
    loadMenuData();
    setupEventListeners();
    updateFavoritesCount();
    setupPWA();
    setupOnlineStatus();
});

// Dark Mode
function initDarkMode() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.documentElement.classList.add('dark');
    }
}

function toggleDarkMode() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('darkMode', isDark);
    
    // Add animation effect
    darkModeToggle.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        darkModeToggle.style.transform = 'rotate(0deg)';
    }, 300);
}

// Load Menu Data
async function loadMenuData() {
    try {
        const response = await fetch('/src/data/data.json');
        if (!response.ok) throw new Error('Failed to load menu data');
        
        allMenus = await response.json();
        filteredMenus = [...allMenus];
        
        // Hide loading, show grid
        loadingState.classList.add('hidden');
        menuGrid.classList.remove('hidden');
        
        renderMenus();
    } catch (error) {
        console.error('Error loading menu data:', error);
        loadingState.innerHTML = `
            <div class="text-center py-20">
                <svg class="w-16 h-16 mx-auto text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <p class="mt-4 text-gray-600 dark:text-gray-300">Gagal memuat data menu</p>
                <button onclick="location.reload()" class="mt-4 px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                    Coba Lagi
                </button>
            </div>
        `;
    }
}

// Render Menus
function renderMenus() {
    if (filteredMenus.length === 0) {
        menuGrid.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }
    
    menuGrid.classList.remove('hidden');
    emptyState.classList.add('hidden');
    
    menuGrid.innerHTML = filteredMenus.map(menu => createMenuCard(menu)).join('');
    
    // Add event listeners to favorite buttons
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const menuId = parseInt(btn.dataset.id);
            toggleFavorite(menuId);
        });
    });
}

// Create Menu Card
function createMenuCard(menu) {
    const isFavorite = favorites.includes(menu.id);
    const categoryLabels = {
        appetizer: 'Pembuka',
        main: 'Utama',
        dessert: 'Penutup',
        drink: 'Minuman'
    };
    
    return `
        <div class="menu-card bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <div class="relative overflow-hidden group bg-gray-200 dark:bg-gray-700">
                <img 
                    src="${menu.image}" 
                    alt="${menu.name}" 
                    class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    crossorigin="anonymous"
                    onerror="this.onerror=null; this.src='data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27400%27 height=%27300%27%3E%3Crect fill=%27%23f3f4f6%27 width=%27400%27 height=%27300%27/%3E%3Ctext fill=%27%239ca3af%27 font-family=%27system-ui%27 font-size=%2724%27 x=%2750%25%27 y=%2750%25%27 text-anchor=%27middle%27 dominant-baseline=%27middle%27%3E${menu.name}%3C/text%3E%3C/svg%3E';"
                >
                <div class="absolute top-2 left-2">
                    <span class="px-3 py-1 bg-orange-500 text-white text-xs font-semibold rounded-full">
                        ${categoryLabels[menu.category]}
                    </span>
                </div>
                <button 
                    class="favorite-btn absolute top-2 right-2 p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
                    data-id="${menu.id}"
                    aria-label="Tambah ke favorit"
                >
                    <svg class="w-5 h-5 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'}" fill="${isFavorite ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                    </svg>
                </button>
            </div>
            
            <div class="p-5">
                <h3 class="text-lg font-bold text-gray-800 dark:text-white mb-2 line-clamp-1">
                    ${menu.name}
                </h3>
                <p class="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2 min-h-[40px]">
                    ${menu.description}
                </p>
                <div class="flex items-center justify-between">
                    <div class="text-2xl font-bold text-orange-500">
                        Rp ${menu.price.toLocaleString('id-ID')}
                    </div>
                    <button class="add-to-cart-btn px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium">
                        Pesan
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Filter and Search
function applyFilters() {
    let results = [...allMenus];
    
    // Apply category filter
    if (currentCategory !== 'all') {
        results = results.filter(menu => menu.category === currentCategory);
    }
    
    // Apply search filter
    const searchQuery = searchInput.value.toLowerCase().trim();
    if (searchQuery) {
        results = results.filter(menu => 
            menu.name.toLowerCase().includes(searchQuery) ||
            menu.description.toLowerCase().includes(searchQuery)
        );
    }
    
    // Apply sorting
    applySorting(results);
    
    filteredMenus = results;
    renderMenus();
}

// Apply Sorting
function applySorting(menus) {
    switch (currentSort) {
        case 'price-asc':
            menus.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            menus.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            menus.sort((a, b) => a.name.localeCompare(b.name, 'id'));
            break;
        case 'name-desc':
            menus.sort((a, b) => b.name.localeCompare(a.name, 'id'));
            break;
        default:
            // Keep original order
            break;
    }
}

// Favorites Management
function toggleFavorite(menuId) {
    const index = favorites.indexOf(menuId);
    
    if (index > -1) {
        favorites.splice(index, 1);
        showNotification('Dihapus dari favorit', 'info');
    } else {
        favorites.push(menuId);
        showNotification('Ditambahkan ke favorit', 'success');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoritesCount();
    renderMenus();
}

function updateFavoritesCount() {
    favoritesCount.textContent = favorites.length;
    if (favorites.length > 0) {
        favoritesCount.classList.remove('hidden');
    } else {
        favoritesCount.classList.add('hidden');
    }
}

function showFavoritesModal() {
    if (favorites.length === 0) {
        favoritesContent.innerHTML = `
            <div class="text-center py-12">
                <svg class="w-20 h-20 mx-auto text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
                <h3 class="mt-4 text-xl font-semibold text-gray-700 dark:text-gray-300">Belum ada favorit</h3>
                <p class="mt-2 text-gray-500 dark:text-gray-400">Tambahkan menu favorit Anda dengan menekan tombol hati</p>
            </div>
        `;
    } else {
        const favoriteMenus = allMenus.filter(menu => favorites.includes(menu.id));
        favoritesContent.innerHTML = `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                ${favoriteMenus.map(menu => createMenuCard(menu)).join('')}
            </div>
        `;
        
        // Re-attach event listeners
        favoritesContent.querySelectorAll('.favorite-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const menuId = parseInt(btn.dataset.id);
                toggleFavorite(menuId);
                showFavoritesModal(); // Refresh modal
            });
        });
    }
    
    favoritesModal.classList.remove('hidden');
}

function hideFavoritesModal() {
    favoritesModal.classList.add('hidden');
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 ${
        type === 'success' ? 'bg-green-500' : 
        type === 'error' ? 'bg-red-500' : 
        'bg-blue-500'
    } text-white font-medium`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Event Listeners Setup
function setupEventListeners() {
    // Search
    searchInput.addEventListener('input', debounce(applyFilters, 300));
    
    // Category filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            applyFilters();
        });
    });
    
    // Sort
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        applyFilters();
    });
    
    // Dark mode
    darkModeToggle.addEventListener('click', toggleDarkMode);
    
    // Favorites
    favoritesBtn.addEventListener('click', showFavoritesModal);
    closeFavoritesModal.addEventListener('click', hideFavoritesModal);
    
    // Close modal on outside click
    favoritesModal.addEventListener('click', (e) => {
        if (e.target === favoritesModal) {
            hideFavoritesModal();
        }
    });
    
    // Close modal on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !favoritesModal.classList.contains('hidden')) {
            hideFavoritesModal();
        }
    });
}

// Debounce utility
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// PWA Setup
let deferredPrompt;

function setupPWA() {
    // Register service worker
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/public/service-worker.js')
                .then(registration => {
                    console.log('Service Worker registered:', registration);
                })
                .catch(error => {
                    console.log('Service Worker registration failed:', error);
                });
        });
    }
    
    // Install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        installBtn.classList.remove('hidden');
    });
    
    installBtn.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        
        console.log(`User response: ${outcome}`);
        deferredPrompt = null;
        installBtn.classList.add('hidden');
    });
    
    // Installed
    window.addEventListener('appinstalled', () => {
        console.log('PWA installed');
        showNotification('Aplikasi berhasil diinstall!', 'success');
    });
}

// Online/Offline Status
function setupOnlineStatus() {
    function updateOnlineStatus() {
        if (navigator.onLine) {
            onlineStatus.innerHTML = `
                <span class="w-2 h-2 bg-green-500 rounded-full"></span>
                Online
            `;
        } else {
            onlineStatus.innerHTML = `
                <span class="w-2 h-2 bg-red-500 rounded-full"></span>
                Offline
            `;
        }
    }
    
    window.addEventListener('online', () => {
        updateOnlineStatus();
        showNotification('Koneksi kembali', 'success');
    });
    
    window.addEventListener('offline', () => {
        updateOnlineStatus();
        showNotification('Tidak ada koneksi', 'error');
    });
    
    updateOnlineStatus();
}
