import SwiftUI

struct MazeView: View {
    @EnvironmentObject var vm: TimerViewModel

    private let cellSize: CGFloat = 13
    private let offsetX: CGFloat = 8
    private let offsetY: CGFloat = 8

    // Maze walls: [x1, y1, x2, y2] in cell units
    private let walls: [[Int]] = [
        [0,0,3,0],[3,0,6,0],[6,0,9,0],[9,0,12,0],
        [0,0,0,3],[0,3,0,6],[0,6,0,9],[0,9,0,12],
        [12,0,12,3],[12,3,12,6],[12,6,12,9],[12,9,12,12],
        [0,12,3,12],[3,12,6,12],[6,12,9,12],[9,12,12,12],
        [3,0,3,3],[6,3,6,6],[9,3,9,6],[3,6,6,6],
        [3,6,3,9],[9,6,12,6],[6,9,6,12],[3,9,9,9]
    ]

    // Solution path in cell units
    private let path: [[Int]] = [
        [0,0],[1,0],[2,0],[3,0],[3,1],[3,2],[4,2],[5,2],[6,2],[6,3],
        [6,4],[7,4],[8,4],[9,4],[9,5],[9,6],[10,6],[11,6],[12,6],[12,7],
        [12,8],[12,9],[12,10],[12,11],[12,12]
    ]

    private var pathProgress: Int {
        Int((1 - vm.progress) * Double(path.count))
    }

    private func cellToPoint(_ x: Int, _ y: Int) -> CGPoint {
        CGPoint(x: offsetX + CGFloat(x) * cellSize, y: offsetY + CGFloat(y) * cellSize)
    }

    var body: some View {
        Canvas { ctx, size in
            let ox = (size.width - (12 * cellSize + offsetX * 2)) / 2
            let oy = (size.height - (12 * cellSize + offsetY * 2)) / 2

            func pt(_ x: Int, _ y: Int) -> CGPoint {
                CGPoint(x: ox + offsetX + CGFloat(x) * cellSize,
                        y: oy + offsetY + CGFloat(y) * cellSize)
            }

            // Draw walls
            for wall in walls {
                let p = Path { path in
                    path.move(to: pt(wall[0], wall[1]))
                    path.addLine(to: pt(wall[2], wall[3]))
                }
                ctx.stroke(p, with: .color(vm.mode.ringColor.opacity(0.55)),
                           style: StrokeStyle(lineWidth: 2, lineCap: .round))
            }

            // Draw solved path dots
            for i in 0..<pathProgress {
                let p = path[i]
                let pos = pt(p[0], p[1])
                let r: CGFloat = 2
                ctx.fill(
                    Path(ellipseIn: CGRect(x: pos.x - r, y: pos.y - r, width: r*2, height: r*2)),
                    with: .color(vm.mode.particleColor.opacity(0.6))
                )
            }

            // Moving light (player)
            if pathProgress > 0 {
                let current = path[pathProgress - 1]
                let pos = pt(current[0], current[1])
                let lr: CGFloat = 5
                ctx.fill(
                    Path(ellipseIn: CGRect(x: pos.x - lr, y: pos.y - lr, width: lr*2, height: lr*2)),
                    with: .color(vm.mode.flameCore)
                )
                // Glow
                let gr: CGFloat = 12
                ctx.fill(
                    Path(ellipseIn: CGRect(x: pos.x - gr, y: pos.y - gr, width: gr*2, height: gr*2)),
                    with: .color(vm.mode.ringColor.opacity(0.25))
                )
            }

            // Goal marker
            let goal = path.last!
            let gpos = pt(goal[0], goal[1])
            let gor: CGFloat = 6
            ctx.fill(
                Path(ellipseIn: CGRect(x: gpos.x - gor, y: gpos.y - gor, width: gor*2, height: gor*2)),
                with: .color(vm.mode.glow1)
            )
            ctx.stroke(
                Path(ellipseIn: CGRect(x: gpos.x - gor, y: gpos.y - gor, width: gor*2, height: gor*2)),
                with: .color(vm.mode.ringColor),
                lineWidth: 1.5
            )
        }
    }
}
