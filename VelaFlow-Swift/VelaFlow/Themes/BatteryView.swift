import SwiftUI

struct BatteryView: View {
    @EnvironmentObject var vm: TimerViewModel
    @State private var boltPulse: Bool = false

    private var charge: Double { 1 - vm.progress }

    private var chargeColor: Color {
        if charge < 0.2 { return Color(hex: "#ef4444") }
        if charge < 0.5 { return Color(hex: "#f59e0b") }
        return vm.mode.ringColor
    }

    var body: some View {
        VStack(spacing: 16) {
            ZStack {
                // Battery outline
                ZStack(alignment: .bottom) {
                    // Body
                    RoundedRectangle(cornerRadius: 12, style: .continuous)
                        .stroke(.white.opacity(0.2), lineWidth: 2)
                        .frame(width: 100, height: 200)

                    // Terminal cap
                    RoundedRectangle(cornerRadius: 5, style: .continuous)
                        .fill(.white.opacity(0.3))
                        .frame(width: 40, height: 12)
                        .offset(y: 208)

                    // Fill
                    RoundedRectangle(cornerRadius: 8, style: .continuous)
                        .fill(
                            LinearGradient(
                                colors: [chargeColor, chargeColor.opacity(0.6)],
                                startPoint: .top, endPoint: .bottom
                            )
                        )
                        .frame(width: 88, height: max(4, 188 * CGFloat(charge)))
                        .shadow(color: chargeColor.opacity(0.5), radius: 8)

                    // Cell lines
                    VStack(spacing: 36) {
                        ForEach(0..<4) { _ in
                            Rectangle()
                                .fill(.white.opacity(0.08))
                                .frame(width: 90, height: 1)
                        }
                    }
                    .frame(height: 144)
                    .offset(y: -28)
                }

                // Lightning bolt when charging
                if vm.isActive {
                    Image(systemName: "bolt.fill")
                        .font(.system(size: 32, weight: .bold))
                        .foregroundColor(.white)
                        .shadow(color: chargeColor, radius: 12)
                        .scaleEffect(boltPulse ? 1.1 : 0.9)
                        .opacity(boltPulse ? 1.0 : 0.6)
                }
            }

            // Percentage text
            Text("\(Int(charge * 100))%")
                .font(.system(size: 28, weight: .ultraLight))
                .monospacedDigit()
                .foregroundColor(chargeColor)
                .shadow(color: chargeColor.opacity(0.5), radius: 8)
        }
        .onAppear {
            withAnimation(.easeInOut(duration: 1.2).repeatForever(autoreverses: true)) {
                boltPulse = true
            }
        }
    }
}
