# Website Ulang Tahun Interaktif — Edisi Nisul 23 🐾

Website ulang tahun *mobile-first* yang santai, lucu, interaktif bertema kucing, memakai gaya bahasa informal (**"w / u"**) khusus buat **Nisul (23 tahun)**, musik modern, dan 100% siap di-deploy ke **GitHub Pages**.

## Fitur Utama
- **Pembukaan Kotak Kardus 3x Ketuk**: ketuk 3 kali — kotak makin goyang, selotip sobek, mata kucing ngintip, lalu kebuka lebar sambil konfeti & suara *miaw*.
- **Arena Kucing Multi-Interaksi (Mobile-First)**:
  - **Usap/gosok kepala** langsung di layar (ada *combo counter* + partikel hati).
  - **Zona sentuh berbeda** (kepala, telinga, hidung *boop*, perut geli) dengan reaksi animasi & SFX sendiri.
  - **Drag & Drop** ikan 🐟 dan bola benang 🧶 langsung ke kucing.
  - **Mode Laser Pointer 🔴**: mata, kepala, dan tangan kucing ngejar titik merah ke mana pun jari/kursor gerak.
  - **Mood bertahap** (*Masih Mager* → *Mulai Kepo* → *Hepi Banget* → *Mode Pesta 23*).
  - Saat **100%**, terbuka **kartu kupon gosok (*scratch card*)** yang bisa digosok langsung pakai jari (plus tombol *Buka Langsung* buat aksesibilitas).
- **Musik Modern (Web Audio API)** atau ganti pakai MP3 sendiri di `assets/music/lagu-modern.mp3`.
- **Galeri Foto Polaroid**: geser nyaman di HP, efek *3D tilt* halus, dan *lightbox*.
- **Surat Kucing Pos**: segel amplop terbuka + paragraf muncul bertahap.
- **Kue Ulang Tahun 23**: lilin angka **2** & **3**, bisa **tahan tombol (hold-to-blow meter)** atau **ketuk lilin satu-satu** sampai padam semua + asap + konfeti.
- **Efek tap jejak kaki kucing (`🐾`)** di mana pun layar diketuk, tetap ringan & menghormati *reduced motion*.

## Cara Edit
Cukup edit **[config.js](config.js)** untuk mengganti nama, umur, foto, quote kucing, kupon hadiah, surat, atau musik.

## Menjalankan Tes Lokal
```bash
node --test tests/*.test.mjs
```

## Cara Deploy ke GitHub Pages
1. Pastikan yang di-upload/push ke repo GitHub adalah isi folder `ultah/` ini (termasuk `.nojekyll`).
2. Buka **Settings → Pages → Source: Deploy from a branch**.
3. Pilih branch `main` dan folder `/ (root)`, lalu **Save**.
4. Tunggu ±1 menit, link website siap dikirim ke Nisul!
