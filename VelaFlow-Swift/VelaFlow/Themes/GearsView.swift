import SwiftUI

struct GearsView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var rotation: Double = 0

    private let gears: [(x: CGFloat, y: CGFloat, r: CGFloat, teeth: Int, speed: Double, reverse: Bool, base: Double)] = [
        (0,    0,    38, 12, 3.0, false, 0),
        (74,   14,   24, 8,  4.8, true,  0),
        (-66,  20,   28, 9,  4.1, true,  15),
        (50,  -60,   20, 7,  5.8, false, 8),
        (-40, -55,   18, 6,  6.4, true,  22),
    ]

    var body: some View {
        ZStack {
            ForEach(Array(gears.enumerated()), id: \.offset) { idx, g in
                GearShape(teeth: g.teeth, innerRatio: 0.65)
                    .fill(gearColor(idx: idx))
                    .overlay(GearShape(teeth: g.teeth, innerRatio: 0.65).stroke(vm.mode.ringColor.opacity(0.25), lineWidth: 0.5))
                    .frame(width: g.r * 2, height: g.r * 2)
                    .overlay(
                        ZStack {
                            Circle().fill(Color(hex: "#050505")).frame(width: g.r * 1.3, height: g.r * 1.3)
                            Circle().fill(gearColor(idx: idx)).frame(width: g.r * 0.6, height: g.r * 0.6)
                            Circle().fill(Color(hex: "#050505")).frame(width: g.r * 0.2, height: g.r * 0.2)
                            Capsule().fill(gearColor(idx: idx)).frame(width: g.r * 1.3, height: g.r * 0.16)
                            Capsule().fill(gearColor(idx: idx)).frame(width: g.r * 1.3, height: g.r * 0.16)
                                .rotationEffect(.degrees(90))
                        }
                    )
                    .rotationEffect(.degrees(g.reverse ? -rotation * (g.speed / 3.0) + g.base : rotation * (g.speed / 3.0) + g.base))
                    .offset(x: g.x, y: g.y)
            }
        }
        .animation(
            vm.isActive
                ? .linear(duration: 1).repeatForever(autoreverses: false)
                : .default,
            value: vm.isActive
        )
        .onAppear {
            if vm.isActive { rotation = 360 }
        }
        .onChange(of: vm.isActive) { _, active in
            if active { withAnimation(.linear(duration: 1).repeatForever(autoreverses: false)) { rotation += 360 } }
            else { rotation = 0 }
        }
    }

    private func gearColor(idx: Int) -> Color {
        [vm.mode.ringColor.opacity(0.8),
         vm.mode.particleColor.opacity(0.7),
         vm.mode.ringColor.opacity(0.6),
         vm.mode.flameCore.opacity(0.5),
         vm.mode.particleColor.opacity(0.6)][idx % 5]
    }
}

private struct GearShape: Shape {
    let teeth: Int
    let innerRatio: CGFloat

    func path(in rect: CGRect) -> Path {
        let center = CGPoint(x: rect.midX, y: rect.midY)
        let outerR = min(rect.width, rect.height) / 2
        let innerR = outerR * innerRatio
        let toothW = CGFloat.pi / CGFloat(teeth) * 0.4

        var p = Path()
        for i in 0..<teeth * 2 {
            let angle = CGFloat(i) * .pi / CGFloat(teeth)
            let r = i % 2 == 0 ? outerR : innerR
            let x = center.x + r * cos(angle - .pi / 2)
            let y = center.y + r * sin(angle - .pi / 2)
            if i == 0 { p.move(to: CGPoint(x: x, y: y)) }
            else { p.addLine(to: CGPoint(x: x, y: y)) }
        }
        p.closeSubpath()
        return p
    }
}
