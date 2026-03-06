# Menu Restoran - PWA Application 🍽️

Aplikasi web modern untuk menampilkan menu restoran dengan berbagai fitur canggih dan pengalaman pengguna yang optimal.

## ✨ Fitur Utama

### 1. **Tampilan Menu Restoran**
- Menampilkan daftar menu dengan gambar, nama, deskripsi, dan harga
- Grid layout responsif yang menyesuaikan dengan ukuran layar
- Animasi smooth saat hover dan interaksi
- Lazy loading untuk performa optimal

### 2. **Pencarian (Search)**
- Real-time search dengan debouncing
- Pencarian berdasarkan nama menu atau deskripsi
- UI feedback langsung saat mengetik

### 3. **Filter Kategori**
- Filter berdasarkan kategori: Semua, Pembuka, Utama, Penutup, Minuman
- Visual indicator untuk kategori yang aktif
- Smooth transition antar filter

### 4. **Sorting/Pengurutan**
- Urutkan berdasarkan:
  - Harga: Rendah ke Tinggi
  - Harga: Tinggi ke Rendah
  - Nama: A-Z
  - Nama: Z-A
- Dropdown select yang mudah digunakan

### 5. **Responsive Design**
- Optimized untuk Desktop (4 kolom)
- Tablet (2-3 kolom)
- Mobile (1 kolom)
- Sticky header dengan scroll
- Touch-friendly button sizes

### 6. **Dark Mode**
- Toggle dark/light mode dengan animasi smooth
- Preference tersimpan di localStorage
- Icon yang berubah sesuai mode
- Semua komponen mendukung dark mode

### 7. **Fitur Favorit**
- Tambah/hapus menu dari favorit
- Counter badge untuk jumlah favorit
- Modal untuk melihat semua favorit
- Data tersimpan di localStorage
- Floating action button dengan animasi

## 🚀 Teknologi yang Digunakan

### Frontend
- **HTML5** - Struktur semantik modern
- **CSS3** - Custom animations dan transitions
- **JavaScript (ES6+)** - Logic dan interaktivity
- **Tailwind CSS** - Utility-first CSS framework via CDN

### PWA Features
- **Service Worker** - Offline functionality
- **Workbox** - Advanced caching strategies
- **Web App Manifest** - Installable app
- **Cache API** - Asset caching

### Caching Strategies
1. **Precache and Route** - Internal CSS & JS
2. **Stale While Revalidate** - Tailwind CSS CDN
3. **Network First** - Data JSON (fresh data prioritas)

## 📂 Struktur Proyek

```
resto-pwa/
├── index.html              # Main HTML file
├── styles.css              # Custom CSS & animations
├── app.js                  # Main JavaScript logic
├── data.json               # Restaurant menu data
├── manifest.json           # PWA manifest
├── service-worker.js       # Service worker with Workbox
├── generate-icons.html     # Icon generator utility
├── icon-192x192.png        # PWA icon (192x192)
├── icon-512x512.png        # PWA icon (512x512)
└── README.md               # Documentation
```

## 🎯 Cara Menggunakan

### 1. Setup Awal

```bash
# Clone atau download project
cd resto-pwa

# Tidak perlu instalasi dependencies karena menggunakan CDN
```

### 2. Jalankan Aplikasi

**Menggunakan Live Server (VS Code):**
```bash
# Install extension "Live Server" di VS Code
# Klik kanan pada index.html
# Pilih "Open with Live Server"
```

**Menggunakan Python:**
```bash
# Python 3
python -m http.server 8000

# Buka browser: http://localhost:8000
```

**Menggunakan Node.js:**
```bash
# Install http-server globally
npm install -g http-server

# Run server
http-server -p 8000

# Buka browser: http://localhost:8000
```

**Menggunakan PHP:**
```bash
php -S localhost:8000

# Buka browser: http://localhost:8000
```

### 3. Install sebagai PWA

1. Buka aplikasi di browser (Chrome/Edge recommended)
2. Klik tombol "Install App" di header
3. Atau klik icon Install di address bar
4. Aplikasi akan terinstall dan bisa diakses offline

## 🎨 Customization

### Mengubah Data Menu

Edit file `data.json`:
```json
{
  "id": 1,
  "name": "Nama Menu",
  "category": "main", // appetizer, main, dessert, drink
  "price": 35000,
  "description": "Deskripsi menu",
  "image": "URL_GAMBAR"
}
```

### Mengubah Warna Tema

Edit di `index.html` (Tailwind config):
```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: '#f97316', // Ubah warna primary
      }
    }
  }
}
```

Edit di `manifest.json`:
```json
{
  "theme_color": "#f97316", // Ubah theme color
  "background_color": "#ffffff"
}
```

### Menambah Kategori Baru

1. Tambahkan button di `index.html`:
```html
<button class="filter-btn" data-category="new-category">
  <svg>...</svg>
  Kategori Baru
</button>
```

2. Tambahkan label di `app.js`:
```javascript
const categoryLabels = {
  // ... existing categories
  'new-category': 'Kategori Baru'
};
```

## 🔧 Fitur Teknis

### LocalStorage Usage
- `darkMode`: Menyimpan preferensi dark mode
- `favorites`: Array ID menu favorit

### Service Worker Caching
- **tailwind-cdn-cache**: Tailwind CSS (7 hari)
- **image-cache**: Images dari Unsplash (30 hari, max 50 entries)
- **google-fonts-cache**: Google Fonts (1 tahun)
- **data-cache**: JSON data (1 hari)
- **default-cache**: Fallback untuk request lainnya

### Performance Optimizations
- Lazy loading images
- Debounced search (300ms)
- Service Worker caching
- Minified assets via CDN
- Smooth animations (60fps)

## 📱 Browser Support

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ⚠️ IE11 (Limited support, no PWA)

## 🐛 Troubleshooting

### Service Worker tidak terdaftar
```javascript
// Pastikan menggunakan HTTPS atau localhost
// Check console untuk error messages
// Pastikan service-worker.js accessible
```

### Icons tidak muncul
```bash
# Pastikan icon files ada di root directory
# Check manifest.json path
# Generate icons using generate-icons.html
```

### Data tidak dimuat
```javascript
// Check data.json format (valid JSON)
// Check browser console untuk errors
// Pastikan fetch API didukung browser
```

### Dark mode tidak tersimpan
```javascript
// Check localStorage available
// Pastikan tidak di incognito mode
// Clear cache dan reload
```

## 🚀 Deployment

### GitHub Pages
```bash
# Push ke GitHub repository
# Settings > Pages > Source: main branch
# URL: https://username.github.io/resto-pwa
```

### Netlify
```bash
# Drag & drop folder ke Netlify
# Atau connect GitHub repository
# Auto deploy on push
```

### Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production
vercel --prod
```

## 📝 License

MIT License - Feel free to use for personal or commercial projects

## 👨‍💻 Developer

Dibuat sebagai contoh aplikasi PWA modern dengan fitur lengkap untuk restaurant menu management.

---

**Happy Coding! 🎉**

Untuk pertanyaan atau saran, silakan buat issue di repository ini.
