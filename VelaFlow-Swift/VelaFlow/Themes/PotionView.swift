import SwiftUI

struct PotionView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var bubbles: [BubbleState] = (0..<8).map { i in
        BubbleState(id: i, x: CGFloat.random(in: -20...20), size: CGFloat.random(in: 4...10),
                    duration: Double.random(in: 1.5...3), delay: Double.random(in: 0...2))
    }
    @State private var liquidWave: Bool = false
    @State private var glowPulse: Bool = false

    private var fillLevel: Double { vm.progress }

    var body: some View {
        ZStack {
            // Ambient potion glow
            Circle()
                .fill(vm.mode.glow1)
                .frame(width: 160, height: 160)
                .blur(radius: 40)
                .scaleEffect(glowPulse ? 1.2 : 0.9)
                .opacity(0.6)

            // Flask
            ZStack(alignment: .bottom) {
                // Flask body (clip for liquid)
                FlaskShape()
                    .fill(Color.clear)
                    .overlay(
                        ZStack(alignment: .bottom) {
                            // Liquid fill
                            Rectangle()
                                .fill(
                                    LinearGradient(
                                        colors: [vm.mode.flameCore.opacity(0.9), vm.mode.ringColor.opacity(0.7)],
                                        startPoint: .top, endPoint: .bottom
                                    )
                                )
                                .frame(height: CGFloat(fillLevel) * 140 + (liquidWave ? 4 : -4))
                                .animation(.easeInOut(duration: 1).repeatForever(autoreverses: true), value: liquidWave)
                        }
                    )
                    .clipShape(FlaskShape())
                    .frame(width: 100, height: 160)

                // Flask outline + glass effect
                FlaskShape()
                    .stroke(
                        LinearGradient(
                            colors: [.white.opacity(0.3), vm.mode.ringColor.opacity(0.4), .white.opacity(0.1)],
                            startPoint: .topLeading, endPoint: .bottomTrailing
                        ),
                        lineWidth: 2
                    )
                    .frame(width: 100, height: 160)

                // Glass shine
                Capsule()
                    .fill(.white.opacity(0.12))
                    .frame(width: 12, height: 50)
                    .offset(x: -28, y: -60)
                    .clipShape(FlaskShape().offset(x: 0, y: 0))

                // Bubbles
                ForEach(bubbles) { b in
                    BubbleView(state: b, color: vm.mode.particleColor, isActive: vm.isActive)
                        .offset(y: -CGFloat(fillLevel) * 120)
                }
            }
            .frame(width: 100, height: 160)

            // Cork
            RoundedRectangle(cornerRadius: 4, style: .continuous)
                .fill(Color(hex: "#92400e"))
                .frame(width: 22, height: 16)
                .offset(y: -88)
        }
        .onAppear {
            liquidWave = true
            withAnimation(.easeInOut(duration: 2).repeatForever(autoreverses: true)) {
                glowPulse = true
            }
        }
    }
}

private struct BubbleState: Identifiable {
    let id: Int
    let x: CGFloat
    let size: CGFloat
    let duration: Double
    let delay: Double
}

private struct BubbleView: View {
    let state: BubbleState
    let color: Color
    let isActive: Bool
    @State private var offsetY: CGFloat = 0
    @State private var opacity: Double = 0

    var body: some View {
        Circle()
            .stroke(color.opacity(0.7), lineWidth: 1)
            .frame(width: state.size, height: state.size)
            .offset(x: state.x, y: offsetY)
            .opacity(opacity)
            .onAppear { startIfActive() }
            .onChange(of: isActive) { _, active in
                if active { startIfActive() } else { offsetY = 0; opacity = 0 }
            }
    }

    private func startIfActive() {
        guard isActive else { return }
        offsetY = 0
        opacity = 0
        DispatchQueue.main.asyncAfter(deadline: .now() + state.delay) {
            withAnimation(.easeOut(duration: state.duration).repeatForever(autoreverses: false)) {
                offsetY = -80
                opacity = 0
            }
            opacity = 0.8
        }
    }
}

private struct FlaskShape: Shape {
    func path(in rect: CGRect) -> Path {
        var p = Path()
        let neckW: CGFloat = 22
        let neckH: CGFloat = 40
        let bodyW = rect.width
        let bodyH = rect.height - neckH

        // Neck
        p.move(to: CGPoint(x: rect.midX - neckW/2, y: rect.minY))
        p.addLine(to: CGPoint(x: rect.midX - neckW/2, y: rect.minY + neckH))
        // Body left
        p.addQuadCurve(
            to: CGPoint(x: rect.minX, y: rect.minY + neckH + bodyH * 0.3),
            control: CGPoint(x: rect.midX - neckW/2, y: rect.minY + neckH + bodyH * 0.1)
        )
        p.addLine(to: CGPoint(x: rect.minX, y: rect.maxY - 10))
        p.addQuadCurve(to: CGPoint(x: rect.minX + 10, y: rect.maxY), control: CGPoint(x: rect.minX, y: rect.maxY))
        p.addLine(to: CGPoint(x: rect.maxX - 10, y: rect.maxY))
        p.addQuadCurve(to: CGPoint(x: rect.maxX, y: rect.maxY - 10), control: CGPoint(x: rect.maxX, y: rect.maxY))
        p.addLine(to: CGPoint(x: rect.maxX, y: rect.minY + neckH + bodyH * 0.3))
        p.addQuadCurve(
            to: CGPoint(x: rect.midX + neckW/2, y: rect.minY + neckH),
            control: CGPoint(x: rect.midX + neckW/2, y: rect.minY + neckH + bodyH * 0.1)
        )
        p.addLine(to: CGPoint(x: rect.midX + neckW/2, y: rect.minY))
        p.closeSubpath()
        return p
    }
}
