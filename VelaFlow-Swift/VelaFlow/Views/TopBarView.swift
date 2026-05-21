import SwiftUI

struct TopBarView: View {
    @EnvironmentObject var vm: TimerViewModel

    var body: some View {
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
        .padding(.horizontal, 28)
        .padding(.top, 60)
    }
}
