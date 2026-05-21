import SwiftUI

struct RubikView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var bobOffset: CGFloat = 0
    @State private var rotY: Double = 0
    @State private var rotX: Double = 0

    private var solved: Bool { vm.progress > 0.9 }

    private let faceColors: [[Color]] = [
        // Top row, bottom row for each face (simplified 2x2 display)
        [.red, .blue, .white, .orange],    // Front
        [.green, .yellow, .orange, .white], // Right
        [.white, .red, .blue, .green],      // Top
    ]

    var body: some View {
        ZStack {
            // Glow when solved
            if solved {
                Circle()
                    .fill(vm.mode.glow1)
                    .frame(width: 160, height: 160)
                    .blur(radius: 30)
            }

            // 3D Rubik's cube using rotation3DEffect
            ZStack {
                // Front face
                RubikFace(colors: solved ? Array(repeating: vm.mode.ringColor, count: 9) : [.red,.red,.red,.white,.white,.white,.red,.white,.white])
                    .frame(width: 90, height: 90)
                    .rotation3DEffect(.degrees(rotX), axis: (x: 1, y: 0, z: 0))
                    .rotation3DEffect(.degrees(rotY), axis: (x: 0, y: 1, z: 0))

                // Right face
                RubikFace(colors: solved ? Array(repeating: vm.mode.particleColor, count: 9) : [.blue,.blue,.orange,.white,.blue,.orange,.white,.white,.orange])
                    .frame(width: 90, height: 90)
                    .rotation3DEffect(.degrees(rotX), axis: (x: 1, y: 0, z: 0))
                    .rotation3DEffect(.degrees(rotY + 90), axis: (x: 0, y: 1, z: 0))
                    .offset(x: 45)
                    .opacity(0.7)

                // Top face
                RubikFace(colors: solved ? Array(repeating: vm.mode.flameCore, count: 9) : [.white,.green,.white,.green,.yellow,.green,.white,.green,.white])
                    .frame(width: 90, height: 90)
                    .rotation3DEffect(.degrees(-90), axis: (x: 1, y: 0, z: 0))
                    .rotation3DEffect(.degrees(rotX), axis: (x: 0, y: 0, z: 1))
                    .offset(y: -45)
                    .opacity(0.65)
            }
            .offset(y: bobOffset)
            .shadow(
                color: solved ? vm.mode.ringColor.opacity(0.8) : .black.opacity(0.5),
                radius: solved ? 30 : 12,
                y: 8
            )
        }
        .onAppear {
            withAnimation(.easeInOut(duration: 4).repeatForever(autoreverses: true)) {
                bobOffset = -15
            }
            withAnimation(.linear(duration: 8).repeatForever(autoreverses: false)) {
                rotY = 360
            }
            withAnimation(.easeInOut(duration: 12).repeatForever(autoreverses: true)) {
                rotX = 20
            }
        }
    }
}

private struct RubikFace: View {
    let colors: [Color]

    var body: some View {
        ZStack {
            // Face background
            RoundedRectangle(cornerRadius: 6)
                .fill(Color(hex: "#18181b"))
                .overlay(RoundedRectangle(cornerRadius: 6).stroke(.white.opacity(0.1), lineWidth: 1))

            // 3x3 grid of cubies
            VStack(spacing: 3) {
                ForEach(0..<3) { row in
                    HStack(spacing: 3) {
                        ForEach(0..<3) { col in
                            let idx = row * 3 + col
                            RoundedRectangle(cornerRadius: 3)
                                .fill(colors[idx % colors.count])
                                .overlay(
                                    RoundedRectangle(cornerRadius: 3)
                                        .fill(LinearGradient(
                                            colors: [.white.opacity(0.3), .clear],
                                            startPoint: .topLeading, endPoint: .bottomTrailing
                                        ))
                                )
                        }
                    }
                }
            }
            .padding(6)
        }
    }
}
