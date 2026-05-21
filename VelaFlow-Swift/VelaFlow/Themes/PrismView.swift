import SwiftUI

struct PrismView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var lightProgress: Double = 0
    @State private var sparkPulse: Bool = false

    private var bounces: [(from: CGPoint, to: CGPoint)] {
        let sz: CGFloat = 180
        let h = sz / 2
        // Light ray bouncing off prism edges based on progress
        let t = CGFloat(lightProgress)
        let p0 = CGPoint(x: 0, y: -h + 20)
        let p1 = CGPoint(x: -60 + t * 120, y: 0)
        let p2 = CGPoint(x: 60 - t * 80, y: -h + 40 + t * 80)
        let p3 = CGPoint(x: -20 + t * 60, y: h - 20)
        let p4 = CGPoint(x: sz / 2, y: h / 2)
        return [(p0, p1), (p1, p2), (p2, p3), (p3, p4)]
    }

    var body: some View {
        ZStack {
            // Prism
            PrismShape()
                .fill(
                    LinearGradient(
                        colors: [.white.opacity(0.08), .white.opacity(0.03), vm.mode.ringColor.opacity(0.1)],
                        startPoint: .topLeading, endPoint: .bottomTrailing
                    )
                )
                .overlay(PrismShape().stroke(vm.mode.ringColor.opacity(0.5), lineWidth: 1.5))
                .frame(width: 140, height: 120)

            // Light ray segments
            Canvas { ctx, size in
                let cx = size.width / 2
                let cy = size.height / 2

                let colors: [Color] = [
                    vm.mode.ringColor,
                    vm.mode.particleColor,
                    vm.mode.flameCore,
                    vm.mode.ringColor.opacity(0.6)
                ]

                for (i, seg) in bounces.enumerated() {
                    let visThreshold = Double(i) / Double(bounces.count)
                    guard lightProgress >= visThreshold else { continue }
                    let segProg = min(1, (lightProgress - visThreshold) * Double(bounces.count))

                    let from = CGPoint(x: cx + seg.from.x, y: cy + seg.from.y)
                    let rawTo = CGPoint(x: cx + seg.to.x, y: cy + seg.to.y)
                    let to = CGPoint(
                        x: from.x + (rawTo.x - from.x) * CGFloat(segProg),
                        y: from.y + (rawTo.y - from.y) * CGFloat(segProg)
                    )

                    let path = Path { p in p.move(to: from); p.addLine(to: to) }
                    ctx.stroke(path, with: .color(colors[i % colors.count].opacity(0.8)),
                               style: StrokeStyle(lineWidth: 2, lineCap: .round))

                    // Glow
                    ctx.stroke(path, with: .color(colors[i % colors.count].opacity(0.2)),
                               style: StrokeStyle(lineWidth: 8, lineCap: .round))
                }

                // Spark at current endpoint
                if lightProgress > 0.05 {
                    let lastSeg = bounces[min(Int(lightProgress * Double(bounces.count)), bounces.count - 1)]
                    let sparkPos = CGPoint(x: cx + lastSeg.to.x, y: cy + lastSeg.to.y)
                    let r: CGFloat = sparkPulse ? 8 : 5
                    ctx.fill(Path(ellipseIn: CGRect(x: sparkPos.x - r, y: sparkPos.y - r, width: r*2, height: r*2)),
                             with: .color(vm.mode.flameCore))
                }
            }
            .frame(width: 200, height: 200)
        }
        .onAppear {
            withAnimation(.easeInOut(duration: 3).delay(0.5)) {
                lightProgress = 1.0
            }
            withAnimation(.easeInOut(duration: 0.5).repeatForever(autoreverses: true)) {
                sparkPulse = true
            }
        }
        .onChange(of: vm.currentTheme) { _, _ in
            lightProgress = 0
            withAnimation(.easeInOut(duration: 3).delay(0.3)) {
                lightProgress = 1.0
            }
        }
    }
}

private struct PrismShape: Shape {
    func path(in rect: CGRect) -> Path {
        var p = Path()
        p.move(to: CGPoint(x: rect.midX, y: rect.minY))
        p.addLine(to: CGPoint(x: rect.maxX, y: rect.maxY))
        p.addLine(to: CGPoint(x: rect.minX, y: rect.maxY))
        p.closeSubpath()
        return p
    }
}
