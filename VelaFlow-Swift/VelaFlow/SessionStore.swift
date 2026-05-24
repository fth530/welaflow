import Foundation
import Combine

struct SessionEntry: Codable, Identifiable {
    let id: UUID
    let date: String
    let mode: String
    let durationMinutes: Int
    let completedAt: Date
    var taskText: String?

    init(mode: String, durationMinutes: Int, taskText: String? = nil) {
        self.id = UUID()
        self.date = SessionStore.todayString()
        self.mode = mode
        self.durationMinutes = durationMinutes
        self.completedAt = Date()
        self.taskText = taskText
    }
}

struct DayStat: Identifiable {
    let id: String
    let date: String
    let dayLabel: String
    let count: Int
    let minutes: Int
}

@MainActor
class SessionStore: ObservableObject {
    @Published private(set) var history: [SessionEntry] = []

    private static let historyKey = "vela_history"

    static func todayString() -> String {
        ISO8601DateFormatter().string(from: Date()).prefix(10).description
    }

    init() { load() }

    var todayCount: Int   { history.filter { $0.date == Self.todayString() && $0.mode == "focus" }.count }
    var todayMinutes: Int { history.filter { $0.date == Self.todayString() && $0.mode == "focus" }.reduce(0) { $0 + $1.durationMinutes } }

    var streak: Int {
        let focusDays = Set(history.filter { $0.mode == "focus" }.map { $0.date })
        var count = 0
        var date = Date()
        while true {
            let ds = String(ISO8601DateFormatter().string(from: date).prefix(10))
            guard focusDays.contains(ds) else { break }
            count += 1
            date = Calendar.current.date(byAdding: .day, value: -1, to: date) ?? date
        }
        return count
    }

    var weeklyData: [DayStat] {
        let calendar = Calendar.current
        let dayFmt = DateFormatter()
        dayFmt.locale = Locale(identifier: "tr_TR")
        dayFmt.dateFormat = "EEE"
        return (0..<7).map { offset in
            let date = calendar.date(byAdding: .day, value: -(6 - offset), to: Date()) ?? Date()
            let ds = String(ISO8601DateFormatter().string(from: date).prefix(10))
            let sessions = history.filter { $0.date == ds && $0.mode == "focus" }
            return DayStat(id: ds, date: ds, dayLabel: dayFmt.string(from: date),
                           count: sessions.count, minutes: sessions.reduce(0) { $0 + $1.durationMinutes })
        }
    }

    func addSession(mode: String, durationMinutes: Int, taskText: String? = nil) {
        let entry = SessionEntry(mode: mode, durationMinutes: durationMinutes, taskText: taskText)
        history.insert(entry, at: 0)
        if history.count > 500 { history = Array(history.prefix(500)) }
        save()
    }

    func clearHistory() { history = []; save() }

    private func load() {
        guard let data = UserDefaults.standard.data(forKey: Self.historyKey),
              let decoded = try? JSONDecoder().decode([SessionEntry].self, from: data)
        else { return }
        history = decoded
    }

    private func save() {
        guard let data = try? JSONEncoder().encode(history) else { return }
        UserDefaults.standard.set(data, forKey: Self.historyKey)
    }
}
