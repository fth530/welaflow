import SwiftUI

private struct BHParticle {
    let id: Int
    let startAngle: Double
    let startDist: Double
    let size: CGFloat
    let duration: Double
    let delay: Double
}

struct BlackHoleView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var swirlAngle: Double = 0
    @State private var pulseScale: CGFloat = 1.0
    @State private var particlePhase: Double = 0

    private let particles: [BHParticle] = (0..<40).map { i in
        BHParticle(
            id: i,
            startAngle: Double.random(in: 0..<360),
            startDist: Double.random(in: 70...130),
            size: CGFloat.random(in: 1...3),
            duration: Double.random(in: 2...4),
            delay: Double.random(in: 0...3)
        )
    }

    var body: some View {
        ZStack {
            // Accretion disk rings
            ForEach([80, 100, 120, 140], id: \.self) { r in
                Ellipse()
                    .stroke(
                        AngularGradient(
                            colors: [vm.mode.ringColor.opacity(0.6), vm.mode.particleColor.opacity(0.3), .clear, vm.mode.ringColor.opacity(0.4)],
                            center: .center
                        ),
                        lineWidth: r == 80 ? 4 : 1.5
                    )
                    .frame(width: CGFloat(r) * 2, height: CGFloat(r) * 0.35)
                    .rotationEffect(.degrees(-15))
                    .rotationEffect(.degrees(swirlAngle))
                    .opacity(r == 80 ? 1 : 0.4)
            }

            // Central singularity
            ZStack {
                Circle()
                    .fill(.black)
                    .frame(width: 56, height: 56)

                Circle()
                    .fill(
                        RadialGradient(
                            colors: [.clear, vm.mode.glow2, .clear],
                            center: .center, startRadius: 20, endRadius: 35
                        )
                    )
                    .frame(width: 70, height: 70)
                    .scaleEffect(pulseScale)
                    .blur(radius: 6)
            }

            // Infalling particles using TimelineView
            TimelineView(.animation) { timeline in
                Canvas { ctx, size in
                    let cx = size.width / 2
                    let cy = size.height / 2
                    let t = timeline.date.timeIntervalSinceReferenceDate

                    for p in particles {
                        let phase = (t / p.duration + p.delay / p.duration).truncatingRemainder(dividingBy: 1)
                        let dist = p.startDist * (1 - phase)
                        let angle = (p.startAngle + phase * 540) * .pi / 180
                        let px = cx + cos(angle) * dist
                        let py = cy + sin(angle) * dist * 0.35
                        let opacity = phase < 0.8 ? phase * 1.25 : (1 - phase) * 5
                        let r = p.size * CGFloat(1 - phase * 0.7)
                        ctx.fill(
                            Path(ellipseIn: CGRect(x: px - r, y: py - r, width: r*2, height: r*2)),
                            with: .color(vm.mode.particleColor.opacity(max(0, min(1, opacity))))
                        )
                    }
                }
            }
        }
        .onAppear {
            withAnimation(.linear(duration: 10).repeatForever(autoreverses: false)) { swirlAngle = 360 }
            withAnimation(.easeInOut(duration: 2).repeatForever(autoreverses: true)) { pulseScale = 1.3 }
        }
    }
}
