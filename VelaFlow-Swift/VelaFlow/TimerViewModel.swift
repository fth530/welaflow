import SwiftUI
import Combine
import UserNotifications
import AudioToolbox

@MainActor
class TimerViewModel: ObservableObject {

    // MARK: - Published state

    @Published var durations: [TimerMode: Int]
    @Published var currentMode: TimerMode = .focus
    @Published var currentTheme: AppTheme
    @Published var timeLeft: Int
    @Published var isActive: Bool = false
    @Published var isSettingsOpen: Bool = false
    @Published var cyclePosition: Int = 0

    // MARK: - Callback (set by ContentView)

    var onSessionComplete: ((TimerMode, Int) -> Void)?

    // MARK: - Private

    private var ticker: Timer?
    private var bgDate: Date?
    private var pendingNotifId: String?
    private var cancellables = Set<AnyCancellable>()

    // Date-based accuracy: record start time and starting timeLeft
    private var timerStartedAt: Date?
    private var timerStartedWith: Int = 0

    // MARK: - Init

    init() {
        if let data = UserDefaults.standard.data(forKey: "vela_durations"),
           let decoded = try? JSONDecoder().decode([String: Int].self, from: data) {
            durations = Dictionary(uniqueKeysWithValues: TimerMode.allCases.map { mode in
                (mode, decoded[mode.rawValue] ?? mode.defaultMinutes)
            })
        } else {
            durations = Dictionary(uniqueKeysWithValues: TimerMode.allCases.map { ($0, $0.defaultMinutes) })
        }

        if let raw = UserDefaults.standard.string(forKey: "vela_theme"),
           let theme = AppTheme(rawValue: raw) {
            currentTheme = theme
        } else {
            currentTheme = .candle
        }

        timeLeft = (durations[.focus] ?? 25) * 60

        $currentTheme
            .dropFirst()
            .sink { UserDefaults.standard.set($0.rawValue, forKey: "vela_theme") }
            .store(in: &cancellables)
    }

    deinit {
        ticker?.invalidate()
    }

    // MARK: - Computed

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
        let encoded = Dictionary(uniqueKeysWithValues: durations.map { ($0.key.rawValue, $0.value) })
        if let data = try? JSONEncoder().encode(encoded) {
            UserDefaults.standard.set(data, forKey: "vela_durations")
        }
    }

    // MARK: - Background handling

    func handleBackground() { bgDate = Date() }

    func handleForeground() {
        guard let bg = bgDate, isActive else { bgDate = nil; return }
        let elapsed = Int(Date().timeIntervalSince(bg))
        timeLeft = max(0, timeLeft - elapsed)
        // Adjust the start reference so future ticks remain accurate
        if let startedAt = timerStartedAt {
            timerStartedAt = startedAt.addingTimeInterval(-TimeInterval(elapsed))
        }
        bgDate = nil
        if timeLeft == 0 {
            handleTimerComplete()
        } else {
            cancelNotif()
            scheduleNotif()
        }
    }

    // MARK: - Private timer logic

    private func start() {
        ticker?.invalidate()
        isActive = true
        timerStartedAt = Date()
        timerStartedWith = timeLeft
        scheduleNotif()
        // Poll at 4Hz for sub-second accuracy without excessive CPU use
        ticker = Timer.scheduledTimer(withTimeInterval: 0.25, repeats: true) { [weak self] _ in
            Task { @MainActor [weak self] in
                guard let self, let startedAt = self.timerStartedAt else { return }
                let elapsed = Int(Date().timeIntervalSince(startedAt))
                let newLeft = max(0, self.timerStartedWith - elapsed)
                self.timeLeft = newLeft
                if newLeft == 0 {
                    self.handleTimerComplete()
                }
            }
        }
    }

    private func pause() {
        isActive = false
        ticker?.invalidate()
        ticker = nil
        timerStartedAt = nil
        cancelNotif()
    }

    private func handleTimerComplete() {
        let completedMode = currentMode
        let duration = durations[completedMode] ?? completedMode.defaultMinutes
        pause()
        onSessionComplete?(completedMode, duration)
        playCompletionFeedback()

        guard completedMode != .custom else { return }
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) { [weak self] in
            guard let self else { return }
            if completedMode == .focus {
                self.cyclePosition = (self.cyclePosition + 1) % 4
                let nextMode: TimerMode = self.cyclePosition == 0 ? .longBreak : .shortBreak
                self.changeMode(nextMode)
                self.start()
            } else {
                self.changeMode(.focus)
                self.start()
            }
        }
    }

    private func playCompletionFeedback() {
        UINotificationFeedbackGenerator().notificationOccurred(.success)
        AudioServicesPlaySystemSound(1057)
    }

    // MARK: - Notifications

    private func scheduleNotif() {
        // Cancel any existing notification before scheduling a new one
        cancelNotif()
        let center = UNUserNotificationCenter.current()
        let content = UNMutableNotificationContent()
        let lm = LocalizationManager.shared
        let isBreak = currentMode != .focus
        content.title = isBreak ? lm.t("notif_break_title") : lm.t("notif_focus_title")
        content.body  = isBreak ? lm.t("notif_break_body") : lm.t("notif_focus_body")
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
