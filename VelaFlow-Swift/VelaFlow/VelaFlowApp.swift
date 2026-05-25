import SwiftUI
import UserNotifications

@main
struct VelaFlowApp: App {
    @AppStorage("vela_onboarding_done") private var onboardingDone = false
    @StateObject private var lm = LocalizationManager.shared

    var body: some Scene {
        WindowGroup {
            if onboardingDone {
                ContentView()
                    .environmentObject(lm)
                    .preferredColorScheme(.dark)
            } else {
                OnboardingView(isComplete: $onboardingDone)
                    .environmentObject(lm)
                    .preferredColorScheme(.dark)
            }
        }
    }
}
