import SwiftUI

struct OrigamiView: View {
    @EnvironmentObject var vm: TimerViewModel

    private var foldT: Double { 1 - vm.progress }

    private func interp(_ p1: [CGPoint], _ p2: [CGPoint], t: Double) -> [CGPoint] {
        zip(p1, p2).map { a, b in
            CGPoint(x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t)
        }
    }

    private func poly(_ pts: [CGPoint]) -> Path {
        var p = Path()
        guard let first = pts.first else { return p }
        p.move(to: first)
        pts.dropFirst().forEach { p.addLine(to: $0) }
        p.closeSubpath()
        return p
    }

    var body: some View {
        GeometryReader { geo in
            let s: CGFloat = 160
            let ox = (geo.size.width - s) / 2
            let oy = (geo.size.height - s) / 2
            let cx = geo.size.width / 2
            let cy = geo.size.height / 2

            let scale = s / 100

            func pt(_ x: Double, _ y: Double) -> CGPoint {
                CGPoint(x: ox + CGFloat(x) * scale, y: oy + CGFloat(y) * scale)
            }

            let t = foldT

            // 4 triangular panels morphing
            let poly1 = interp(
                [pt(10,10), pt(50,50), pt(10,90)],
                [pt(50,20), pt(90,50), pt(50,60)], t: t
            )
            let poly2 = interp(
                [pt(10,10), pt(90,10), pt(50,50)],
                [pt(50,20), pt(50,60), pt(10,50)], t: t
            )
            let poly3 = interp(
                [pt(90,10), pt(90,90), pt(50,50)],
                [pt(50,60), pt(90,50), pt(50,80)], t: t
            )
            let poly4 = interp(
                [pt(90,90), pt(10,90), pt(50,50)],
                [pt(50,60), pt(10,50), pt(50,80)], t: t
            )

            let ring = vm.mode.ringColor
            let particle = vm.mode.particleColor
            let core = vm.mode.flameCore

            ZStack {
                // Shadow glow
                Canvas { ctx, _ in
                    ctx.opacity = 0.3
                    ctx.fill(poly(poly1), with: .color(ring))
                    ctx.fill(poly(poly2), with: .color(particle))
                    ctx.fill(poly(poly3), with: .color(core))
                    ctx.fill(poly(poly4), with: .color(ring))
                }
                .blur(radius: 12)

                Canvas { ctx, _ in
                    ctx.fill(poly(poly1), with: .color(ring.opacity(0.7)))
                    ctx.stroke(poly(poly1), with: .color(core.opacity(0.5)), lineWidth: 1)

                    ctx.fill(poly(poly2), with: .color(particle.opacity(0.7)))
                    ctx.stroke(poly(poly2), with: .color(core.opacity(0.5)), lineWidth: 1)

                    ctx.fill(poly(poly3), with: .color(ring.opacity(0.5)))
                    ctx.stroke(poly(poly3), with: .color(core.opacity(0.5)), lineWidth: 1)

                    ctx.fill(poly(poly4), with: .color(particle.opacity(0.5)))
                    ctx.stroke(poly(poly4), with: .color(core.opacity(0.5)), lineWidth: 1)
                }

                // Center dot
                Circle()
                    .fill(core)
                    .frame(width: 8, height: 8)
                    .shadow(color: ring, radius: 8)
                    .position(x: cx, y: cy)
            }
        }
    }
}
