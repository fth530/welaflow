import SwiftUI

struct HourglassView: View {
    @EnvironmentObject var vm: TimerViewModel

    private var fill: Double { vm.progress }
    private var topSand: Double { fill }
    private var botSand: Double { 1 - fill }

    var body: some View {
        GeometryReader { geo in
            let w: CGFloat = 100
            let h: CGFloat = 180
            let cx = geo.size.width / 2
            let cy = geo.size.height / 2

            Canvas { ctx, size in
                let ring = vm.mode.ringColor
                let sand = vm.mode.particleColor
                let core = vm.mode.flameCore

                let ox = cx - w/2
                let oy = cy - h/2

                // Top cap
                ctx.fill(Path { p in
                    p.addRoundedRect(in: CGRect(x: ox + 5, y: oy, width: w - 10, height: 8), cornerSize: CGSize(width: 4, height: 4))
                }, with: .color(ring.opacity(0.8)))

                // Bottom cap
                ctx.fill(Path { p in
                    p.addRoundedRect(in: CGRect(x: ox + 5, y: oy + h - 8, width: w - 10, height: 8), cornerSize: CGSize(width: 4, height: 4))
                }, with: .color(ring.opacity(0.8)))

                // Glass outline
                let glassStroke = GraphicsContext.Shading.color(ring.opacity(0.3))
                ctx.stroke(Path { p in
                    p.move(to: CGPoint(x: ox + 10, y: oy + 8))
                    p.addLine(to: CGPoint(x: ox + w/2, y: oy + h/2 - 2))
                    p.addLine(to: CGPoint(x: ox + w - 10, y: oy + 8))
                }, with: glassStroke, lineWidth: 2)
                ctx.stroke(Path { p in
                    p.move(to: CGPoint(x: ox + 10, y: oy + h - 8))
                    p.addLine(to: CGPoint(x: ox + w/2, y: oy + h/2 + 2))
                    p.addLine(to: CGPoint(x: ox + w - 10, y: oy + h - 8))
                }, with: glassStroke, lineWidth: 2)

                // Top sand (trapezoid shrinking)
                let topH = CGFloat(topSand) * (h/2 - 10)
                if topH > 0 {
                    let tRatio = topH / (h/2 - 10)
                    let tLeft  = ox + 10 + (w/2 - 10) * (1 - tRatio)
                    let tRight = ox + w - 10 - (w/2 - 10) * (1 - tRatio)
                    ctx.fill(Path { p in
                        p.move(to: CGPoint(x: tLeft, y: oy + 8))
                        p.addLine(to: CGPoint(x: tRight, y: oy + 8))
                        p.addLine(to: CGPoint(x: ox + w/2, y: oy + 8 + topH))
                    }, with: .color(sand.opacity(0.9)))
                }

                // Bottom sand (trapezoid growing)
                let botH = CGFloat(botSand) * (h/2 - 10)
                if botH > 0 {
                    let bRatio = botH / (h/2 - 10)
                    let bLeft  = ox + 10 + (w/2 - 10) * (1 - bRatio)
                    let bRight = ox + w - 10 - (w/2 - 10) * (1 - bRatio)
                    ctx.fill(Path { p in
                        p.move(to: CGPoint(x: ox + w/2, y: oy + h - 8 - botH))
                        p.addLine(to: CGPoint(x: bRight, y: oy + h - 8))
                        p.addLine(to: CGPoint(x: bLeft,  y: oy + h - 8))
                    }, with: .color(sand.opacity(0.9)))
                }

                // Sand stream
                if topSand > 0.02 {
                    ctx.stroke(Path { p in
                        p.move(to: CGPoint(x: cx, y: cy - 2))
                        p.addLine(to: CGPoint(x: cx, y: cy + 8))
                    }, with: .color(core.opacity(0.8)), lineWidth: 2)
                }
            }
            .frame(width: w, height: h)
            .position(x: cx, y: cy)
        }
    }
}
