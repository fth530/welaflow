import SwiftUI

struct AmbientGlowView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var blobPhase = false
    @State private var ringRotating = false

    var body: some View {
        ZStack {
            Ellipse()
                .fill(vm.mode.glow1)
                .frame(width: 420, height: 300)
                .blur(radius: 100)
                .offset(x: -30, y: blobPhase ? -160 : -120)
                .opacity(vm.isActive ? 0.8 : 0.3)

            Ellipse()
                .fill(vm.mode.glow2)
                .frame(width: 360, height: 280)
                .blur(radius: 90)
                .offset(x: 80, y: blobPhase ? -60 : -20)
                .opacity(vm.isActive ? 0.7 : 0.25)

            Circle()
                .stroke(vm.mode.ringColor.opacity(0.15), style: StrokeStyle(lineWidth: 0.5, dash: [4, 6]))
                .frame(width: 330, height: 330)
                .rotationEffect(.degrees(ringRotating ? 360 : 0))
                .animation(.linear(duration: 20).repeatForever(autoreverses: false), value: ringRotating)
                .offset(y: -80)
        }
        .ignoresSafeArea()
        .allowsHitTesting(false)
        .onAppear {
            withAnimation(.easeInOut(duration: 18).repeatForever(autoreverses: true)) {
                blobPhase = true
            }
            ringRotating = true
        }
    }
}
