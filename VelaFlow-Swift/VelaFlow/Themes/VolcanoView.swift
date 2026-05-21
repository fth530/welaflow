import SwiftUI

struct VolcanoView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var erupting: Bool = false
    @State private var smokePhase: Bool = false

    private var eruptionLevel: Double { 1 - vm.progress }

    var body: some View {
        ZStack {
            // Volcano body
            VolcanoShape()
                .fill(
                    LinearGradient(
                        colors: [Color(hex: "#44403c"), Color(hex: "#292524"), Color(hex: "#1c1917")],
                        startPoint: .top, endPoint: .bottom
                    )
                )
                .overlay(
                    VolcanoShape().stroke(vm.mode.ringColor.opacity(0.3), lineWidth: 1)
                )
                .frame(width: 180, height: 140)
                .offset(y: 40)

            // Lava glow in crater
            Ellipse()
                .fill(
                    RadialGradient(
                        colors: [vm.mode.flameCore.opacity(0.9), vm.mode.ringColor.opacity(0.5), .clear],
                        center: .center, startRadius: 0, endRadius: 30
                    )
                )
                .frame(width: 50 + CGFloat(eruptionLevel) * 20, height: 20)
                .offset(y: -32)
                .blur(radius: 4)

            // Eruption column
            if eruptionLevel > 0.3 {
                ZStack {
                    ForEach(0..<5) { i in
                        Capsule()
                            .fill(
                                LinearGradient(
                                    colors: [vm.mode.flameCore, vm.mode.ringColor.opacity(0.5), .clear],
                                    startPoint: .bottom, endPoint: .top
                                )
                            )
                            .frame(width: CGFloat(8 + i * 6), height: CGFloat(eruptionLevel * 80))
                            .opacity(0.6 - Double(i) * 0.1)
                            .offset(x: CGFloat([-12, -6, 0, 6, 12][i]))
                    }
                }
                .offset(y: CGFloat(-32 - eruptionLevel * 40))

                // Lava bombs
                ForEach(0..<4) { i in
                    LavaBombView(color: vm.mode.ringColor, delay: Double(i) * 0.8)
                        .offset(y: -32)
                }
            }

            // Smoke clouds
            ForEach(0..<3) { i in
                Circle()
                    .fill(.gray.opacity(0.3))
                    .frame(width: 25, height: 25)
                    .blur(radius: 5)
                    .offset(
                        x: CGFloat([-12, 0, 12][i]) + (smokePhase ? CGFloat([-8, 6, -6][i]) : 0),
                        y: -40 - CGFloat(i * 12) - (smokePhase ? 20 : 0)
                    )
                    .opacity(smokePhase ? 0 : 0.5)
                    .animation(.easeOut(duration: 3).repeatForever(autoreverses: false).delay(Double(i) * 0.8), value: smokePhase)
            }
        }
        .onAppear {
            erupting = eruptionLevel > 0.3
            withAnimation(.easeOut(duration: 3).repeatForever(autoreverses: false)) {
                smokePhase = true
            }
        }
    }
}

private struct VolcanoShape: Shape {
    func path(in rect: CGRect) -> Path {
        var p = Path()
        p.move(to: CGPoint(x: rect.minX, y: rect.maxY))
        p.addLine(to: CGPoint(x: rect.midX - 25, y: rect.minY + 30))
        p.addLine(to: CGPoint(x: rect.midX - 12, y: rect.minY + 10))
        p.addLine(to: CGPoint(x: rect.midX + 12, y: rect.minY + 10))
        p.addLine(to: CGPoint(x: rect.midX + 25, y: rect.minY + 30))
        p.addLine(to: CGPoint(x: rect.maxX, y: rect.maxY))
        p.closeSubpath()
        return p
    }
}

private struct LavaBombView: View {
    let color: Color
    let delay: Double
    @State private var offset = CGPoint.zero
    @State private var opacity: Double = 1

    var body: some View {
        Circle()
            .fill(color)
            .frame(width: 8, height: 8)
            .shadow(color: color, radius: 4)
            .offset(x: offset.x, y: offset.y)
            .opacity(opacity)
            .onAppear {
                let tx = CGFloat.random(in: -60...60)
                let ty = CGFloat.random(in: -80 ... -40)
                DispatchQueue.main.asyncAfter(deadline: .now() + delay) {
                    withAnimation(.easeOut(duration: 1.2).repeatForever(autoreverses: false)) {
                        offset = CGPoint(x: tx, y: ty)
                        opacity = 0
                    }
                }
            }
    }
}
