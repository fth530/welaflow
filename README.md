# VelaFlow

> Odaklanmanı yakıt alan zamanlayıcı · *A focus timer that fuels your flow*

---

## Türkçe

VelaFlow, Pomodoro tekniğine dayalı minimal bir odak zamanlayıcısıdır. 22 benzersiz animasyonlu tema ile her seans görsel bir deneyime dönüşür.

### Özellikler

- **4 Mod** — Odak (25 dk), Kısa Mola, Uzun Mola ve özelleştirilebilir süre
- **22 Animasyonlu Tema** — Eriyen mum'dan kara deliğe, lav lambasından zen bahçesine kadar
- **Özelleştirilebilir Süreler** — Her mod için 1–120 dakika arası ayar
- **iOS Bildirimi** — Seans bittiğinde bildirim gelir, ekran kapalıyken de çalışır
- **Sıfır dikkat dağıtıcı** — Minimalist arayüz, karanlık tema

### Temalar

| | |
|---|---|
| 🕯 Eriyen Mum | ⏳ Kum Saati |
| 🦢 Origami | 🌳 Büyüyen Ağaç |
| 🔮 Lav Lambası | 🎵 Dönen Plak |
| 💣 Saatli Bomba | 🌀 Kara Delik |
| ⚙️ Mekanik Çarklar | 🚀 Uzay Görevi |
| 🔋 Zihinsel Şarj | 🧱 Düşen Bloklar |
| 🏙 İzometrik İnşaat | 🧊 Eriyen Buz |
| 🌋 Uyanan Volkan | 🪼 Derin Deniz |
| ⚗️ Büyülü İksir | 🌆 Neon Şehir |
| 💎 Işık Yansıması | 🧩 Zeka Küpü |
| 🪨 Zen Bahçesi | 🗺 Mini Labirent |

### Web Versiyonu — Kurulum

```bash
cd velaflow
npm install
npm run dev
```

### iOS Versiyonu (Swift/SwiftUI)

`VelaFlow-Swift/` klasöründe tam Xcode projesi hazır. Detaylar için `VelaFlow-Swift/README.md` dosyasına bakın.

---

## English

VelaFlow is a minimal focus timer based on the Pomodoro technique. With 22 uniquely animated themes, every session becomes a visual experience.

### Features

- **4 Modes** — Focus (25 min), Short Break, Long Break, and custom duration
- **22 Animated Themes** — From a melting candle to a black hole, lava lamp to zen garden
- **Customizable Durations** — 1–120 minutes per mode
- **iOS Notifications** — Get notified when the session ends, even with the screen off
- **Zero distraction** — Minimalist interface, dark theme

### Web Version — Setup

```bash
cd velaflow
npm install
npm run dev
```

Built with **React 19 + TypeScript + Vite + Tailwind CSS 4**

### iOS Version (Swift/SwiftUI)

A full native SwiftUI rewrite lives in `VelaFlow-Swift/`. See `VelaFlow-Swift/README.md` for Xcode setup instructions.

Built with **SwiftUI + Canvas + TimelineView** — iOS 16+, no third-party dependencies.

---

## Stack

| | Web | iOS |
|---|---|---|
| UI | React 19 + Tailwind CSS 4 | SwiftUI |
| Animations | CSS keyframes + SVG + rAF | Canvas + withAnimation + TimelineView |
| Language | TypeScript | Swift |
| Build | Vite 8 | Xcode |

---

<p align="center">Made with focus · Odakla yapıldı</p>
