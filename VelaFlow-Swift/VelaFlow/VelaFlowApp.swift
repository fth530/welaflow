import SwiftUI
import UserNotifications

@main
struct VelaFlowApp: App {
    @AppStorage("vela_onboarding_done") private var onboardingDone = false

    var body: some Scene {
        WindowGroup {
            if onboardingDone {
                ContentView()
                    .preferredColorScheme(.dark)
            } else {
                OnboardingView(isComplete: $onboardingDone)
                    .preferredColorScheme(.dark)
            }
        }
    }
}
