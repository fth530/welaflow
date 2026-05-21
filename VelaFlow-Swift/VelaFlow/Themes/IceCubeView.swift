import SwiftUI

struct IceCubeView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var shinePhase: Bool = false
    @State private var dropOffsets: [CGFloat] = [0, 0, 0]
    @State private var dropOpacities: [Double] = [1, 1, 1]

    private var melt: Double { 1 - vm.progress } // 0=full, 1=melted

    var body: some View {
        ZStack {
            // Water puddle at bottom
            Ellipse()
                .fill(
                    RadialGradient(
                        colors: [vm.mode.ringColor.opacity(0.3), .clear],
                        center: .center, startRadius: 0, endRadius: 50
                    )
                )
                .frame(width: 120 * CGFloat(melt), height: 16 * CGFloat(melt))
                .offset(y: 80)
                .blur(radius: 4)

            // Ice cube
            ZStack {
                // Main body
                RoundedRectangle(cornerRadius: 16, style: .continuous)
                    .fill(
                        LinearGradient(
                            colors: [
                                vm.mode.ringColor.opacity(0.35),
                                vm.mode.flameCore.opacity(0.1),
                                vm.mode.ringColor.opacity(0.2)
                            ],
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        )
                    )
                    .overlay(
                        RoundedRectangle(cornerRadius: 16, style: .continuous)
                            .stroke(vm.mode.ringColor.opacity(0.4), lineWidth: 1.5)
                    )
                    .background(
                        RoundedRectangle(cornerRadius: 16, style: .continuous)
                            .fill(Color(hex: "#0a1628").opacity(0.6))
                    )
                    .frame(
                        width: CGFloat(100 * (1 - melt * 0.4)),
                        height: CGFloat(100 * (1 - melt * 0.6))
                    )
                    .shadow(color: vm.mode.ringColor.opacity(0.3), radius: 16)

                // Inner shine
                Ellipse()
                    .fill(vm.mode.flameCore.opacity(shinePhase ? 0.5 : 0.15))
                    .frame(width: 30, height: 18)
                    .offset(x: -18, y: -20)
                    .blur(radius: 4)

                // Crack lines
                CrackShape()
                    .stroke(vm.mode.ringColor.opacity(0.3), lineWidth: 0.5)
                    .frame(width: 70, height: 70)
            }
            .scaleEffect(1 - CGFloat(melt) * 0.15)

            // Water drips
            ForEach(0..<3, id: \.self) { i in
                Capsule()
                    .fill(vm.mode.ringColor.opacity(0.7))
                    .frame(width: 4, height: 10)
                    .offset(x: CGFloat([-20, 0, 20][i]), y: dropOffsets[i] + 50)
                    .opacity(dropOpacities[i])
            }

            // Ripples from drops
            if melt > 0.1 {
                ForEach(0..<3, id: \.self) { i in
                    Circle()
                        .stroke(vm.mode.ringColor.opacity(0.2), lineWidth: 1)
                        .frame(width: 20, height: 10)
                        .offset(x: CGFloat([-20, 0, 20][i]), y: 82)
                }
            }
        }
        .onAppear { startDrips() }
    }

    private func startDrips() {
        let delays: [Double] = [0, 1.2, 2.1]
        for i in 0..<3 {
            DispatchQueue.main.asyncAfter(deadline: .now() + delays[i]) {
                withAnimation(.easeIn(duration: 0.8).repeatForever(autoreverses: false)) {
                    dropOffsets[i] = 30
                    dropOpacities[i] = 0
                }
            }
        }
        withAnimation(.easeInOut(duration: 3).repeatForever(autoreverses: true)) {
            shinePhase = true
        }
    }
}

private struct CrackShape: Shape {
    func path(in rect: CGRect) -> Path {
        var p = Path()
        p.move(to: CGPoint(x: rect.midX, y: rect.minY + 10))
        p.addLine(to: CGPoint(x: rect.midX - 10, y: rect.midY))
        p.addLine(to: CGPoint(x: rect.midX + 8, y: rect.midY + 15))
        p.move(to: CGPoint(x: rect.midX - 10, y: rect.midY))
        p.addLine(to: CGPoint(x: rect.minX + 15, y: rect.midY + 20))
        return p
    }
}
