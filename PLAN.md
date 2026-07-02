# Waifu Search App - Development Plan

Aplikasi mobile berbasis React Native CLI untuk mencari dan menelusuri gambar Waifu menggunakan API dari `waifu.im`.

## Tech Stack
- **Framework:** React Native CLI
- **Language:** TypeScript
- **Styling:** NativeWind (TailwindCSS)
- **Data Fetching & State:** TanStack Query (`useInfiniteQuery`), Axios
- **List Rendering:** `@shopify/flash-list`
- **Image Rendering:** `react-native-fast-image`
- **Navigation:** React Navigation (`@react-navigation/native-stack`)

## Desain & UI (Dark Theme)
- **Background Utama:** Hitam/Abu-abu gelap (`bg-slate-950`).
- **Aksen Utama:** Pink pastel (`text-pink-400` / `bg-pink-500`).
- **Image Placeholder:** Warna background dinamis berdasarkan `dominantColor` dari API saat gambar sedang di-load.

---

## Fase Pengembangan

### Fase 1: Setup Proyek & Instalasi Dependencies
**Tujuan:** Membuat kerangka proyek React Native dan mengonfigurasi semua library eksternal.

1.  Inisialisasi proyek React Native CLI dengan template TypeScript.
    -   *Perintah*: `npx react-native@latest init WaifuSearch --template react-native-template-typescript`
    -   Pindahkan isi folder proyek (jika diperlukan) agar sesuai dengan struktur direktori.
2.  Instalasi dependensi navigasi:
    -   `@react-navigation/native`, `@react-navigation/native-stack`
    -   `react-native-screens`, `react-native-safe-area-context`.
3.  Instalasi dependensi data & performa:
    -   `axios`, `@tanstack/react-query`
    -   `@shopify/flash-list`, `react-native-fast-image`
4.  Instalasi dan konfigurasi `nativewind` dan `tailwindcss` sesuai dokumentasi NativeWind untuk React Native CLI.
5.  Konfigurasi iOS (Pod install) dan pastikan aplikasi bisa di-_build_ (Hello World).

### Fase 2: Setup API Client & TanStack Query
**Tujuan:** Membangun fondasi untuk mengambil data dari API `waifu.im` dengan aman.

1.  Buat folder `src/api`.
2.  Buat file `axiosClient.ts`:
    -   Set `baseURL: 'https://api.waifu.im'`.
    -   Tambahkan header wajib: `User-Agent: WaifuSearchApp/1.0` (Penting: untuk menghindari blokir Cloudflare).
    -   Tambahkan Interceptor untuk menangkap error `429` (Rate Limit) dan `403` (Forbidden) dan tampilkan `Alert.alert`.
3.  Buat folder `src/hooks`.
4.  Buat file `useWaifuImages.ts`:
    -   Gunakan `useInfiniteQuery` dari TanStack Query.
    -   Implementasikan fungsi _fetch_ ke `/images`.
    -   Tangani parameter: `isNsfw`, `orientation`, `orderBy`, `page`, dan `pageSize` (default 30).
    -   Konfigurasi `getNextPageParam` berdasarkan respons API (`hasNextPage`, `pageNumber`).
5.  Bungkus `App.tsx` dengan `QueryClientProvider`.

### Fase 3: Pengembangan Home Screen & UI List
**Tujuan:** Menampilkan grid gambar dengan fitur _infinite scroll_ dan efek _masonry_/_grid_.

1.  Buat folder `src/screens` dan buat `HomeScreen.tsx`.
2.  Setup Navigation Container di `App.tsx` dan daftarkan `HomeScreen`.
3.  Di `HomeScreen`, panggil hook `useWaifuImages`.
4.  Implementasikan UI Header dengan judul "Waifu Search".
5.  Implementasikan `@shopify/flash-list` (gunakan `MasonryFlashList` jika mendukung, atau `FlashList` biasa dengan `numColumns={2}`).
6.  Buat komponen `ImageCard.tsx`:
    -   Gunakan `FastImage`.
    -   Terapkan _skeleton loading_ dengan membungkus gambar menggunakan `View` yang memiliki `backgroundColor` dari properti `dominantColor` API.
7.  Tangani state *Loading*, *Error*, dan *Empty*.
8.  Tambahkan indikator loading di bawah list saat _fetching next page_.

### Fase 4: Pengembangan Fitur Filter
**Tujuan:** Memberikan kontrol kepada pengguna untuk memfilter hasil pencarian.

1.  Buat komponen modal atau _bottom sheet_ sederhana untuk menu Filter (bisa menggunakan `Modal` bawaan React Native).
2.  Buat _local state_ di `HomeScreen` untuk menyimpan filter aktif:
    -   `isNsfw` (Boolean: SFW / NSFW)
    -   `orientation` (String: ALL / LANDSCAPE / PORTRAIT)
    -   `orderBy` (String: RANDOM / FAVORITES / UPLOADED_AT)
3.  Buat UI tombol/opsi (_Chip/Pill_) untuk mengatur state tersebut.
4.  Saat tombol "Apply" di filter ditekan, perbarui parameter yang dikirim ke hook `useWaifuImages` agar TanStack Query memicu _refetch_ dari halaman pertama.

### Fase 5: Pengembangan Detail Screen
**Tujuan:** Menampilkan gambar dalam ukuran penuh beserta metadatanya.

1.  Buat `DetailScreen.tsx` di `src/screens`.
2.  Tambahkan `DetailScreen` ke routing/navigasi di `App.tsx`.
3.  Ubah `ImageCard` di Home agar bisa di-klik (`Pressable`), dan navigasikan ke `DetailScreen` dengan membawa parameter data gambar (tipe/interface gambar).
4.  Di `DetailScreen`:
    -   Gunakan `FastImage` dengan `resizeMode="contain"` untuk gambar utama (Full screen atau tinggi dinamis).
    -   Gunakan background hitam (`bg-black`).
    -   Buat panel informasi (_Bottom Card Overlay_ atau elemen di bawah gambar):
        -   Tampilkan _Tags_ menggunakan _badges_ (misal: "waifu", "oppai").
        -   Tampilkan tanggal upload (`uploadedAt`) yang diformat.
        -   Tampilkan asal/_source_ gambar.
    -   Sediakan tombol _Back_ melayang di pojok kiri atas.

### Fase 6: Finalisasi & Build Check
**Tujuan:** Memastikan aplikasi berjalan lancar, tidak ada error tipe, dan lolos kompilasi.

1.  Rapikan kode (hapus console.log, periksa indentasi).
2.  Jalankan `tsc --noEmit` untuk memastikan tidak ada error TypeScript.
3.  Jalankan aplikasi di emulator/device untuk memastikan tidak ada _crash_ pada interaksi filter maupun _infinite scroll_.

### Fase 7: Implementasi Masonry Layout (Pinterest Style)
**Tujuan:** Membuat layout list gambar dinamis menyesuaikan proporsi aslinya seperti Pinterest, menghindari ruang kosong tak seimbang.

1.  Gunakan prop `masonry={true}` pada komponen `FlashList` di `HomeScreen.tsx`. (Didukung secara default oleh `FlashList` v2 di New Architecture).
2.  Gunakan prop `optimizeItemArrangement={true}` agar FlashList mengelola urutan item demi meratakan tinggi kolom.
3.  Pastikan fallback ukuran kartu di `ImageCard.tsx` (dari fase 3) sudah menangani flex height, karena FlashList Masonry akan menumpuk kartu berapapun tinggi tiap sel.
