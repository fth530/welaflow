import SwiftUI

struct JellyfishView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var swimOffset: CGFloat = 0
    @State private var scaleX: CGFloat = 1.0
    @State private var scaleY: CGFloat = 1.0

    private let tentacles = 7

    var body: some View {
        ZStack {
            // Deep sea background glow
            Ellipse()
                .fill(vm.mode.glow1)
                .frame(width: 200, height: 100)
                .blur(radius: 40)
                .offset(y: 20)

            // Body + tentacles
            ZStack(alignment: .top) {
                // Tentacles
                HStack(spacing: 0) {
                    ForEach(0..<tentacles, id: \.self) { i in
                        TentacleView(
                            color: vm.mode.ringColor.opacity(0.6 + Double(i % 3) * 0.1),
                            phase: Double(i) * 0.4,
                            isActive: vm.isActive
                        )
                        .frame(width: 8, height: 70)
                        .offset(y: 48)
                    }
                }

                // Bell (body)
                ZStack {
                    // Outer bell
                    Ellipse()
                        .fill(
                            RadialGradient(
                                colors: [
                                    vm.mode.ringColor.opacity(0.5),
                                    vm.mode.flameCore.opacity(0.1),
                                    vm.mode.ringColor.opacity(0.3)
                                ],
                                center: .center, startRadius: 10, endRadius: 45
                            )
                        )
                        .overlay(
                            Ellipse().stroke(vm.mode.ringColor.opacity(0.6), lineWidth: 1.5)
                        )
                        .frame(width: 90, height: 60)

                    // Inner radial lines
                    ForEach(0..<8) { i in
                        Rectangle()
                            .fill(vm.mode.particleColor.opacity(0.15))
                            .frame(width: 1, height: 25)
                            .offset(y: 12)
                            .rotationEffect(.degrees(Double(i) * 45))
                    }

                    // Bioluminescent glow
                    Ellipse()
                        .fill(vm.mode.flameCore.opacity(0.4))
                        .frame(width: 40, height: 25)
                        .blur(radius: 8)
                        .offset(y: 5)
                }
                .scaleEffect(x: scaleX, y: scaleY)
            }
            .offset(y: swimOffset)
        }
        .onAppear {
            withAnimation(.easeInOut(duration: 5).repeatForever(autoreverses: true)) {
                swimOffset = 15; scaleY = 0.95; scaleX = 1.05
            }
        }
    }
}

private struct TentacleView: View {
    let color: Color
    let phase: Double
    let isActive: Bool
    @State private var sway: CGFloat = 0

    var body: some View {
        Canvas { ctx, size in
            let w = size.width
            let h = size.height
            let midX = w / 2
            let swayOffset = sway

            var path = Path()
            path.move(to: CGPoint(x: midX, y: 0))

            for y in stride(from: 0.0, through: Double(h), by: 2.0) {
                let t = y / Double(h)
                let wave = sin(t * .pi * 3 + phase) * 4 * t
                path.addLine(to: CGPoint(x: midX + CGFloat(wave) + swayOffset * CGFloat(t), y: CGFloat(y)))
            }

            ctx.stroke(path, with: .color(color),
                       style: StrokeStyle(lineWidth: 1.5, lineCap: .round))
        }
        .onAppear {
            withAnimation(.easeInOut(duration: 2 + phase * 0.5).repeatForever(autoreverses: true)) {
                sway = isActive ? 6 : 2
            }
        }
    }
}
