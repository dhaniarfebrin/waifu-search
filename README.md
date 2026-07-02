# 🌸 Waifu Search App

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge&logo=react-query&logoColor=white)

Aplikasi mobile berbasis **React Native CLI** untuk mencari, menelusuri, dan melihat gambar Waifu secara *infinite scroll*. Aplikasi ini mengonsumsi [API publik dari waifu.im](https://api.waifu.im) dan didesain dengan antarmuka *Dark Theme* yang estetis bergaya Pinterest (Masonry Layout).

---

## ✨ Fitur Utama

- 🧱 **Masonry Layout (Pinterest Style):** Grid gambar dinamis yang menyesuaikan proporsi/dimensi gambar asli tanpa menyisakan ruang kosong yang kaku (ditenagai oleh `@shopify/flash-list` v2).
- ♾️ **Infinite Scrolling:** Eksplorasi ribuan gambar tanpa henti dengan performa tingkat tinggi pada list.
- 🎨 **Skeleton Loading Pintar:** Saat memuat gambar, komponen akan menampilkan *placeholder* berdasarkan `dominantColor` (Warna dominan) dari API, menghasilkan transisi visual yang sangat mulus.
- 🔍 **Filter Lanjutan:**
  - **Rating Konten:** Pisahkan gambar yang aman (SFW) dan sensitif (NSFW).
  - **Orientasi:** Cari spesifik gambar *Portrait*, *Landscape*, atau *Semua*.
  - **Urutkan:** Urutkan berdasarkan *Acak*, *Favorit*, atau *Terbaru*.
- 🖼️ **Detail Screen:** Tampilan gambar dalam ukuran penuh lengkap dengan *metadata* (Tag/Badge, Tanggal Upload, Sumber Asli, Dimensi Gambar).
- ⚡ **Kinerja Optimal:** Penggunaan `react-native-fast-image` untuk *caching* gambar agresif dan TanStack Query untuk manajemen *state* API (termasuk penanganan *rate limit*).

---

## 🛠️ Tech Stack & Library

Proyek ini dibangun di atas arsitektur terbaru React Native (**New Architecture Enabled**):

- **Framework:** React Native CLI (v0.86)
- **Bahasa:** TypeScript
- **Data Fetching:** `@tanstack/react-query` + `axios`
- **Routing & Navigasi:** `@react-navigation/native` & `@react-navigation/native-stack`
- **List Rendering:** `@shopify/flash-list`
- **Image Rendering:** `react-native-fast-image`
- **Styling:** `nativewind` (TailwindCSS v3) + `react-native-reanimated` (Untuk interop styling CSS Nativewind v4).

---

## 📂 Struktur Proyek

```text
src/
├── api/
│   └── axiosClient.ts         # Konfigurasi Axios & interseptor (Handling 429/403)
├── components/
│   ├── FilterModal.tsx        # Bottom sheet modal untuk memilih filter pencarian
│   └── ImageCard.tsx          # Kartu rendering individual untuk gambar masonry
├── hooks/
│   └── useWaifuImages.ts      # Kustom TanStack useInfiniteQuery hook
├── screens/
│   ├── DetailScreen.tsx       # Tampilan detail layar penuh (Metadata & Tags)
│   └── HomeScreen.tsx         # Layar utama (Header, Grid FlashList, Pemanggilan Hook)
└── types/
    └── waifu.ts               # Type Definitions / Interface API
App.tsx                        # Root Navigation & QueryClient Provider
```

---

## 🚀 Instalasi & Persiapan

### 1. Prasyarat Sistem
Pastikan Anda sudah menyiapkan environment React Native di mesin Anda:
- Node.js (v18+)
- CocoaPods & Ruby (Untuk iOS)
- Android Studio / Xcode
- [Dokumentasi Lengkap Setup Environment React Native](https://reactnative.dev/docs/set-up-your-environment)

### 2. Kloning Proyek
```bash
git clone <url-repositori-ini>
cd waifu-search
```

### 3. Install Dependensi (Node Modules)
```bash
npm install
```
> *Catatan:* Jika ada peringatan kompatibilitas *peer dependencies* (karena RN versi baru), disarankan menggunakan flag `--legacy-peer-deps`.

### 4. Install Dependensi iOS (Pods)
```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

---

## 📱 Menjalankan Aplikasi

### Memulai Metro Bundler
Sebelum menjalankan aplikasi ke perangkat, mulai server Metro:
```bash
npm start
```

### Menjalankan di iOS
Jalankan perintah ini di tab terminal baru:
```bash
npm run ios
```
*Untuk menjalankan di perangkat fisik iPhone (via USB):*
1. Buka `ios/WaifuSearch.xcworkspace` di Xcode.
2. Ke tab **Signing & Capabilities** pada target WaifuSearch, pilih *Personal Team* Anda (Apple ID).
3. Sambungkan iPhone, pilih perangkat Anda di menu kiri atas Xcode, lalu klik tombol **Play (Build)**. 
4. Di iPhone, percayai *developer* melalui pengaturan `Settings > General > VPN & Device Management`.

### Menjalankan di Android
Pastikan emulator berjalan atau perangkat Android tersambung, lalu jalankan:
```bash
npm run android
```

---

## 📝 Catatan Tambahan (API)
Aplikasi ini diizinkan untuk digunakan berkat keberadaan **API Publik Waifu.im**. 
Dokumentasi API lengkap bisa dilihat di: [docs.waifu.im](https://docs.waifu.im/)

*Terdapat interceptor di dalam aplikasi yang akan memunculkan alert secara native apabila API merespons dengan status `429` (Too Many Requests / Rate Limit).*

---
*Dibuat dengan ❤️ untuk eksplorasi estetika dan performa React Native.*