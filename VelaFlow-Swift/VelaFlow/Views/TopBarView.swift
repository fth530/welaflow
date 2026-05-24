import SwiftUI

struct TopBarView: View {
    @EnvironmentObject var vm: TimerViewModel
    @ObservedObject var session: SessionStore
    let onStatsOpen: () -> Void

    var body: some View {
        VStack(spacing: 4) {
            HStack {
                HStack(spacing: 10) {
                    Image(systemName: "sparkles")
                        .font(.system(size: 22, weight: .light))
                        .foregroundColor(vm.mode.ringColor)
                        .shadow(color: vm.mode.shadow, radius: 8)
                    HStack(spacing: 0) {
                        Text("Vela").font(.system(size: 24, design: .serif)).italic().foregroundColor(.white)
                        Text("Flow").font(.system(size: 20, weight: .light)).foregroundColor(.white.opacity(0.45)).tracking(4)
                    }
                }
                Spacer()
                HStack(spacing: 10) {
                    Button(action: onStatsOpen) {
                        Image(systemName: "chart.bar")
                            .font(.system(size: 20, weight: .light))
                            .foregroundColor(.white.opacity(0.8))
                            .padding(14)
                            .background(.white.opacity(0.04))
                            .clipShape(Circle())
                            .overlay(Circle().stroke(.white.opacity(0.08)))
                    }
                    Button { vm.isSettingsOpen = true } label: {
                        Image(systemName: "gearshape")
                            .font(.system(size: 20, weight: .light))
                            .foregroundColor(.white.opacity(0.8))
                            .padding(14)
                            .background(.white.opacity(0.04))
                            .clipShape(Circle())
                            .overlay(Circle().stroke(.white.opacity(0.08)))
                    }
                }
            }

            if session.todayCount > 0 || session.streak > 0 {
                HStack(spacing: 12) {
                    Spacer()
                    if session.todayCount > 0 {
                        Label("\(session.todayCount) odak", systemImage: "circle.fill")
                            .font(.system(size: 10, weight: .medium))
                            .foregroundColor(vm.mode.ringColor.opacity(0.8))
                    }
                    if session.streak > 0 {
                        Text("\(session.streak) 🔥")
                            .font(.system(size: 10, weight: .medium))
                            .foregroundColor(.white.opacity(0.4))
                    }
                }
                .padding(.trailing, 4)
            }
        }
        .padding(.horizontal, 28)
        .padding(.top, 60)
    }
}
