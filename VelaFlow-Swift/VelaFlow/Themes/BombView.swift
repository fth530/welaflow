import SwiftUI

struct BombView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var sparkPhase: Double = 0
    @State private var shake: CGFloat = 0

    private var fuseProgress: Double { vm.progress } // 1 = full fuse, 0 = gone

    var body: some View {
        ZStack {
            // Bomb body
            ZStack {
                // Main sphere
                Circle()
                    .fill(
                        RadialGradient(
                            colors: [Color(hex: "#3f3f46"), Color(hex: "#18181b")],
                            center: UnitPoint(x: 0.35, y: 0.35),
                            startRadius: 10, endRadius: 55
                        )
                    )
                    .frame(width: 110, height: 110)
                    .shadow(color: fuseProgress < 0.2 ? vm.mode.shadow : .black.opacity(0.5), radius: fuseProgress < 0.2 ? 30 : 15)
                    .overlay(
                        Circle().stroke(Color(hex: "#52525b").opacity(0.5), lineWidth: 1)
                    )

                // Highlight
                Ellipse()
                    .fill(.white.opacity(0.08))
                    .frame(width: 35, height: 22)
                    .offset(x: -18, y: -22)

                // Texture lines
                ForEach(0..<4) { i in
                    Ellipse()
                        .stroke(Color(hex: "#52525b").opacity(0.15), lineWidth: 0.5)
                        .frame(width: 90, height: 90 * 0.4)
                        .rotationEffect(.degrees(Double(i) * 40))
                }

                // Fuse connector
                RoundedRectangle(cornerRadius: 3)
                    .fill(Color(hex: "#78716c"))
                    .frame(width: 10, height: 18)
                    .offset(y: -60)
            }
            .offset(x: shake)

            // Fuse
            FuseView(progress: fuseProgress, color: vm.mode.ringColor)
                .frame(width: 60, height: 80)
                .offset(x: 8, y: -85)

            // Spark at tip
            if fuseProgress > 0.02 {
                SparkView()
                    .offset(x: 8 + CGFloat(sin(sparkPhase) * 3),
                            y: -85 - 80 * CGFloat(fuseProgress) + CGFloat(cos(sparkPhase) * 2))
                    .foregroundColor(vm.mode.flameCore)
            }

            // Warning glow when almost done
            if fuseProgress < 0.2 {
                Circle()
                    .fill(vm.mode.glow1)
                    .frame(width: 130, height: 130)
                    .blur(radius: 20)
                    .animation(.easeInOut(duration: 0.3).repeatForever(autoreverses: true), value: fuseProgress)
            }
        }
        .onAppear {
            withAnimation(.linear(duration: 0.05).repeatForever(autoreverses: false)) {
                sparkPhase = .pi * 2
            }
        }
        .onChange(of: vm.isActive) { _, active in
            if active && fuseProgress < 0.15 {
                withAnimation(.easeInOut(duration: 0.08).repeatCount(12, autoreverses: true)) {
                    shake = 4
                }
            }
        }
    }
}

private struct FuseView: View {
    let progress: Double
    let color: Color

    var body: some View {
        Canvas { ctx, size in
            let burnedY = size.height * (1 - CGFloat(progress))
            // Fuse remaining (top to burnPoint)
            let fusePath = Path { p in
                p.move(to: CGPoint(x: size.width * 0.5, y: 0))
                p.addCurve(
                    to: CGPoint(x: size.width * 0.5, y: burnedY),
                    control1: CGPoint(x: size.width * 0.8, y: size.height * 0.3),
                    control2: CGPoint(x: size.width * 0.2, y: size.height * 0.6)
                )
            }
            ctx.stroke(fusePath, with: .color(color.opacity(0.8)),
                       style: StrokeStyle(lineWidth: 3, lineCap: .round))

            // Burned part (gray)
            if progress < 0.98 {
                let burnedPath = Path { p in
                    p.move(to: CGPoint(x: size.width * 0.5, y: burnedY))
                    p.addCurve(
                        to: CGPoint(x: size.width * 0.5, y: size.height),
                        control1: CGPoint(x: size.width * 0.2, y: burnedY + 20),
                        control2: CGPoint(x: size.width * 0.8, y: size.height - 20)
                    )
                }
                ctx.stroke(burnedPath, with: .color(.gray.opacity(0.3)),
                           style: StrokeStyle(lineWidth: 2, lineCap: .round))
            }
        }
    }
}

private struct SparkView: View {
    @State private var angle: Double = 0
    var body: some View {
        ZStack {
            ForEach(0..<6) { i in
                Capsule()
                    .fill(Color.orange)
                    .frame(width: 2, height: 6)
                    .offset(y: -6)
                    .rotationEffect(.degrees(Double(i) * 60 + angle))
            }
            Circle()
                .fill(Color.white)
                .frame(width: 6, height: 6)
        }
        .onAppear {
            withAnimation(.linear(duration: 0.3).repeatForever(autoreverses: false)) {
                angle = 360
            }
        }
    }
}
