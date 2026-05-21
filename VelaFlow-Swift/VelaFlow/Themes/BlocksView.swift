import SwiftUI

private struct Block: Identifiable {
    let id: Int
    let col: Int
    let row: Int
    let color: Color
    let appearAt: Double // progress threshold (1→0)
}

struct BlocksView: View {
    @EnvironmentObject var vm: TimerViewModel

    private let cols = 5
    private let rows = 6
    private let blockSize: CGFloat = 28
    private let gap: CGFloat = 3

    private var blocks: [Block] {
        let colors: [Color] = [vm.mode.ringColor, vm.mode.particleColor, vm.mode.flameCore.opacity(0.8), vm.mode.ringColor.opacity(0.6)]
        var result = [Block]()
        var id = 0
        for row in 0..<rows {
            for col in 0..<cols {
                let appearAt = Double(rows - row) / Double(rows)
                result.append(Block(id: id, col: col, row: row, color: colors[(col + row) % colors.count], appearAt: appearAt))
                id += 1
            }
        }
        return result
    }

    var body: some View {
        let totalW = CGFloat(cols) * (blockSize + gap) - gap
        let totalH = CGFloat(rows) * (blockSize + gap) - gap

        ZStack {
            ForEach(blocks) { block in
                let visible = (1 - vm.progress) >= block.appearAt
                RoundedRectangle(cornerRadius: 5, style: .continuous)
                    .fill(block.color)
                    .overlay(
                        RoundedRectangle(cornerRadius: 5, style: .continuous)
                            .fill(LinearGradient(colors: [.white.opacity(0.2), .clear], startPoint: .topLeading, endPoint: .bottomTrailing))
                    )
                    .shadow(color: block.color.opacity(0.4), radius: 4)
                    .frame(width: blockSize, height: blockSize)
                    .offset(
                        x: CGFloat(block.col) * (blockSize + gap) - totalW / 2 + blockSize / 2,
                        y: CGFloat(block.row) * (blockSize + gap) - totalH / 2 + blockSize / 2
                    )
                    .scaleEffect(visible ? 1 : 0)
                    .opacity(visible ? 1 : 0)
                    .offset(y: visible ? 0 : -30)
                    .animation(.spring(response: 0.4, dampingFraction: 0.6).delay(Double(block.col) * 0.05), value: visible)
            }
        }
    }
}
