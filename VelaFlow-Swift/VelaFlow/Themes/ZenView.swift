import SwiftUI

struct ZenView: View {
    @EnvironmentObject var vm: TimerViewModel

    private var rakeProgress: Double { 1 - vm.progress }

    var body: some View {
        GeometryReader { geo in
            let cx = geo.size.width / 2
            let cy = geo.size.height / 2
            let boxW: CGFloat = 180
            let boxH: CGFloat = 140

            ZStack {
                // Sand background
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .fill(
                        LinearGradient(
                            colors: [Color(hex: "#292524").opacity(0.8), Color(hex: "#1c1917")],
                            startPoint: .top, endPoint: .bottom
                        )
                    )
                    .frame(width: boxW, height: boxH)

                // Sand texture (rake lines)
                Canvas { ctx, size in
                    let ox = (size.width - boxW) / 2
                    let oy = (size.height - boxH) / 2
                    let lineCount = 12
                    let spacing = boxH / CGFloat(lineCount + 1)

                    for i in 1...lineCount {
                        let lineY = oy + CGFloat(i) * spacing
                        let lineProgress = min(1, max(0, (rakeProgress - Double(i - 1) / Double(lineCount)) * Double(lineCount)))
                        let endX = ox + boxW * CGFloat(lineProgress)

                        if lineProgress > 0 {
                            let path = Path { p in
                                p.move(to: CGPoint(x: ox, y: lineY))
                                p.addLine(to: CGPoint(x: endX, y: lineY))
                            }
                            ctx.stroke(path, with: .color(vm.mode.ringColor.opacity(0.2)),
                                       style: StrokeStyle(lineWidth: 0.8))
                        }
                    }
                }
                .frame(width: geo.size.width, height: geo.size.height)

                // Stones
                ForEach(Array(stones.enumerated()), id: \.offset) { _, stone in
                    ZStack {
                        Ellipse()
                            .fill(Color(hex: "#3f3f46"))
                            .overlay(Ellipse().stroke(.white.opacity(0.08), lineWidth: 0.5))
                            .frame(width: stone.w, height: stone.h)
                            .shadow(color: .black.opacity(0.4), radius: 4, y: 2)

                        // Ripple rings
                        ForEach([1.4, 1.8, 2.2], id: \.self) { scale in
                            Ellipse()
                                .stroke(vm.mode.ringColor.opacity(0.15), lineWidth: 0.5)
                                .frame(width: stone.w * scale, height: stone.h * scale * 0.5)
                        }
                    }
                    .offset(x: stone.x - cx + geo.size.width / 2, y: stone.y - cy + geo.size.height / 2)
                }

                // Border
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .stroke(vm.mode.ringColor.opacity(0.25), lineWidth: 1.5)
                    .frame(width: boxW, height: boxH)
            }
        }
    }

    private var stones: [(x: CGFloat, y: CGFloat, w: CGFloat, h: CGFloat)] {
        [(80, 90, 28, 20), (130, 110, 18, 14), (160, 80, 22, 16)]
    }
}
