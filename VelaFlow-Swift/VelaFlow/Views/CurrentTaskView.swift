import SwiftUI

struct CurrentTaskView: View {
    @EnvironmentObject var vm: TimerViewModel
    let taskText: String
    let cyclePosition: Int

    var body: some View {
        VStack(spacing: 8) {
            // 4-dot cycle indicator
            HStack(spacing: 6) {
                ForEach(0..<4, id: \.self) { i in
                    let filled = i < (cyclePosition % 4)
                    Circle()
                        .fill(filled ? vm.mode.ringColor : Color.white.opacity(0.15))
                        .frame(width: filled ? 8 : 6, height: filled ? 8 : 6)
                        .shadow(color: filled ? vm.mode.ringColor : .clear, radius: 4)
                        .animation(.spring(response: 0.4), value: cyclePosition)
                }
            }

            // Active task label
            if !taskText.isEmpty {
                Text(taskText)
                    .font(.system(size: 12))
                    .foregroundColor(.white.opacity(0.4))
                    .lineLimit(1)
                    .padding(.horizontal, 14)
                    .padding(.vertical, 5)
                    .background(Color.white.opacity(0.05))
                    .clipShape(Capsule())
                    .overlay(Capsule().stroke(Color.white.opacity(0.07)))
            }
        }
        .padding(.top, 10)
    }
}
