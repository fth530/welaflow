import SwiftUI

// Goo/lava lamp effect: overlapping blobs + blur + brightness threshold
struct LavaView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var b1Y: CGFloat = 0
    @State private var b2Y: CGFloat = 0
    @State private var b3Y: CGFloat = 0
    @State private var b4Y: CGFloat = 0

    var body: some View {
        GeometryReader { geo in
            let w = geo.size.width * 0.55
            let h = geo.size.height * 0.9
            let cx = geo.size.width / 2
            let cy = geo.size.height / 2

            ZStack {
                // Glass bottle
                Capsule()
                    .stroke(
                        LinearGradient(colors: [.white.opacity(0.25), .white.opacity(0.05)], startPoint: .topLeading, endPoint: .bottomTrailing),
                        lineWidth: 2
                    )
                    .frame(width: w, height: h)
                    .position(x: cx, y: cy)

                // Blobs inside clip
                ZStack {
                    // Base pool at bottom
                    Ellipse()
                        .fill(vm.mode.ringColor)
                        .frame(width: w * 0.8, height: 50)
                        .offset(y: h * 0.42)

                    // Blob 1
                    Circle()
                        .fill(vm.mode.flameCore)
                        .frame(width: 55, height: 55)
                        .offset(y: b1Y)

                    // Blob 2
                    Circle()
                        .fill(vm.mode.particleColor)
                        .frame(width: 40, height: 40)
                        .offset(x: 15, y: b2Y)

                    // Blob 3
                    Circle()
                        .fill(vm.mode.ringColor)
                        .frame(width: 30, height: 30)
                        .offset(x: -10, y: b3Y)

                    // Blob 4
                    Circle()
                        .fill(vm.mode.flameCore)
                        .frame(width: 22, height: 22)
                        .offset(x: 20, y: b4Y)
                }
                .frame(width: w * 0.85, height: h * 0.9)
                .clipShape(Capsule())
                .blur(radius: 14)
                .brightness(vm.isActive ? 0.1 : 0)
                .position(x: cx, y: cy)

                // Glass shine overlay
                Capsule()
                    .fill(
                        LinearGradient(
                            colors: [.white.opacity(0.08), .clear],
                            startPoint: .topLeading, endPoint: .bottomTrailing
                        )
                    )
                    .frame(width: w * 0.3, height: h * 0.7)
                    .position(x: cx - w * 0.2, y: cy - h * 0.05)
                    .allowsHitTesting(false)
            }
        }
        .onAppear { animateBlobs() }
    }

    private func animateBlobs() {
        withAnimation(.easeInOut(duration: 14).repeatForever(autoreverses: true)) { b1Y = -80 }
        withAnimation(.easeInOut(duration: 18).repeatForever(autoreverses: true).delay(3)) { b2Y = -70 }
        withAnimation(.easeInOut(duration: 22).repeatForever(autoreverses: true).delay(7)) { b3Y = -60 }
        withAnimation(.easeInOut(duration: 12).repeatForever(autoreverses: true).delay(1.5)) { b4Y = -90 }
    }
}
