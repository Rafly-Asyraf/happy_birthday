# Desain Upgrade Interaksi & Personalisasi — Ultah Nisul ke-23

**Tanggal:** 2026-12-19
**Status:** Disetujui user (utamakan mobile-first)

## Intent & Why
Memperbarui website kartu ulang tahun bertema kucing agar:
1. Terasa personal & natural seperti chat santai pengirim ke **Nisul** (ulang tahun ke-**23**), memakai gaya informal **"i / u"**.
2. Interaksi dan animasinya jauh lebih hidup, responsif, dan menyenangkan dimainkan langsung lewat layar sentuh HP (**mobile-first**).

## Goals, Non-Goals, Anti-Goals
- **Goals:**
  - Semua teks UI, ucapan, quote kucing, surat, doa kue, dan kupon menggunakan gaya santai **"i / u"** untuk **Nisul (23)**.
  - Interaksi multi-tahap berbasis Pointer Events (`touch-action` tepat agar tidak bentrok dengan scroll HP):
    - Kotak pembuka **3x ketuk** dengan progres goyang, selotip sobek, kucing mengintip, lalu meledak terbuka.
    - Arena kucing: **usap/gosok kepala** (combo + hati + getar halus), **zona sentuh** berbeda (telinga/hidung/perut), **drag & drop** ikan & benang langsung ke kucing, **mode laser pointer** (mata, kepala, & paw kucing mengejar titik merah), serta **mood bertahap** (mager → penasaran → hepi → pesta 23) yang membuka **scratch card kupon** (gosok layar/canvas).
    - Galeri polaroid: efek *tilt* halus + swipe mobile nyaman.
    - Surat Kucing Pos: animasi segel terbuka + teks muncul bertahap (*type/fade reveal*).
    - Kue **23**: lilin angka **2** dan **3** (plus lilin hias), bisa ditiup **tahan tombol (hold-to-blow meter)** atau ketuk langsung per lilin sampai padam semua + asap + konfeti/kembang api.
  - Mobile-first: area sentuh minimal ~44px, tidak ada overflow horizontal, performa mulus di HP, tetap aman saat `prefers-reduced-motion` aktif.
- **Non-Goals:**
  - Tidak mengganti file foto (`assets/photos/`) atau file MP3 custom (`assets/music/`) karena user tidak memintanya.
  - Tidak menambah backend, build step, atau dependency eksternal (tetap pure HTML/CSS/JS siap GitHub Pages).
- **Anti-Goals:**
  - Gesture drag/usap yang bikin user gagal scroll halaman di HP.
  - Bahasa kaku/formal ("saya/anda" atau "aku/kamu").
  - Animasi berat yang bikin patah-patah di layar HP.

## Constraints
- Static site vanilla (`index.html`, `styles.css`, `config.js`, `audio.js`, `app.js`).
- Mobile-first viewport (`360px–490px` sebagai prioritas utama, tetap rapi di desktop).
- Aksesibilitas dasar (fallback tombol/klik & keyboard tetap jalan untuk semua interaksi drag/gosok/hold).
- Tidak menambah library luar.

## Approaches Considered
1. **A. Interaksi langsung & mini-game berbasis Pointer Events (Dipilih — digabung sentuhan halus B)**
   - Kotak 3x ketuk, usap/zona sentuh kucing, drag ikan/benang, laser pointer, scratch card kupon, dan hold-to-blow lilin 23, ditambah transisi halus & tilt galeri.
   - *Trade-off:* kode JS/CSS lebih padat, tapi benar-benar terasa kompleks dan seru di HP.
2. **B. Fokus animasi sinematik & scroll-linked saja**
   - Transisi visual dramatis, paralaks scroll, klik tetap simpel.
   - *Trade-off:* lebih ringan dikodekan, tapi kurang memenuhi permintaan "kompleks interaksinya".

User menyetujui kombinasi A (utama) + sentuhan halus B dengan penekanan **mobile-first**.

## Decided Details
- **Penerima:** Nisul, ulang tahun ke-23.
- **Gaya bahasa:** Santai, informal, memakai **"i"** (pengirim) dan **"u"** (Nisul), tidak lebay/canggung.
- **Prioritas UX:** Mobile-first (area sentuh nyaman, `touch-action` terukur hanya di area drag/gosok/laser/scratch agar scroll halaman tetap lancar, performa GPU-friendly `transform`/`opacity`).

## Left to Builder
- Detail teks kupon default (tetap bisa diedit di `config.js`), SFX Web Audio tambahan (purr, boop, laser chirp, scratch/whoosh, pop bertingkat), serta tuning fisika/timing partikel agar mulus di mobile.
