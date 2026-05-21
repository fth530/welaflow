import SwiftUI

struct CandleView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var flicker: Bool = false
    @State private var drip1: Bool = false
    @State private var drip2: Bool = false
    @State private var drip3: Bool = false

    private var melt: Double { 1.0 - vm.progress }
    private var candleHeight: CGFloat { CGFloat(160 - melt * 80) }

    var body: some View {
        VStack(spacing: 0) {
            Spacer()
            ZStack(alignment: .bottom) {
                // Flame
                ZStack {
                    // Outer flame
                    Ellipse()
                        .fill(
                            RadialGradient(
                                colors: [vm.mode.ringColor.opacity(0.8), .clear],
                                center: .bottom, startRadius: 0, endRadius: 30
                            )
                        )
                        .frame(width: 36, height: 54)
                        .blur(radius: 4)
                        .scaleEffect(x: flicker ? 1.1 : 0.85, y: flicker ? 0.9 : 1.05)

                    // Inner flame core
                    Ellipse()
                        .fill(
                            RadialGradient(
                                colors: [vm.mode.flameCore, vm.mode.particleColor, vm.mode.ringColor],
                                center: .bottom, startRadius: 0, endRadius: 20
                            )
                        )
                        .frame(width: 20, height: 40)
                        .shadow(color: vm.mode.glow1, radius: 16)
                        .scaleEffect(x: flicker ? 0.9 : 1.1, y: flicker ? 1.1 : 0.92)
                }
                .offset(y: -candleHeight - 2)

                // Wax body
                ZStack(alignment: .top) {
                    RoundedRectangle(cornerRadius: 4)
                        .fill(
                            LinearGradient(
                                colors: [.white.opacity(0.05), .white.opacity(0.15), .white.opacity(0.05)],
                                startPoint: .leading, endPoint: .trailing
                            )
                        )
                        .background(Color(hex: "#1a1a2e"), in: RoundedRectangle(cornerRadius: 4))
                        .overlay(alignment: .top) {
                            Capsule()
                                .fill(vm.mode.flameCore)
                                .frame(width: 44, height: 3)
                        }
                        .shadow(color: vm.mode.glow1, radius: 16)
                        .frame(width: 44, height: candleHeight)

                    // Wax drips
                    Group {
                        WaxDrip(color: vm.mode.flameCore, x: -10, animating: drip1, delay: 0)
                        WaxDrip(color: vm.mode.flameCore, x: 0,   animating: drip2, delay: 1.8)
                        WaxDrip(color: vm.mode.flameCore, x: 10,  animating: drip3, delay: 0.9)
                    }
                }

                // Plate
                RoundedRectangle(cornerRadius: 4)
                    .fill(Color(hex: "#27272a"))
                    .frame(width: 70, height: 8)
                    .offset(y: 4)
            }
            .frame(height: 260)
            Spacer()
        }
        .onAppear { startFlicker() }
    }

    private func startFlicker() {
        withAnimation(.easeInOut(duration: 0.08).repeatForever(autoreverses: true)) { flicker = true }
        withAnimation(.easeIn(duration: 3).repeatForever(autoreverses: false).delay(0)) { drip1 = true }
        withAnimation(.easeIn(duration: 3.5).repeatForever(autoreverses: false).delay(1.8)) { drip2 = true }
        withAnimation(.easeIn(duration: 2.8).repeatForever(autoreverses: false).delay(0.9)) { drip3 = true }
    }
}

private struct WaxDrip: View {
    let color: Color
    let x: CGFloat
    let animating: Bool
    let delay: Double
    @State private var offset: CGFloat = 0
    @State private var opacity: Double = 1

    var body: some View {
        Capsule()
            .fill(color)
            .frame(width: 6, height: 18)
            .offset(x: x, y: offset)
            .opacity(opacity)
            .onAppear {
                DispatchQueue.main.asyncAfter(deadline: .now() + delay) {
                    withAnimation(.easeIn(duration: 3).repeatForever(autoreverses: false)) {
                        offset = 22; opacity = 0
                    }
                }
            }
    }
}
