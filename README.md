# Porto Aldho 2027

Website portofolio **Video Editor · Digital Ads · Web Developer** — React + Vite dengan animasi ReactBits (SplitText, BlurText, CountUp, SpotlightCard, TiltedCard, Magnet, RotatingText, ScrollVelocity).

## Menjalankan

```bash
npm install
npm run dev
```

Buka alamat yang muncul (biasanya http://localhost:5173).

Build untuk online (Vercel / Netlify / hosting biasa):

```bash
npm run build     # hasil di folder dist/
```

## Mengisi konten

| Yang mau diubah | File |
|---|---|
| Nama, kontak, teks hero, layanan, harga, testimoni | `src/data/site.js` |
| Daftar karya (card portofolio) | `src/data/portfolio.js` |
| Foto & video | `public/portfolio/` (lihat `TARUH-FILE-DI-SINI.txt`) |
| Warna | `src/index.css` bagian `:root` |

## Komponen ReactBits

Semua komponen sudah ada di `src/components/` (versi JS + CSS), jadi tidak perlu install lagi.
Kalau mau menambah komponen ReactBits lain:

```bash
npx shadcn@latest add @react-bits/NamaKomponen-JS-CSS
```

(`components.json` dengan registry `@react-bits` sudah disiapkan.)

## Struktur

```
src/
  components/   SplitText, BlurText, CountUp, SpotlightCard, TiltedCard,
                Magnet, RotatingText, ScrollVelocity, Reveal, Media, Icons
  sections/     TopBar, Navbar, Hero, ProfileCard, Showcase, Services,
                Portfolio (card + modal), Process, Brands, CtaBanner,
                Pricing, Testimonials, FinalCta, Footer
  data/         site.js, portfolio.js
public/portfolio/   <- taruh file karya di sini
```
