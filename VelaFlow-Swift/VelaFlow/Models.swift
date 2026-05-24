import SwiftUI

struct ModeConfig {
    let id: String
    let label: String
    let sfSymbol: String
    let ringColor: Color
    let particleColor: Color
    let flameCore: Color
    let shadow: Color
    let glow1: Color
    let glow2: Color
    let baseBg: Color
    let gradientTop: Color
    let gradientMid: Color
}

enum TimerMode: String, CaseIterable, Identifiable {
    case focus, shortBreak, longBreak, custom
    var id: String { rawValue }

    var config: ModeConfig {
        switch self {
        case .focus:
            return ModeConfig(
                id: "focus", label: "Odak", sfSymbol: "brain",
                ringColor:     Color(hex: "#f59e0b"),
                particleColor: Color(hex: "#fbbf24"),
                flameCore:     Color(hex: "#fef3c7"),
                shadow:        Color(hex: "#f59e0b").opacity(0.7),
                glow1:         Color(hex: "#f59e0b").opacity(0.3),
                glow2:         Color(hex: "#dc2626").opacity(0.25),
                baseBg:        Color(hex: "#030201"),
                gradientTop:   Color(hex: "#fbbf24"),
                gradientMid:   Color(hex: "#ea580c")
            )
        case .shortBreak:
            return ModeConfig(
                id: "shortBreak", label: "Kısa Mola", sfSymbol: "cup.and.saucer.fill",
                ringColor:     Color(hex: "#06b6d4"),
                particleColor: Color(hex: "#67e8f9"),
                flameCore:     Color(hex: "#ecfeff"),
                shadow:        Color(hex: "#06b6d4").opacity(0.7),
                glow1:         Color(hex: "#06b6d4").opacity(0.3),
                glow2:         Color(hex: "#3b82f6").opacity(0.25),
                baseBg:        Color(hex: "#010308"),
                gradientTop:   Color(hex: "#67e8f9"),
                gradientMid:   Color(hex: "#0284c7")
            )
        case .longBreak:
            return ModeConfig(
                id: "longBreak", label: "Uzun Mola", sfSymbol: "moon.fill",
                ringColor:     Color(hex: "#a855f7"),
                particleColor: Color(hex: "#d8b4fe"),
                flameCore:     Color(hex: "#faf5ff"),
                shadow:        Color(hex: "#a855f7").opacity(0.7),
                glow1:         Color(hex: "#a855f7").opacity(0.3),
                glow2:         Color(hex: "#4f46e5").opacity(0.25),
                baseBg:        Color(hex: "#030108"),
                gradientTop:   Color(hex: "#d8b4fe"),
                gradientMid:   Color(hex: "#6d28d9")
            )
        case .custom:
            return ModeConfig(
                id: "custom", label: "Özel", sfSymbol: "slider.horizontal.3",
                ringColor:     Color(hex: "#10b981"),
                particleColor: Color(hex: "#34d399"),
                flameCore:     Color(hex: "#ecfdf5"),
                shadow:        Color(hex: "#10b981").opacity(0.7),
                glow1:         Color(hex: "#10b981").opacity(0.3),
                glow2:         Color(hex: "#14b8a6").opacity(0.25),
                baseBg:        Color(hex: "#010503"),
                gradientTop:   Color(hex: "#34d399"),
                gradientMid:   Color(hex: "#0d9488")
            )
        }
    }

    var defaultMinutes: Int {
        switch self { case .focus: return 25; case .shortBreak: return 5; case .longBreak: return 15; case .custom: return 45 }
    }
}

enum AppTheme: String, CaseIterable, Identifiable {
    case candle, hourglass, origami, tree, lava, vinyl, bomb, blackhole
    case gears, space, battery, blocks, construction, icecube, volcano
    case jellyfish, potion, cyberpunk, prism, rubik, zen, maze
    case aurora, fireflies, dna
    var id: String { rawValue }

    var label: String {
        switch self {
        case .candle:       return "Eriyen Mum"
        case .hourglass:    return "Kum Saati"
        case .origami:      return "Origami"
        case .tree:         return "Büyüyen Ağaç"
        case .lava:         return "Lav Lambası"
        case .vinyl:        return "Dönen Plak"
        case .bomb:         return "Saatli Bomba"
        case .blackhole:    return "Kara Delik"
        case .gears:        return "Mekanik Çarklar"
        case .space:        return "Uzay Görevi"
        case .battery:      return "Zihinsel Şarj"
        case .blocks:       return "Düşen Bloklar"
        case .construction: return "İzometrik İnşaat"
        case .icecube:      return "Eriyen Buz"
        case .volcano:      return "Uyanan Volkan"
        case .jellyfish:    return "Derin Deniz"
        case .potion:       return "Büyülü İksir"
        case .cyberpunk:    return "Neon Şehir"
        case .prism:        return "Işık Yansıması"
        case .rubik:        return "Zeka Küpü"
        case .zen:          return "Zen Bahçesi"
        case .maze:         return "Mini Labirent"
        case .aurora:       return "Kutup Işığı"
        case .fireflies:    return "Ateş Böcekleri"
        case .dna:          return "DNA Sarmalı"
        }
    }

    var sfSymbol: String {
        switch self {
        case .candle:       return "flame.fill"
        case .hourglass:    return "hourglass"
        case .origami:      return "paperplane.fill"
        case .tree:         return "leaf.fill"
        case .lava:         return "drop.fill"
        case .vinyl:        return "opticaldisc.fill"
        case .bomb:         return "exclamationmark.triangle.fill"
        case .blackhole:    return "aqi.medium"
        case .gears:        return "gearshape.2.fill"
        case .space:        return "rocket.fill"
        case .battery:      return "battery.100"
        case .blocks:       return "square.3.layers.3d.down.right.fill"
        case .construction: return "building.2.fill"
        case .icecube:      return "snowflake"
        case .volcano:      return "mountain.2.fill"
        case .jellyfish:    return "wind"
        case .potion:       return "flask.fill"
        case .cyberpunk:    return "antenna.radiowaves.left.and.right"
        case .prism:        return "bolt.fill"
        case .rubik:        return "cube.fill"
        case .zen:          return "water.waves"
        case .maze:         return "arrow.triangle.branch"
        case .aurora:       return "sparkles"
        case .fireflies:    return "light.beacon.min.fill"
        case .dna:          return "staroflife.fill"
        }
    }
}
