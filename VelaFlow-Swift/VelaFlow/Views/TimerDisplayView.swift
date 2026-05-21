import SwiftUI

struct TimerDisplayView: View {
    @EnvironmentObject var vm: TimerViewModel

    var body: some View {
        VStack(spacing: 16) {
            Text(vm.formatTime(vm.timeLeft))
                .font(.system(size: 96, weight: .ultraLight, design: .default))
                .monospacedDigit()
                .foregroundStyle(
                    LinearGradient(
                        colors: [.white, .white.opacity(0.35)],
                        startPoint: .top, endPoint: .bottom
                    )
                )
                .shadow(color: vm.mode.shadow, radius: vm.isActive ? 30 : 12, y: 8)
                .scaleEffect(vm.isActive ? 1.02 : 1.0)
                .animation(
                    vm.isActive ? .easeInOut(duration: 3).repeatForever(autoreverses: true) : .default,
                    value: vm.isActive
                )

            HStack(spacing: 6) {
                Image(systemName: "clock")
                    .font(.system(size: 11))
                Text("Bitiş: \(vm.endTimeString())")
                    .font(.system(size: 12, weight: .semibold))
                    .tracking(2)
            }
            .foregroundColor(.white.opacity(0.5))
            .opacity(vm.isActive && vm.timeLeft > 0 ? 1 : 0)
            .animation(.easeInOut(duration: 0.4), value: vm.isActive)
        }
    }
}
