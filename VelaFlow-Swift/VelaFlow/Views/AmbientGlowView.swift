import SwiftUI

struct AmbientGlowView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var phase = false

    var body: some View {
        ZStack {
            // Blob 1
            Ellipse()
                .fill(vm.mode.glow1)
                .frame(width: 420, height: 300)
                .blur(radius: 100)
                .offset(x: -30, y: phase ? -160 : -120)
                .opacity(vm.isActive ? 0.8 : 0.3)

            // Blob 2
            Ellipse()
                .fill(vm.mode.glow2)
                .frame(width: 360, height: 280)
                .blur(radius: 90)
                .offset(x: 80, y: phase ? -60 : -20)
                .opacity(vm.isActive ? 0.7 : 0.25)

            // Rotating dashed ring
            Circle()
                .stroke(vm.mode.ringColor.opacity(0.15), style: StrokeStyle(lineWidth: 0.5, dash: [4, 6]))
                .frame(width: 330, height: 330)
                .rotationEffect(.degrees(phase ? 360 : 0))
                .animation(.linear(duration: 20).repeatForever(autoreverses: false), value: phase)
                .offset(y: -80)
        }
        .ignoresSafeArea()
        .allowsHitTesting(false)
        .onAppear { phase = true }
        .animation(.easeInOut(duration: 18).repeatForever(autoreverses: true), value: phase)
    }
}
