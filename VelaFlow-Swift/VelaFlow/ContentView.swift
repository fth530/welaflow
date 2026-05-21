import SwiftUI

struct ContentView: View {
    @StateObject private var vm = TimerViewModel()

    var body: some View {
        ZStack {
            vm.mode.baseBg.ignoresSafeArea()
            AmbientGlowView().environmentObject(vm)
            VStack(spacing: 0) {
                TopBarView()
                ModeSelectorView().padding(.horizontal, 20).padding(.top, 8)
                TimerDisplayView().padding(.top, 36)
                Spacer(minLength: 0)
                ZStack {
                    ThemeRouter()
                        .frame(maxWidth: .infinity, maxHeight: 260)
                        .padding(.trailing, 64)
                    ParticleView()
                        .frame(maxWidth: .infinity, maxHeight: 260)
                        .allowsHitTesting(false)
                }
                ControlButtonsView().padding(.bottom, 44)
            }
            ThemeDockView()
            if vm.isSettingsOpen {
                SettingsView()
                    .transition(.opacity.combined(with: .move(edge: .bottom)))
                    .zIndex(100)
            }
        }
        .animation(.easeInOut(duration: 0.5), value: vm.currentMode)
        .animation(.easeInOut(duration: 0.4), value: vm.isSettingsOpen)
        .environmentObject(vm)
        .onReceive(NotificationCenter.default.publisher(for: UIApplication.willResignActiveNotification)) { _ in
            vm.handleBackground()
        }
        .onReceive(NotificationCenter.default.publisher(for: UIApplication.didBecomeActiveNotification)) { _ in
            vm.handleForeground()
        }
        .onAppear {
            UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound]) { _, _ in }
        }
    }
}
