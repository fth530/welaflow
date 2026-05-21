import SwiftUI

struct ModeSelectorView: View {
    @EnvironmentObject var vm: TimerViewModel

    var body: some View {
        HStack(spacing: 4) {
            ForEach(TimerMode.allCases) { mode in
                ModeButton(mode: mode)
            }
        }
        .padding(6)
        .background(Color(hex: "#0a0a0a").opacity(0.6))
        .clipShape(RoundedRectangle(cornerRadius: 36, style: .continuous))
        .overlay(RoundedRectangle(cornerRadius: 36, style: .continuous).stroke(.white.opacity(0.08)))
    }
}

private struct ModeButton: View {
    @EnvironmentObject var vm: TimerViewModel
    let mode: TimerMode
    var selected: Bool { vm.currentMode == mode }

    var body: some View {
        Button { vm.changeMode(mode) } label: {
            VStack(spacing: 6) {
                Image(systemName: mode.config.sfSymbol)
                    .font(.system(size: 18, weight: selected ? .semibold : .light))
                    .foregroundColor(selected ? mode.config.ringColor : .white.opacity(0.6))
                    .shadow(color: selected ? mode.config.shadow : .clear, radius: 8)
                Text(mode.config.label)
                    .font(.system(size: 9, weight: .bold))
                    .tracking(2)
                    .textCase(.uppercase)
                    .foregroundColor(selected ? .white : .white.opacity(0.6))
            }
            .frame(maxWidth: .infinity)
            .padding(.vertical, 12)
            .background(selected ? .white.opacity(0.1) : .clear)
            .clipShape(RoundedRectangle(cornerRadius: 28, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: 28, style: .continuous)
                    .stroke(.white.opacity(selected ? 0.08 : 0))
            )
            .scaleEffect(selected ? 1.0 : 0.94)
        }
        .buttonStyle(.plain)
        .animation(.spring(response: 0.35, dampingFraction: 0.7), value: selected)
    }
}
