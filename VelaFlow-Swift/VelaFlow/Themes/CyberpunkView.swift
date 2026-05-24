import SwiftUI

struct CyberpunkView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var rainOffset: CGFloat = 0
    @State private var neonFlicker: Bool = false
    @State private var scanLine: CGFloat = -100

    var body: some View {
        GeometryReader { geo in
            ZStack {
                // Grid background
                Canvas { ctx, size in
                    let ring = vm.mode.ringColor
                    let gridSpacing: CGFloat = 20

                    // Horizontal lines
                    var y: CGFloat = 0
                    while y < size.height {
                        let path = Path { p in p.move(to: CGPoint(x: 0, y: y)); p.addLine(to: CGPoint(x: size.width, y: y)) }
                        ctx.stroke(path, with: .color(ring.opacity(0.06)), lineWidth: 0.5)
                        y += gridSpacing
                    }
                    // Vertical lines
                    var x: CGFloat = 0
                    while x < size.width {
                        let path = Path { p in p.move(to: CGPoint(x: x, y: 0)); p.addLine(to: CGPoint(x: x, y: size.height)) }
                        ctx.stroke(path, with: .color(ring.opacity(0.06)), lineWidth: 0.5)
                        x += gridSpacing
                    }
                }

                // Neon city silhouette
                NeonCityShape()
                    .fill(
                        LinearGradient(
                            colors: [vm.mode.ringColor.opacity(0.3), vm.mode.ringColor.opacity(0.1)],
                            startPoint: .top, endPoint: .bottom
                        )
                    )
                    .frame(maxWidth: .infinity)
                    .frame(height: 80)
                    .offset(y: 60)

                // Neon sign
                VStack(spacing: 4) {
                    Text("VELA")
                        .font(.system(size: 28, weight: .black))
                        .tracking(8)
                        .foregroundColor(vm.mode.flameCore)
                        .shadow(color: vm.mode.ringColor, radius: neonFlicker ? 15 : 6)
                        .shadow(color: vm.mode.ringColor.opacity(0.5), radius: 30)
                    Text("FLOW")
                        .font(.system(size: 14, weight: .bold))
                        .tracking(10)
                        .foregroundColor(vm.mode.particleColor)
                        .shadow(color: vm.mode.particleColor, radius: neonFlicker ? 10 : 4)
                }
                .opacity(neonFlicker ? 1.0 : 0.85)
                .offset(y: -20)

                // Rain
                if vm.isActive {
                    Canvas { ctx, size in
                        for i in 0..<30 {
                            let x = CGFloat(i * 13 % Int(size.width))
                            let y = (CGFloat(i * 31 % 100) / 100 * size.height + rainOffset)
                                .truncatingRemainder(dividingBy: size.height)
                            let path = Path { p in
                                p.move(to: CGPoint(x: x, y: y))
                                p.addLine(to: CGPoint(x: x - 2, y: y + 12))
                            }
                            ctx.stroke(path, with: .color(vm.mode.ringColor.opacity(0.25)), lineWidth: 0.8)
                        }
                    }
                }

                // Scan line
                Rectangle()
                    .fill(
                        LinearGradient(
                            colors: [.clear, vm.mode.ringColor.opacity(0.08), .clear],
                            startPoint: .leading, endPoint: .trailing
                        )
                    )
                    .frame(height: 3)
                    .offset(y: scanLine)
            }
        }
        .onAppear {
            withAnimation(.easeInOut(duration: 4).repeatForever(autoreverses: false)) {
                rainOffset = 300
            }
            withAnimation(.easeInOut(duration: 0.12).repeatForever(autoreverses: true).delay(2)) {
                neonFlicker = true
            }
            withAnimation(.linear(duration: 3).repeatForever(autoreverses: false)) {
                scanLine = 200
            }
        }
    }
}

private struct NeonCityShape: Shape {
    func path(in rect: CGRect) -> Path {
        var p = Path()
        p.move(to: CGPoint(x: rect.minX, y: rect.maxY))
        let buildings: [(CGFloat, CGFloat)] = [
            (0.05, 0.3), (0.12, 0.6), (0.18, 0.4), (0.25, 0.9),
            (0.32, 0.5), (0.38, 0.7), (0.45, 0.3), (0.52, 1.0),
            (0.58, 0.4), (0.65, 0.6), (0.72, 0.8), (0.78, 0.3),
            (0.85, 0.7), (0.92, 0.5), (1.0, 0.4)
        ]
        for (x, h) in buildings {
            let bx = x * rect.width
            let by = rect.maxY - h * rect.height
            p.addLine(to: CGPoint(x: bx, y: rect.maxY))
            p.addLine(to: CGPoint(x: bx, y: by))
            p.addLine(to: CGPoint(x: bx + rect.width * 0.06, y: by))
        }
        p.addLine(to: CGPoint(x: rect.maxX, y: rect.maxY))
        p.closeSubpath()
        return p
    }
}
