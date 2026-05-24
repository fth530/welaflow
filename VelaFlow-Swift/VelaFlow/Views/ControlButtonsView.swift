import SwiftUI

struct ControlButtonsView: View {
    @EnvironmentObject var vm: TimerViewModel
    let onTasksOpen: () -> Void

    private let impact = UIImpactFeedbackGenerator(style: .medium)
    private let lightImpact = UIImpactFeedbackGenerator(style: .light)

    var body: some View {
        HStack(spacing: 24) {
            CircleButton(icon: "arrow.counterclockwise") {
                lightImpact.impactOccurred()
                vm.reset()
            }

            Button {
                impact.impactOccurred()
                vm.toggleTimer()
            } label: {
                ZStack {
                    Circle()
                        .fill(
                            RadialGradient(
                                colors: [.white.opacity(0.25), .white.opacity(0.05)],
                                center: UnitPoint(x: 0.35, y: 0.35),
                                startRadius: 0, endRadius: 48
                            )
                        )
                        .overlay(
                            Circle()
                                .stroke(vm.mode.ringColor, lineWidth: 2)
                                .shadow(color: vm.mode.glow1, radius: 16)
                        )
                        .shadow(color: vm.mode.glow1, radius: 24, y: 8)
                        .frame(width: 88, height: 88)
                    Image(systemName: vm.isActive ? "pause.fill" : "play.fill")
                        .font(.system(size: 30, weight: .medium))
                        .foregroundColor(.white)
                        .offset(x: vm.isActive ? 0 : 2)
                        .shadow(color: vm.mode.shadow, radius: 10)
                }
            }
            .buttonStyle(ScaleButtonStyle())

            CircleButton(icon: "checkmark.square") {
                lightImpact.impactOccurred()
                onTasksOpen()
            }
        }
    }
}

struct CircleButton: View {
    @EnvironmentObject var vm: TimerViewModel
    let icon: String
    let action: () -> Void
    var body: some View {
        Button(action: action) {
            Image(systemName: icon)
                .font(.system(size: 20, weight: .light))
                .foregroundColor(.white.opacity(0.7))
                .frame(width: 52, height: 52)
                .background(.white.opacity(0.04))
                .clipShape(Circle())
                .overlay(Circle().stroke(.white.opacity(0.08)))
        }
        .buttonStyle(ScaleButtonStyle())
    }
}

struct ScaleButtonStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed ? 0.94 : 1.0)
            .animation(.spring(response: 0.2, dampingFraction: 0.6), value: configuration.isPressed)
    }
}
