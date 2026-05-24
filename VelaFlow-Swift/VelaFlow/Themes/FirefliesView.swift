import SwiftUI

struct FirefliesView: View {
    @EnvironmentObject var vm: TimerViewModel

    private let positions: [(Double, Double)] = [
        (0.15, 0.70), (0.35, 0.40), (0.60, 0.75), (0.80, 0.45), (0.25, 0.25),
        (0.50, 0.85), (0.72, 0.20), (0.10, 0.55), (0.88, 0.65), (0.40, 0.15),
        (0.65, 0.55), (0.20, 0.85), (0.50, 0.30), (0.82, 0.32), (0.30, 0.65)
    ]

    private var activeCount: Int {
        max(3, Int(vm.progress * Double(positions.count)))
    }

    var body: some View {
        GeometryReader { geo in
            ZStack {
                // Ground silhouette
                Path { p in
                    p.move(to: CGPoint(x: 0, y: geo.size.height * 0.88))
                    p.addCurve(
                        to: CGPoint(x: geo.size.width, y: geo.size.height * 0.82),
                        control1: CGPoint(x: geo.size.width * 0.33, y: geo.size.height * 0.84),
                        control2: CGPoint(x: geo.size.width * 0.66, y: geo.size.height * 0.87)
                    )
                    p.addLine(to: CGPoint(x: geo.size.width, y: geo.size.height))
                    p.addLine(to: CGPoint(x: 0, y: geo.size.height))
                }
                .fill(vm.mode.ringColor.opacity(0.1))

                // Tree silhouettes
                let trees: [(Double, Double)] = [(0.14, 0.55), (0.38, 0.45), (0.74, 0.60), (0.90, 0.42)]
                ForEach(0..<trees.count, id: \.self) { i in
                    let tx = trees[i].0 * geo.size.width
                    let ty = trees[i].1 * geo.size.height
                    Group {
                        Path { p in
                            p.move(to: CGPoint(x: tx, y: geo.size.height * 0.88))
                            p.addLine(to: CGPoint(x: tx, y: ty + 16))
                        }
                        .stroke(vm.mode.ringColor.opacity(0.15), lineWidth: 2)
                        Ellipse()
                            .fill(vm.mode.ringColor.opacity(0.07))
                            .frame(width: 26, height: 34)
                            .position(x: tx, y: ty)
                    }
                }

                // Fireflies
                ForEach(0..<activeCount, id: \.self) { i in
                    FireflyDot(
                        x: positions[i].0 * geo.size.width,
                        y: positions[i].1 * geo.size.height,
                        color: vm.mode.flameCore,
                        delay: Double(i) * 0.35
                    )
                }
            }
        }
    }
}

private struct FireflyDot: View {
    let x: Double
    let y: Double
    let color: Color
    let delay: Double
    @State private var glow = false
    @State private var drift = CGSize.zero

    var body: some View {
        ZStack {
            Circle()
                .fill(color.opacity(0.35))
                .frame(width: 18, height: 18)
                .blur(radius: 5)
            Circle()
                .fill(color)
                .frame(width: 3.5, height: 3.5)
        }
        .position(x: x + drift.width, y: y + drift.height)
        .opacity(glow ? 1.0 : 0.12)
        .onAppear {
            let dx = Double.random(in: -10...10)
            let dy = Double.random(in: -14...0)
            withAnimation(
                .easeInOut(duration: 1.9)
                .repeatForever(autoreverses: true)
                .delay(delay)
            ) {
                glow = true
                drift = CGSize(width: dx, height: dy)
            }
        }
    }
}
