import SwiftUI

struct ConstructionView: View {
    @EnvironmentObject var vm: TimerViewModel

    private var growth: Double { 1 - vm.progress }

    // Isometric projection helper
    private func iso(_ x: Double, _ y: Double, _ z: Double) -> CGPoint {
        let angle = Double.pi / 6
        return CGPoint(
            x: (x - y) * cos(angle),
            y: (x + y) * sin(angle) - z
        )
    }

    private func getH(_ start: Double, _ end: Double) -> Double {
        if growth <= start { return 0 }
        if growth >= end   { return 1 }
        let t = (growth - start) / (end - start)
        return t * (2 - t) // ease out
    }

    // Buildings: (x, y, w, d, maxH, start, end)
    private let buildings: [(Double, Double, Double, Double, Double, Double, Double)] = [
        (-70, -70, 35, 35, 45, 0.05, 0.45),
        (-70, -20, 35, 40, 65, 0.20, 0.65),
        ( 10, -70, 55, 35, 35, 0.10, 0.55),
        (-20, -20, 50, 50,100, 0.00, 1.00),
        (-70,  35, 40, 35, 30, 0.40, 0.80),
        ( 35,  35, 35, 35, 55, 0.50, 0.95),
    ]

    var body: some View {
        GeometryReader { geo in
            let cx = geo.size.width / 2
            let cy = geo.size.height / 2 + 20
            let scale: CGFloat = 1.1

            Canvas { ctx, _ in
                let top   = Color(hex: "#2c2c35")
                let left  = Color(hex: "#1e1e24")
                let right = Color(hex: "#0f0f13")
                let ring  = vm.mode.ringColor
                let accent = vm.mode.particleColor

                for b in buildings {
                    let h = b.4 * getH(b.5, b.6)
                    if h < 0.5 { continue }

                    func p(_ x: Double, _ y: Double, _ z: Double) -> CGPoint {
                        let i = iso(x, y, z)
                        return CGPoint(x: cx + CGFloat(i.x) * scale, y: cy + CGFloat(i.y) * scale)
                    }

                    // Left face
                    let ll = Path { path in
                        path.move(to: p(b.0, b.1+b.3, 0))
                        path.addLine(to: p(b.0, b.1+b.3, h))
                        path.addLine(to: p(b.0+b.2, b.1+b.3, h))
                        path.addLine(to: p(b.0+b.2, b.1+b.3, 0))
                        path.closeSubpath()
                    }
                    ctx.fill(ll, with: .color(left))

                    // Right face
                    let rr = Path { path in
                        path.move(to: p(b.0+b.2, b.1+b.3, 0))
                        path.addLine(to: p(b.0+b.2, b.1+b.3, h))
                        path.addLine(to: p(b.0+b.2, b.1, h))
                        path.addLine(to: p(b.0+b.2, b.1, 0))
                        path.closeSubpath()
                    }
                    ctx.fill(rr, with: .color(right))

                    // Top face
                    let tp = Path { path in
                        path.move(to: p(b.0, b.1, h))
                        path.addLine(to: p(b.0+b.2, b.1, h))
                        path.addLine(to: p(b.0+b.2, b.1+b.3, h))
                        path.addLine(to: p(b.0, b.1+b.3, h))
                        path.closeSubpath()
                    }
                    let isMain = b.4 == 100
                    ctx.fill(tp, with: .color(isMain ? ring.opacity(0.3) : top))

                    // Windows on main building
                    if isMain && h > 20 {
                        let rows = Int(h / 12)
                        for row in 0..<rows {
                            for col in 0..<2 {
                                let wx = b.0 + 8 + Double(col) * 18
                                let wz = 6 + Double(row) * 12
                                if wz < h - 6 {
                                    let wPath = Path { path in
                                        path.move(to: p(wx, b.1+b.3, wz))
                                        path.addLine(to: p(wx+10, b.1+b.3, wz))
                                        path.addLine(to: p(wx+10, b.1+b.3, wz+6))
                                        path.addLine(to: p(wx, b.1+b.3, wz+6))
                                        path.closeSubpath()
                                    }
                                    ctx.fill(wPath, with: .color(accent.opacity(0.6)))
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
