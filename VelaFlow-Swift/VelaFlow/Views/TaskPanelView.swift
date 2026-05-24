import SwiftUI

struct TaskPanelView: View {
    @EnvironmentObject var vm: TimerViewModel
    @ObservedObject var taskStore: TaskStore
    @Binding var isPresented: Bool

    @State private var newText = ""
    @State private var newGoal = 4
    @FocusState private var inputFocused: Bool

    var body: some View {
        VStack(spacing: 0) {
            // Handle
            RoundedRectangle(cornerRadius: 3)
                .fill(Color.white.opacity(0.2))
                .frame(width: 40, height: 5)
                .padding(.top, 16)

            // Header
            HStack {
                Text("Görevler")
                    .font(.headline)
                    .foregroundColor(.white)
                Spacer()
                Button { isPresented = false } label: {
                    Image(systemName: "xmark")
                        .foregroundColor(.white.opacity(0.5))
                        .padding(8)
                        .background(Color.white.opacity(0.06))
                        .clipShape(Circle())
                }
            }
            .padding(.horizontal, 24)
            .padding(.top, 16)
            .padding(.bottom, 16)

            // Add task row
            HStack(spacing: 8) {
                TextField("Yeni görev...", text: $newText)
                    .focused($inputFocused)
                    .font(.system(size: 14))
                    .foregroundColor(.white)
                    .padding(.horizontal, 14)
                    .padding(.vertical, 12)
                    .background(Color.white.opacity(0.06))
                    .clipShape(RoundedRectangle(cornerRadius: 16))
                    .overlay(RoundedRectangle(cornerRadius: 16).stroke(Color.white.opacity(0.1)))
                    .onSubmit { addTask() }

                Picker("", selection: $newGoal) {
                    ForEach([1, 2, 3, 4, 6, 8], id: \.self) { n in
                        Text("\(n)🍅").tag(n)
                    }
                }
                .pickerStyle(.menu)
                .tint(.white.opacity(0.6))
                .padding(.vertical, 8)
                .padding(.horizontal, 10)
                .background(Color.white.opacity(0.06))
                .clipShape(RoundedRectangle(cornerRadius: 14))

                Button(action: addTask) {
                    Image(systemName: "plus")
                        .font(.system(size: 16, weight: .medium))
                        .foregroundColor(newText.isEmpty ? .white.opacity(0.25) : .white)
                        .frame(width: 44, height: 44)
                        .background(newText.isEmpty ? Color.white.opacity(0.04) : vm.mode.ringColor.opacity(0.25))
                        .clipShape(RoundedRectangle(cornerRadius: 14))
                        .overlay(RoundedRectangle(cornerRadius: 14).stroke(vm.mode.ringColor.opacity(newText.isEmpty ? 0 : 0.4)))
                }
                .disabled(newText.isEmpty)
            }
            .padding(.horizontal, 24)
            .padding(.bottom, 12)

            Divider().background(Color.white.opacity(0.06)).padding(.horizontal, 24)

            // Task list
            ScrollView {
                LazyVStack(spacing: 4) {
                    if taskStore.pendingTasks.isEmpty && taskStore.doneTasks.isEmpty {
                        Text("Henüz görev yok. Bir tane ekle!")
                            .font(.system(size: 13))
                            .foregroundColor(.white.opacity(0.25))
                            .padding(.top, 32)
                    }

                    ForEach(taskStore.pendingTasks) { task in
                        TaskRowView(task: task,
                                    isActive: task.id == taskStore.activeTaskId,
                                    ringColor: vm.mode.ringColor,
                                    onToggle: { taskStore.toggle(task.id) },
                                    onDelete: { taskStore.delete(task.id) },
                                    onSetActive: { taskStore.setActive(task.id == taskStore.activeTaskId ? nil : task.id) })
                    }

                    if !taskStore.doneTasks.isEmpty {
                        HStack {
                            Text("Tamamlanan")
                                .font(.system(size: 10, weight: .medium))
                                .foregroundColor(.white.opacity(0.25))
                                .textCase(.uppercase)
                                .tracking(1.5)
                            Spacer()
                        }
                        .padding(.horizontal, 8)
                        .padding(.top, 12)

                        ForEach(taskStore.doneTasks) { task in
                            TaskRowView(task: task,
                                        isActive: false,
                                        ringColor: vm.mode.ringColor,
                                        onToggle: { taskStore.toggle(task.id) },
                                        onDelete: { taskStore.delete(task.id) },
                                        onSetActive: {})
                        }
                    }
                }
                .padding(.horizontal, 20)
                .padding(.vertical, 12)
            }
        }
        .background(Color(hex: "#07070f"))
    }

    private func addTask() {
        guard !newText.trimmingCharacters(in: .whitespaces).isEmpty else { return }
        let id = taskStore.addTask(text: newText, goal: newGoal)
        taskStore.setActive(id)
        newText = ""
        newGoal = 4
        inputFocused = false
    }
}

// MARK: - Task Row

private struct TaskRowView: View {
    let task: VelaTask
    let isActive: Bool
    let ringColor: Color
    let onToggle: () -> Void
    let onDelete: () -> Void
    let onSetActive: () -> Void

    var body: some View {
        HStack(spacing: 10) {
            // Checkbox
            Button(action: onToggle) {
                ZStack {
                    Circle()
                        .stroke(task.completed ? ringColor : Color.white.opacity(0.2), lineWidth: 1.5)
                        .frame(width: 24, height: 24)
                    if task.completed {
                        Circle().fill(ringColor.opacity(0.25)).frame(width: 24, height: 24)
                        Image(systemName: "checkmark")
                            .font(.system(size: 10, weight: .bold))
                            .foregroundColor(.white)
                    }
                }
            }

            // Task info
            VStack(alignment: .leading, spacing: 4) {
                Text(task.text)
                    .font(.system(size: 13))
                    .foregroundColor(task.completed ? .white.opacity(0.3) : .white.opacity(0.85))
                    .strikethrough(task.completed)
                    .lineLimit(1)

                // Pomodoro progress dots
                HStack(spacing: 3) {
                    ForEach(0..<task.pomodoroGoal, id: \.self) { i in
                        Circle()
                            .fill(i < task.pomodorosDone ? ringColor : Color.white.opacity(0.15))
                            .frame(width: 7, height: 7)
                    }
                    Text("\(task.pomodorosDone)/\(task.pomodoroGoal)")
                        .font(.system(size: 9))
                        .foregroundColor(.white.opacity(0.3))
                        .padding(.leading, 2)
                }
            }

            Spacer()

            // Set active button
            if !task.completed {
                Button(action: onSetActive) {
                    Image(systemName: isActive ? "play.fill" : "play")
                        .font(.system(size: 12))
                        .foregroundColor(isActive ? ringColor : .white.opacity(0.25))
                        .frame(width: 32, height: 32)
                }
            }

            // Delete button
            Button(action: onDelete) {
                Image(systemName: "trash")
                    .font(.system(size: 12))
                    .foregroundColor(.white.opacity(0.2))
                    .frame(width: 32, height: 32)
            }
        }
        .padding(.horizontal, 10)
        .padding(.vertical, 8)
        .background(isActive ? ringColor.opacity(0.08) : Color.clear)
        .clipShape(RoundedRectangle(cornerRadius: 14))
        .overlay(
            RoundedRectangle(cornerRadius: 14)
                .stroke(isActive ? ringColor.opacity(0.25) : Color.clear, lineWidth: 1)
        )
    }
}
