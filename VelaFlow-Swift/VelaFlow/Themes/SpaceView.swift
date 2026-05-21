import SwiftUI

struct SpaceView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var rocketY: CGFloat = 0
    @State private var exhaustScale: CGFloat = 1.0
    @State private var starTwinkle: Bool = false

    private var launched: Bool { vm.progress < 0.5 }
    private var launchProgress: Double { max(0, (0.5 - vm.progress) / 0.5) }

    private let stars: [(CGFloat, CGFloat, CGFloat)] = (0..<20).map { _ in
        (CGFloat.random(in: -90...90), CGFloat.random(in: -90...90), CGFloat.random(in: 0.5...2))
    }

    var body: some View {
        ZStack {
            // Stars
            ForEach(Array(stars.enumerated()), id: \.offset) { i, star in
                Circle()
                    .fill(.white)
                    .frame(width: star.2, height: star.2)
                    .opacity(starTwinkle ? 0.9 : 0.3)
                    .animation(.easeInOut(duration: Double.random(in: 1...3)).repeatForever(autoreverses: true).delay(Double.random(in: 0...2)), value: starTwinkle)
                    .offset(x: star.0, y: star.1)
            }

            // Launch pad (visible when not launched)
            if launchProgress < 0.3 {
                VStack(spacing: 2) {
                    Rectangle()
                        .fill(vm.mode.ringColor.opacity(0.6))
                        .frame(width: 60, height: 8)
                    HStack(spacing: 4) {
                        ForEach(0..<3) { _ in
                            Rectangle()
                                .fill(vm.mode.ringColor.opacity(0.4))
                                .frame(width: 6, height: 20)
                        }
                    }
                }
                .offset(y: 80)
                .opacity(1 - launchProgress / 0.3)
            }

            // Rocket
            ZStack {
                // Exhaust flames
                if vm.isActive {
                    ZStack {
                        ForEach(0..<3) { i in
                            Ellipse()
                                .fill(
                                    LinearGradient(
                                        colors: [vm.mode.flameCore, vm.mode.ringColor.opacity(0), .clear],
                                        startPoint: .top, endPoint: .bottom
                                    )
                                )
                                .frame(width: CGFloat(10 + i * 4), height: CGFloat(20 + i * 10))
                                .scaleEffect(exhaustScale)
                                .offset(x: CGFloat([-4, 0, 4][i]))
                        }
                    }
                    .offset(y: 42)
                }

                // Body
                RocketShape()
                    .fill(
                        LinearGradient(
                            colors: [vm.mode.flameCore, vm.mode.ringColor],
                            startPoint: .top, endPoint: .bottom
                        )
                    )
                    .frame(width: 40, height: 80)
                    .overlay(
                        // Window
                        Circle()
                            .fill(Color(hex: "#0ea5e9").opacity(0.8))
                            .frame(width: 14, height: 14)
                            .offset(y: -8)
                    )
                    .shadow(color: vm.mode.shadow, radius: 16)

                // Wings
                HStack(spacing: 24) {
                    WingShape(mirrored: false)
                        .fill(vm.mode.ringColor.opacity(0.7))
                        .frame(width: 20, height: 28)
                        .offset(y: 22)
                    WingShape(mirrored: true)
                        .fill(vm.mode.ringColor.opacity(0.7))
                        .frame(width: 20, height: 28)
                        .offset(y: 22)
                }
            }
            .offset(y: launched ? -60 - CGFloat(launchProgress * 80) : 20)
            .animation(.easeIn(duration: 0.8), value: launched)
        }
        .onAppear {
            starTwinkle = true
            withAnimation(.easeInOut(duration: 0.1).repeatForever(autoreverses: true)) {
                exhaustScale = 1.3
            }
        }
    }
}

private struct RocketShape: Shape {
    func path(in rect: CGRect) -> Path {
        var p = Path()
        p.move(to: CGPoint(x: rect.midX, y: rect.minY))
        p.addQuadCurve(to: CGPoint(x: rect.maxX, y: rect.maxY * 0.6),
                       control: CGPoint(x: rect.maxX + 5, y: rect.maxY * 0.3))
        p.addLine(to: CGPoint(x: rect.maxX, y: rect.maxY))
        p.addLine(to: CGPoint(x: rect.minX, y: rect.maxY))
        p.addLine(to: CGPoint(x: rect.minX, y: rect.maxY * 0.6))
        p.addQuadCurve(to: CGPoint(x: rect.midX, y: rect.minY),
                       control: CGPoint(x: rect.minX - 5, y: rect.maxY * 0.3))
        return p
    }
}

private struct WingShape: Shape {
    let mirrored: Bool
    func path(in rect: CGRect) -> Path {
        var p = Path()
        if mirrored {
            p.move(to: CGPoint(x: rect.minX, y: rect.minY))
            p.addLine(to: CGPoint(x: rect.maxX, y: rect.midY))
            p.addLine(to: CGPoint(x: rect.minX, y: rect.maxY))
        } else {
            p.move(to: CGPoint(x: rect.maxX, y: rect.minY))
            p.addLine(to: CGPoint(x: rect.minX, y: rect.midY))
            p.addLine(to: CGPoint(x: rect.maxX, y: rect.maxY))
        }
        p.closeSubpath()
        return p
    }
}
