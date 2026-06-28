# Aqljon — AI Akademiya (1–80 qadam, interaktiv sayt)

To'liq AI kursi: **AI Media** (1–40) va **AI Marketing** (41–80) — 4 modul,
80 qadam. aqljon.uz uslubidagi och, animatsiyali statik web-sayt.
Yangi boshlovchilar uchun mo'ljallangan.

## Xususiyatlar

- 🎨 **Zamonaviy dizayn** — gradient ranglar, "aurora" animatsiyali fon, shisha (glassmorphism) kartalar.
- ✨ **Animatsiyalar** — scroll bo'ylab ochiluvchi kartalar, suzuvchi orblar, raqam sanagichlari, hover effektlari.
- 🧩 **40 ta dars kartasi** — har birida SVG ikonka, tur belgisi (Dars / Amaliyot / Test) va bo'limlar:
  🎯 Maqsad · 📖 Mazmun · 🔧 Vositalar · 🛠 Amaliyot · ✅ Tekshiruv.
- ✅ **Progress kuzatuvi** — har bir qadamni "Bajarildi" deb belgilash (brauzerda `localStorage` orqali saqlanadi).
- 📊 **Scroll progress** va aktiv navigatsiya.
- 📱 **Mobil uchun moslashgan** (responsive).

## Tuzilishi

| Fayl | Vazifasi |
|------|----------|
| `index.html` | Sahifa skeleti, hero va yakun bo'limlari |
| `styles.css` | Barcha dizayn va animatsiyalar |
| `data.js` | 40 ta qadamning to'liq dars matni (ma'lumot) |
| `script.js` | Kartalarni chizish, ikonalar, progress, animatsiyalar |

## Ishga tushirish

Hech qanday qurish (build) yoki bog'lanish kerak emas — `index.html` ni
brauzerda oching. Yoki lokal server:

```bash
python3 -m http.server 8000
# keyin http://localhost:8000 ni oching
```

## Modullar

- **Modul 3 (41–60):** Asoslar, kontent va mijoz bilan ishlash.
- **Modul 4 (61–80):** Reklama, ma'lumot va ilg'or yo'nalishlar (programmatic, GEO/AEO, agentik AI...).

> Qoida: har bir testda 85 balldan kam olsangiz, qadamni qayta ko'rib chiqing.
