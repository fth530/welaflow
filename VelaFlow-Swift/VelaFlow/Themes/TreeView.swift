import SwiftUI

private struct Branch { let start: Double; let end: Double; let width: CGFloat }
private struct Leaf { let x: CGFloat; let y: CGFloat; let startPct: Double; let endPct: Double; let scale: CGFloat }

struct TreeView: View {
    @EnvironmentObject var vm: TimerViewModel

    private let branches: [Branch] = [
        Branch(start: 0,  end: 40, width: 12),
        Branch(start: 15, end: 45, width: 8),
        Branch(start: 20, end: 50, width: 8),
        Branch(start: 35, end: 60, width: 6),
        Branch(start: 40, end: 65, width: 6),
    ]

    private let leaves: [Leaf] = [
        Leaf(x: 50,  y: 140, startPct: 30, endPct: 45, scale: 0.8),
        Leaf(x: 30,  y: 125, startPct: 35, endPct: 50, scale: 1.0),
        Leaf(x: 45,  y: 110, startPct: 40, endPct: 55, scale: 1.1),
        Leaf(x: 145, y: 120, startPct: 35, endPct: 50, scale: 0.8),
        Leaf(x: 165, y: 105, startPct: 40, endPct: 55, scale: 1.0),
        Leaf(x: 155, y: 90,  startPct: 45, endPct: 60, scale: 1.1),
        Leaf(x: 75,  y: 70,  startPct: 50, endPct: 65, scale: 0.8),
        Leaf(x: 50,  y: 55,  startPct: 55, endPct: 70, scale: 1.0),
        Leaf(x: 65,  y: 40,  startPct: 60, endPct: 75, scale: 1.1),
        Leaf(x: 125, y: 50,  startPct: 55, endPct: 70, scale: 0.8),
        Leaf(x: 145, y: 35,  startPct: 60, endPct: 75, scale: 1.0),
        Leaf(x: 135, y: 20,  startPct: 65, endPct: 80, scale: 1.1),
        Leaf(x: 100, y: 80,  startPct: 65, endPct: 85, scale: 1.2),
        Leaf(x: 80,  y: 65,  startPct: 70, endPct: 90, scale: 1.1),
        Leaf(x: 120, y: 65,  startPct: 70, endPct: 90, scale: 1.1),
        Leaf(x: 90,  y: 50,  startPct: 75, endPct: 95, scale: 1.3),
        Leaf(x: 110, y: 50,  startPct: 75, endPct: 95, scale: 1.3),
        Leaf(x: 100, y: 30,  startPct: 80, endPct: 100,scale: 1.6),
    ]

    private var growth: Double { (1 - vm.progress) * 100 }

    private func branchTrim(b: Branch) -> Double {
        if growth <= b.start { return 1 }
        if growth >= b.end   { return 0 }
        return 1 - (growth - b.start) / (b.end - b.start)
    }

    private func leafScale(l: Leaf) -> CGFloat {
        if growth <= l.startPct { return 0 }
        if growth >= l.endPct   { return l.scale }
        let t = (growth - l.startPct) / (l.endPct - l.startPct)
        let ease = t * (2 - t)
        return CGFloat(ease) * l.scale
    }

    // Branch paths (SVG d approximated as cubic bezier from/to points)
    private let branchPaths: [CGPoint] = [
        CGPoint(x: 100, y: 280), CGPoint(x: 100, y: 70),   // trunk
        CGPoint(x: 100, y: 180), CGPoint(x: 40,  y: 120),  // branch1
        CGPoint(x: 100, y: 160), CGPoint(x: 160, y: 100),  // branch2
        CGPoint(x: 100, y: 110), CGPoint(x: 60,  y: 50),   // branch3
        CGPoint(x: 100, y: 90),  CGPoint(x: 140, y: 30),   // branch4
    ]

    var body: some View {
        GeometryReader { geo in
            let scale: CGFloat = min(geo.size.width, geo.size.height) / 300
            let ox = geo.size.width / 2 - 100 * scale
            let oy = geo.size.height - 20

            ZStack {
                Canvas { ctx, _ in
                    let ring = vm.mode.ringColor
                    let particle = vm.mode.particleColor

                    // Branches
                    let bData: [(CGPoint, CGPoint, CGFloat, Double)] = [
                        (CGPoint(x: 100, y: 280), CGPoint(x: 100, y: 70),   12, branchTrim(b: branches[0])),
                        (CGPoint(x: 100, y: 180), CGPoint(x: 40,  y: 120),  8,  branchTrim(b: branches[1])),
                        (CGPoint(x: 100, y: 160), CGPoint(x: 160, y: 100),  8,  branchTrim(b: branches[2])),
                        (CGPoint(x: 100, y: 110), CGPoint(x: 60,  y: 50),   6,  branchTrim(b: branches[3])),
                        (CGPoint(x: 100, y: 90),  CGPoint(x: 140, y: 30),   6,  branchTrim(b: branches[4])),
                    ]

                    for (from, to, w, trim) in bData {
                        let drawTo = CGPoint(
                            x: from.x + (to.x - from.x) * (1 - trim),
                            y: from.y + (to.y - from.y) * (1 - trim)
                        )
                        let fromS = CGPoint(x: ox + from.x * scale, y: oy - from.y * scale / 3)
                        let toS   = CGPoint(x: ox + drawTo.x * scale, y: oy - drawTo.y * scale / 3)

                        let path = Path { p in
                            p.move(to: fromS)
                            p.addLine(to: toS)
                        }
                        ctx.stroke(path, with: .color(ring.opacity(0.7)), style: StrokeStyle(lineWidth: w * scale, lineCap: .round))
                    }

                    // Leaves
                    for leaf in leaves {
                        let s = leafScale(l: leaf)
                        if s > 0.05 {
                            let lx = ox + leaf.x * scale
                            let ly = oy - leaf.y * scale / 3
                            let r = 7 * s * scale
                            let rect = CGRect(x: lx - r, y: ly - r, width: r*2, height: r*2)
                            ctx.fill(Path(ellipseIn: rect), with: .color(particle.opacity(0.85)))
                        }
                    }
                }

                // Glow
                Canvas { ctx, _ in
                    ctx.opacity = 0.3
                    for leaf in leaves {
                        let s = leafScale(l: leaf)
                        if s > 0.05 {
                            let lx = ox + leaf.x * scale
                            let ly = geo.size.height - 20 - leaf.y * scale / 3
                            let r = 12 * s * scale
                            ctx.fill(Path(ellipseIn: CGRect(x: lx-r, y: ly-r, width: r*2, height: r*2)),
                                     with: .color(vm.mode.ringColor))
                        }
                    }
                }
                .blur(radius: 8)
                .allowsHitTesting(false)
            }
        }
    }
}
