import SwiftUI

struct AuroraView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var phase = false

    private let bands: [(CGFloat, Double)] = [
        (0,   0.0),
        (26,  0.55),
        (52,  1.1),
        (78,  1.6),
        (104, 2.0)
    ]

    var body: some View {
        GeometryReader { geo in
            ZStack {
                // Stars
                ForEach(0..<18, id: \.self) { i in
                    Circle()
                        .fill(.white)
                        .frame(width: 1.2 + CGFloat(i % 3) * 0.6,
                               height: 1.2 + CGFloat(i % 3) * 0.6)
                        .position(
                            x: CGFloat((i * 37 + 11) % Int(geo.size.width)),
                            y: CGFloat((i * 53 + 7)  % Int(geo.size.height * 0.55))
                        )
                        .opacity(phase ? 0.25 + Double(i % 4) * 0.15 : 0.75 - Double(i % 4) * 0.12)
                        .animation(
                            .easeInOut(duration: 1.4 + Double(i % 4) * 0.4)
                            .repeatForever(autoreverses: true)
                            .delay(Double(i) * 0.18),
                            value: phase
                        )
                }

                // Aurora bands
                ForEach(0..<5, id: \.self) { i in
                    Ellipse()
                        .fill(
                            LinearGradient(
                                stops: [
                                    .init(color: .clear, location: 0),
                                    .init(color: bandColor(i, even: true).opacity(0.55 - Double(i) * 0.07), location: 0.3),
                                    .init(color: bandColor(i, even: false).opacity(0.45 - Double(i) * 0.05), location: 0.68),
                                    .init(color: .clear, location: 1)
                                ],
                                startPoint: .leading,
                                endPoint: .trailing
                            )
                        )
                        .frame(width: geo.size.width * 1.1 - CGFloat(i) * 14,
                               height: 28 + CGFloat(i) * 7)
                        .blur(radius: 14)
                        .position(
                            x: geo.size.width / 2,
                            y: geo.size.height * 0.25 + CGFloat(bands[i].0) +
                               (phase ? -(8 + CGFloat(i) * 4) : (8 + CGFloat(i) * 4))
                        )
                        .animation(
                            .easeInOut(duration: 3.5 + Double(i) * 0.55)
                            .repeatForever(autoreverses: true)
                            .delay(bands[i].1),
                            value: phase
                        )
                }

                // Horizon glow
                Ellipse()
                    .fill(vm.mode.glow2.opacity(0.2))
                    .frame(width: geo.size.width * 0.9, height: 30)
                    .blur(radius: 12)
                    .position(x: geo.size.width / 2, y: geo.size.height * 0.88)
            }
        }
        .onAppear { phase = true }
    }

    private func bandColor(_ i: Int, even: Bool) -> Color {
        let isEven = (i % 2 == 0)
        return (isEven == even) ? vm.mode.flameCore : vm.mode.ringColor
    }
}
