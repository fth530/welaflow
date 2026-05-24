import Foundation

struct VelaTask: Codable, Identifiable {
    let id: UUID
    var text: String
    var pomodoroGoal: Int
    var pomodorosDone: Int
    var completed: Bool
    let createdAt: Date

    init(text: String, goal: Int = 4) {
        self.id = UUID()
        self.text = text.trimmingCharacters(in: .whitespaces)
        self.pomodoroGoal = goal
        self.pomodorosDone = 0
        self.completed = false
        self.createdAt = Date()
    }
}

@MainActor
class TaskStore: ObservableObject {
    @Published private(set) var tasks: [VelaTask] = []
    @Published var activeTaskId: UUID? = nil

    private static let tasksKey  = "vela_tasks"
    private static let activeKey = "vela_active_task"

    init() {
        load()
        if let raw = UserDefaults.standard.string(forKey: Self.activeKey) {
            activeTaskId = UUID(uuidString: raw)
        }
    }

    var activeTask: VelaTask? { tasks.first { $0.id == activeTaskId } }
    var pendingTasks: [VelaTask] { tasks.filter { !$0.completed } }
    var doneTasks: [VelaTask]   { tasks.filter {  $0.completed } }

    @discardableResult
    func addTask(text: String, goal: Int = 4) -> UUID {
        let task = VelaTask(text: text, goal: goal)
        tasks.insert(task, at: 0)
        save()
        return task.id
    }

    func setActive(_ id: UUID?) {
        activeTaskId = id
        if let id = id { UserDefaults.standard.set(id.uuidString, forKey: Self.activeKey) }
        else            { UserDefaults.standard.removeObject(forKey: Self.activeKey) }
    }

    func incrementActive() {
        guard let id = activeTaskId,
              let idx = tasks.firstIndex(where: { $0.id == id }) else { return }
        tasks[idx].pomodorosDone += 1
        save()
    }

    func toggle(_ id: UUID) {
        guard let idx = tasks.firstIndex(where: { $0.id == id }) else { return }
        tasks[idx].completed.toggle()
        save()
    }

    func delete(_ id: UUID) {
        tasks.removeAll { $0.id == id }
        if activeTaskId == id { setActive(nil) }
        save()
    }

    private func load() {
        guard let data = UserDefaults.standard.data(forKey: Self.tasksKey),
              let decoded = try? JSONDecoder().decode([VelaTask].self, from: data)
        else { return }
        tasks = decoded
    }

    private func save() {
        guard let data = try? JSONEncoder().encode(tasks) else { return }
        UserDefaults.standard.set(data, forKey: Self.tasksKey)
    }
}
