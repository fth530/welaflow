# VelaFlow — Swift/SwiftUI

Pomodoro timer uygulaması. React/Vite projesinin native iOS versiyonu.

## Xcode'a Aktarım

1. Xcode'u aç → **File → New → Project**
2. **iOS → App** seç
3. Product Name: `VelaFlow`, Interface: `SwiftUI`, Language: `Swift`
4. Projeyi kaydet
5. Xcode'da otomatik oluşan `ContentView.swift` ve `[AppName]App.swift` dosyalarını sil
6. Bu klasördeki tüm `.swift` dosyalarını Xcode projesine sürükle:
   - `VelaFlowApp.swift`, `ContentView.swift`, `Models.swift`, `Extensions.swift`, `TimerViewModel.swift`
   - `Views/` klasörü içindekilerin tamamı
   - `Themes/` klasörü içindekilerin tamamı
7. **Signing & Capabilities** → Team seç (Apple Developer hesabı gerekli)

## Gerekli Yetenekler (Info.plist)

Bildirimler için `Info.plist`'e ekle:
```xml
<key>NSUserNotificationUsageDescription</key>
<string>Timer bittiğinde bildirim göndermek için izin gerekli.</string>
```

Arka plan timer için **Signing & Capabilities → + Capability → Background Modes → Background fetch** işaretle.

## Minimum Gereksinim

- iOS 16.0+
- Xcode 15+
- Apple Developer Account (test ve App Store için)

## Dosya Yapısı

```
VelaFlow/
├── VelaFlowApp.swift       — App giriş noktası
├── ContentView.swift       — Ana layout
├── Models.swift            — TimerMode, AppTheme enum'ları
├── Extensions.swift        — Color(hex:) ve yardımcılar
├── TimerViewModel.swift    — Timer logic + bildirimler
├── Views/
│   ├── TopBarView.swift
│   ├── ModeSelectorView.swift
│   ├── TimerDisplayView.swift
│   ├── ControlButtonsView.swift
│   ├── ThemeDockView.swift
│   ├── SettingsView.swift
│   ├── AmbientGlowView.swift
│   └── ParticleView.swift
└── Themes/
    ├── ThemeRouter.swift   — 22 temayı yönlendirir
    ├── CandleView.swift    — Eriyen Mum
    ├── HourglassView.swift — Kum Saati
    ├── OrigamiView.swift   — Origami
    ├── TreeView.swift      — Büyüyen Ağaç
    ├── LavaView.swift      — Lav Lambası
    ├── VinylView.swift     — Dönen Plak
    ├── BombView.swift      — Saatli Bomba
    ├── BlackHoleView.swift — Kara Delik
    ├── GearsView.swift     — Mekanik Çarklar
    ├── SpaceView.swift     — Uzay Görevi
    ├── BatteryView.swift   — Zihinsel Şarj
    ├── BlocksView.swift    — Düşen Bloklar
    ├── ConstructionView.swift — İzometrik İnşaat
    ├── IceCubeView.swift   — Eriyen Buz
    ├── VolcanoView.swift   — Uyanan Volkan
    ├── JellyfishView.swift — Derin Deniz
    ├── PotionView.swift    — Büyülü İksir
    ├── CyberpunkView.swift — Neon Şehir
    ├── PrismView.swift     — Işık Yansıması
    ├── RubikView.swift     — Zeka Küpü
    ├── ZenView.swift       — Zen Bahçesi
    └── MazeView.swift      — Mini Labirent
```
