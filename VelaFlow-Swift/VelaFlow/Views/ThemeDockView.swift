import SwiftUI

struct ThemeDockView: View {
    @EnvironmentObject var vm: TimerViewModel

    var body: some View {
        VStack {
            Spacer()
            ScrollView(.vertical, showsIndicators: false) {
                VStack(spacing: 14) {
                    ForEach(AppTheme.allCases) { theme in
                        ThemeDockButton(theme: theme)
                    }
                }
                .padding(.vertical, 20)
            }
            .frame(width: 56, height: 300)
            .mask(
                LinearGradient(
                    stops: [
                        .init(color: .clear, location: 0),
                        .init(color: .black, location: 0.12),
                        .init(color: .black, location: 0.88),
                        .init(color: .clear, location: 1)
                    ],
                    startPoint: .top, endPoint: .bottom
                )
            )
            Spacer()
        }
        .frame(maxWidth: .infinity, alignment: .trailing)
        .padding(.trailing, 8)
    }
}

private struct ThemeDockButton: View {
    @EnvironmentObject var vm: TimerViewModel
    let theme: AppTheme
    var selected: Bool { vm.currentTheme == theme }

    var body: some View {
        Button { vm.currentTheme = theme } label: {
            Image(systemName: theme.sfSymbol)
                .font(.system(size: 18, weight: selected ? .semibold : .light))
                .foregroundColor(selected ? .white : .white.opacity(0.5))
                .frame(width: 46, height: 46)
                .background(selected ? .white.opacity(0.2) : Color(hex: "#0a0a0a").opacity(0.6))
                .clipShape(RoundedRectangle(cornerRadius: 14, style: .continuous))
                .overlay(
                    RoundedRectangle(cornerRadius: 14, style: .continuous)
                        .stroke(.white.opacity(selected ? 0.4 : 0.1))
                )
                .shadow(color: selected ? .white.opacity(0.25) : .clear, radius: 10)
                .scaleEffect(selected ? 1.08 : 1.0)
        }
        .buttonStyle(.plain)
        .animation(.spring(response: 0.3, dampingFraction: 0.65), value: selected)
    }
}
