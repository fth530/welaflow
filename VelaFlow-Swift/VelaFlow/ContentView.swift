import SwiftUI

struct ContentView: View {
    @StateObject private var vm = TimerViewModel()
    @StateObject private var session = SessionStore()
    @StateObject private var taskStore = TaskStore()

    @State private var isStatsOpen = false
    @State private var isTasksOpen = false

    var body: some View {
        ZStack {
            vm.mode.baseBg.ignoresSafeArea()
            AmbientGlowView().environmentObject(vm)
            VStack(spacing: 0) {
                TopBarView(session: session, onStatsOpen: { isStatsOpen = true })
                ModeSelectorView().padding(.horizontal, 20).padding(.top, 8)
                TimerDisplayView().padding(.top, 36)
                CurrentTaskView(
                    taskText: taskStore.activeTask?.text ?? "",
                    cyclePosition: vm.cyclePosition
                )
                Spacer(minLength: 0)
                ZStack {
                    ThemeRouter()
                        .frame(maxWidth: .infinity, maxHeight: 260)
                        .padding(.trailing, 64)
                    ParticleView()
                        .frame(maxWidth: .infinity, maxHeight: 260)
                        .allowsHitTesting(false)
                }
                ControlButtonsView(onTasksOpen: { isTasksOpen = true })
                    .padding(.bottom, 44)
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
            vm.onSessionComplete = { mode, durationMinutes in
                let taskText = taskStore.activeTask?.text
                session.addSession(mode: mode.rawValue, durationMinutes: durationMinutes, taskText: taskText)
                if mode == .focus {
                    taskStore.incrementActive()
                }
            }
        }
        .sheet(isPresented: $isStatsOpen) {
            StatsView(session: session, isPresented: $isStatsOpen)
                .environmentObject(vm)
                .presentationDetents([.medium, .large])
                .presentationDragIndicator(.hidden)
        }
        .sheet(isPresented: $isTasksOpen) {
            TaskPanelView(taskStore: taskStore, isPresented: $isTasksOpen)
                .environmentObject(vm)
                .presentationDetents([.medium, .large])
                .presentationDragIndicator(.hidden)
        }
    }
}
