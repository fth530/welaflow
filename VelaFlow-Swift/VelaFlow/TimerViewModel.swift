import SwiftUI
import Combine
import UserNotifications

@MainActor
class TimerViewModel: ObservableObject {
    @Published var durations: [TimerMode: Int] = Dictionary(
        uniqueKeysWithValues: TimerMode.allCases.map { ($0, $0.defaultMinutes) }
    )
    @Published var currentMode: TimerMode = .focus
    @Published var currentTheme: AppTheme = .candle
    @Published var timeLeft: Int = 25 * 60
    @Published var isActive: Bool = false
    @Published var isSettingsOpen: Bool = false

    private var ticker: Timer?
    private var bgDate: Date?
    private var pendingNotifId: String?

    var maxTime: Int { (durations[currentMode] ?? currentMode.defaultMinutes) * 60 }
    var progress: Double { Double(timeLeft) / Double(maxTime) }
    var mode: ModeConfig { currentMode.config }

    // MARK: - Controls

    func toggleTimer() {
        if timeLeft == 0 { timeLeft = maxTime }
        isActive ? pause() : start()
    }

    func reset() { pause(); timeLeft = maxTime }

    func changeMode(_ m: TimerMode) {
        pause()
        currentMode = m
        timeLeft = (durations[m] ?? m.defaultMinutes) * 60
    }

    func setDuration(_ m: TimerMode, minutes: Int) {
        durations[m] = minutes
        if currentMode == m && !isActive { timeLeft = minutes * 60 }
    }

    // MARK: - Background handling

    func handleBackground() { bgDate = Date() }

    func handleForeground() {
        guard let bg = bgDate, isActive else { bgDate = nil; return }
        let elapsed = Int(Date().timeIntervalSince(bg))
        timeLeft = max(0, timeLeft - elapsed)
        bgDate = nil
        if timeLeft == 0 {
            pause()
        } else {
            cancelNotif()
            scheduleNotif()
        }
    }

    // MARK: - Private

    private func start() {
        ticker?.invalidate()
        ticker = nil
        isActive = true
        scheduleNotif()
        ticker = Timer.scheduledTimer(withTimeInterval: 1, repeats: true) { [weak self] _ in
            Task { @MainActor [weak self] in
                guard let self else { return }
                if self.timeLeft > 0 {
                    self.timeLeft -= 1
                } else {
                    self.pause()
                }
            }
        }
    }

    private func pause() {
        isActive = false
        ticker?.invalidate()
        ticker = nil
        cancelNotif()
    }

    private func scheduleNotif() {
        let center = UNUserNotificationCenter.current()
        let content = UNMutableNotificationContent()
        content.title = "VelaFlow"
        content.body = "\(mode.label) tamamlandı! 🎉"
        content.sound = .default
        let trigger = UNTimeIntervalNotificationTrigger(timeInterval: TimeInterval(timeLeft), repeats: false)
        let id = UUID().uuidString
        pendingNotifId = id
        center.add(UNNotificationRequest(identifier: id, content: content, trigger: trigger))
    }

    private func cancelNotif() {
        if let id = pendingNotifId {
            UNUserNotificationCenter.current().removePendingNotificationRequests(withIdentifiers: [id])
            pendingNotifId = nil
        }
    }

    // MARK: - Helpers

    func formatTime(_ s: Int) -> String {
        String(format: "%02d:%02d", s / 60, s % 60)
    }

    func endTimeString() -> String {
        let end = Date().addingTimeInterval(TimeInterval(timeLeft))
        let f = DateFormatter(); f.dateFormat = "HH:mm"
        return f.string(from: end)
    }
}
