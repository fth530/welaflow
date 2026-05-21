import SwiftUI

struct VinylView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var rotation: Double = 0
    @State private var noteOffsets: [CGFloat] = [100, 100, 100]
    @State private var noteOpacities: [Double] = [0, 0, 0]

    var body: some View {
        ZStack {
            // Record
            ZStack {
                // Base black
                Circle()
                    .fill(Color(hex: "#0a0a0a"))
                    .frame(width: 190, height: 190)
                    .shadow(color: vm.mode.shadow, radius: 20)

                // Grooves
                ForEach([0.42, 0.50, 0.58, 0.66, 0.74, 0.82], id: \.self) { r in
                    Circle()
                        .stroke(vm.mode.ringColor.opacity(0.12), lineWidth: 0.5)
                        .frame(width: 190 * r, height: 190 * r)
                }

                // Label
                Circle()
                    .fill(
                        RadialGradient(
                            colors: [vm.mode.ringColor, vm.mode.particleColor.opacity(0.6)],
                            center: .center, startRadius: 0, endRadius: 38
                        )
                    )
                    .frame(width: 76, height: 76)

                // Center hole
                Circle()
                    .fill(Color(hex: "#050505"))
                    .frame(width: 10, height: 10)

                // Label text
                Text("VELA")
                    .font(.system(size: 9, weight: .bold))
                    .tracking(3)
                    .foregroundColor(.black.opacity(0.6))
                    .offset(y: -12)
                Text("FLOW")
                    .font(.system(size: 7, weight: .medium))
                    .tracking(3)
                    .foregroundColor(.black.opacity(0.4))
                    .offset(y: 6)
            }
            .rotationEffect(.degrees(rotation))
            .animation(
                vm.isActive
                    ? .linear(duration: 2).repeatForever(autoreverses: false)
                    : .default,
                value: vm.isActive
            )

            // Tonearm
            TonearmShape()
                .stroke(Color(hex: "#a1a1aa"), style: StrokeStyle(lineWidth: 1.5, lineCap: .round))
                .frame(width: 80, height: 120)
                .offset(x: 80, y: -50)

            // Floating music notes
            ForEach(0..<3, id: \.self) { i in
                Text(["♩", "♪", "♫"][i])
                    .font(.system(size: [16, 20, 16][i]))
                    .foregroundColor(vm.mode.flameCore)
                    .shadow(color: vm.mode.ringColor, radius: 4)
                    .offset(x: [-30, 0, 30][i], y: noteOffsets[i])
                    .opacity(noteOpacities[i])
            }
        }
        .onAppear {
            if vm.isActive { rotation = 360 }
            animateNotes()
        }
        .onChange(of: vm.isActive) { _, active in
            if active { withAnimation(.linear(duration: 2).repeatForever(autoreverses: false)) { rotation += 360 } }
        }
    }

    private func animateNotes() {
        let delays: [Double] = [0, 1.5, 0.7]
        for i in 0..<3 {
            DispatchQueue.main.asyncAfter(deadline: .now() + delays[i]) {
                guard vm.isActive else { return }
                withAnimation(.easeOut(duration: 3).repeatForever(autoreverses: false)) {
                    noteOffsets[i] = -100
                    noteOpacities[i] = 0
                }
                noteOpacities[i] = 1
            }
        }
    }
}

private struct TonearmShape: Shape {
    func path(in rect: CGRect) -> Path {
        var p = Path()
        p.move(to: CGPoint(x: rect.maxX, y: rect.minY))
        p.addQuadCurve(
            to: CGPoint(x: rect.minX, y: rect.maxY),
            control: CGPoint(x: rect.maxX * 0.3, y: rect.midY)
        )
        return p
    }
}
