import SwiftUI

private struct Particle: Identifiable {
    let id: Int
    let x: CGFloat
    let size: CGFloat
    let duration: Double
    let delay: Double
    let drift: CGFloat
}

struct ParticleView: View {
    @EnvironmentObject var vm: TimerViewModel

    private let particles: [Particle] = (0..<18).map {
        Particle(
            id: $0,
            x: CGFloat.random(in: 0.15...0.85),
            size: CGFloat.random(in: 1.5...5),
            duration: Double.random(in: 2.5...6),
            delay: Double.random(in: 0...4),
            drift: CGFloat.random(in: -1...1)
        )
    }

    var body: some View {
        GeometryReader { geo in
            ZStack {
                if vm.isActive {
                    ForEach(particles) { p in
                        Circle()
                            .fill(vm.mode.particleColor)
                            .frame(width: p.size, height: p.size)
                            .shadow(color: vm.mode.particleColor, radius: 4)
                            .modifier(DriftUpModifier(
                                startX: geo.size.width * p.x,
                                height: geo.size.height,
                                drift: p.drift * 20,
                                duration: p.duration,
                                delay: p.delay
                            ))
                    }
                }
            }
        }
        .allowsHitTesting(false)
    }
}

private struct DriftUpModifier: ViewModifier {
    let startX: CGFloat
    let height: CGFloat
    let drift: CGFloat
    let duration: Double
    let delay: Double
    @State private var animating = false

    func body(content: Content) -> some View {
        content
            .position(
                x: animating ? startX + drift : startX,
                y: animating ? -20 : height + 10
            )
            .opacity(animating ? 0 : 1)
            .onAppear {
                DispatchQueue.main.asyncAfter(deadline: .now() + delay) {
                    withAnimation(.easeOut(duration: duration).repeatForever(autoreverses: false)) {
                        animating = true
                    }
                }
            }
    }
}
