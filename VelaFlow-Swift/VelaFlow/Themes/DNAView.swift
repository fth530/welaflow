import SwiftUI

struct DNAView: View {
    @EnvironmentObject var vm: TimerViewModel

    var body: some View {
        TimelineView(.animation) { context in
            Canvas { ctx, size in
                let t = context.date.timeIntervalSinceReferenceDate * 0.75
                let cx      = size.width / 2
                let topY    = size.height * 0.05
                let botY    = size.height * 0.95
                let totalH  = botY - topY
                let segments = 26
                let amplitude: Double = min(size.width * 0.27, 58)

                var pts: [(x1: Double, x2: Double, y: Double, depth: Double)] = []
                for i in 0...segments {
                    let frac   = Double(i) / Double(segments)
                    let angle  = frac * .pi * 4 + t
                    let y      = topY + frac * totalH
                    pts.append((
                        x1: cx + cos(angle) * amplitude,
                        x2: cx + cos(angle + .pi) * amplitude,
                        y: y,
                        depth: cos(angle)
                    ))
                }

                // Rungs (draw before strands so strands are on top)
                for i in stride(from: 2, to: segments, by: 3) {
                    let p = pts[i]
                    var rung = Path()
                    rung.move(to: CGPoint(x: p.x1, y: p.y))
                    rung.addLine(to: CGPoint(x: p.x2, y: p.y))
                    let rungColor = p.depth > 0 ? vm.mode.flameCore : vm.mode.particleColor
                    ctx.stroke(
                        rung,
                        with: .color(rungColor.opacity(0.28 + abs(p.depth) * 0.62)),
                        style: StrokeStyle(lineWidth: 1.2 + abs(p.depth) * 0.9, lineCap: .round)
                    )
                }

                // Strand 1
                var s1 = Path()
                for (i, p) in pts.enumerated() {
                    let pt = CGPoint(x: p.x1, y: p.y)
                    i == 0 ? s1.move(to: pt) : s1.addLine(to: pt)
                }
                ctx.stroke(
                    s1,
                    with: .color(vm.mode.ringColor),
                    style: StrokeStyle(lineWidth: 2.5, lineCap: .round, lineJoin: .round)
                )

                // Strand 2
                var s2 = Path()
                for (i, p) in pts.enumerated() {
                    let pt = CGPoint(x: p.x2, y: p.y)
                    i == 0 ? s2.move(to: pt) : s2.addLine(to: pt)
                }
                ctx.stroke(
                    s2,
                    with: .color(vm.mode.particleColor),
                    style: StrokeStyle(lineWidth: 2.5, lineCap: .round, lineJoin: .round)
                )

                // Nodes at rung endpoints
                for i in stride(from: 2, to: segments, by: 3) {
                    let p = pts[i]
                    let r: Double = 2.8 + abs(p.depth) * 0.6
                    ctx.fill(
                        Path(ellipseIn: CGRect(x: p.x1 - r, y: p.y - r, width: r*2, height: r*2)),
                        with: .color(vm.mode.ringColor.opacity(0.95))
                    )
                    ctx.fill(
                        Path(ellipseIn: CGRect(x: p.x2 - r, y: p.y - r, width: r*2, height: r*2)),
                        with: .color(vm.mode.particleColor.opacity(0.95))
                    )
                }
            }
        }
    }
}
