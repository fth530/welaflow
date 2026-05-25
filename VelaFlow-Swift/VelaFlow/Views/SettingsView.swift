import SwiftUI

struct SettingsView: View {
    @EnvironmentObject var vm: TimerViewModel
    @EnvironmentObject var lm: LocalizationManager

    var body: some View {
        ZStack {
            Color(hex: "#050505").opacity(0.92)
                .background(.ultraThinMaterial)
                .ignoresSafeArea()

            VStack(spacing: 0) {
                HStack {
                    Text(lm.t("settings"))
                        .font(.system(size: 30, weight: .light))
                        .tracking(6)
                        .foregroundColor(.white)
                    Spacer()
                    Button { vm.isSettingsOpen = false } label: {
                        Image(systemName: "xmark")
                            .font(.system(size: 18))
                            .foregroundColor(.white.opacity(0.7))
                            .padding(12)
                            .background(.white.opacity(0.06))
                            .clipShape(Circle())
                    }
                }
                .padding(.horizontal, 28)
                .padding(.top, 60)
                .padding(.bottom, 24)

                ScrollView(showsIndicators: false) {
                    VStack(spacing: 24) {

                        // Language picker
                        VStack(alignment: .leading, spacing: 12) {
                            Text(lm.t("language").uppercased())
                                .font(.system(size: 10, weight: .bold))
                                .tracking(4)
                                .foregroundColor(.white.opacity(0.4))
                                .frame(maxWidth: .infinity, alignment: .leading)

                            let cols = Array(repeating: GridItem(.flexible(), spacing: 8), count: 4)
                            LazyVGrid(columns: cols, spacing: 8) {
                                ForEach(LocalizationManager.supportedLocales, id: \.self) { l in
                                    Button { lm.setLocale(l) } label: {
                                        VStack(spacing: 4) {
                                            Text(LocalizationManager.localeFlags[l] ?? "")
                                                .font(.system(size: 20))
                                            Text(LocalizationManager.localeNames[l] ?? l)
                                                .font(.system(size: 9, weight: .medium))
                                                .lineLimit(1)
                                        }
                                        .frame(maxWidth: .infinity)
                                        .padding(.vertical, 10)
                                        .background(lm.locale == l ? Color(hex: "#f59e0b").opacity(0.1) : Color.white.opacity(0.02))
                                        .clipShape(RoundedRectangle(cornerRadius: 14, style: .continuous))
                                        .overlay(
                                            RoundedRectangle(cornerRadius: 14, style: .continuous)
                                                .stroke(lm.locale == l ? Color(hex: "#f59e0b").opacity(0.4) : Color.white.opacity(0.06))
                                        )
                                        .foregroundColor(lm.locale == l ? Color(hex: "#f59e0b") : .white.opacity(0.4))
                                    }
                                    .buttonStyle(PlainButtonStyle())
                                }
                            }
                        }

                        // Durations
                        VStack(alignment: .leading, spacing: 12) {
                            Text(lm.t("durations").uppercased())
                                .font(.system(size: 10, weight: .bold))
                                .tracking(4)
                                .foregroundColor(.white.opacity(0.4))
                                .frame(maxWidth: .infinity, alignment: .leading)

                            VStack(spacing: 12) {
                                ForEach(TimerMode.allCases) { mode in
                                    DurationCard(mode: mode)
                                }
                            }
                        }
                    }
                    .padding(.horizontal, 24)
                    .padding(.bottom, 100)
                }
            }

            VStack {
                Spacer()
                Button { vm.isSettingsOpen = false } label: {
                    Text(lm.t("close"))
                        .font(.system(size: 16, weight: .medium))
                        .tracking(4)
                        .foregroundColor(.white)
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 18)
                        .background(.white.opacity(0.1))
                        .clipShape(Capsule())
                        .overlay(Capsule().stroke(.white.opacity(0.2)))
                }
                .padding(.horizontal, 28)
                .padding(.bottom, 40)
            }
        }
    }
}

private struct DurationCard: View {
    @EnvironmentObject var vm: TimerViewModel
    @EnvironmentObject var lm: LocalizationManager
    let mode: TimerMode
    @State private var sliderValue: Double = 0

    var body: some View {
        VStack(spacing: 12) {
            HStack {
                HStack(spacing: 10) {
                    Image(systemName: mode.config.sfSymbol)
                        .font(.system(size: 16))
                        .foregroundColor(.white)
                        .padding(8)
                        .background(mode.config.glow1)
                        .clipShape(RoundedRectangle(cornerRadius: 10, style: .continuous))
                    Text(lm.t("mode_\(mode.rawValue)"))
                        .font(.system(size: 15, weight: .medium))
                        .foregroundColor(.white.opacity(0.9))
                }
                Spacer()
                Text("\(vm.durations[mode] ?? mode.defaultMinutes) \(lm.t("unit_min"))")
                    .font(.system(size: 20, weight: .light))
                    .monospacedDigit()
                    .foregroundColor(mode.config.ringColor)
            }
            Slider(value: $sliderValue, in: 1...120, step: 1)
                .tint(mode.config.ringColor)
                .onChange(of: sliderValue) { _, v in
                    vm.setDuration(mode, minutes: Int(v))
                }
        }
        .padding(20)
        .background(.white.opacity(0.03))
        .clipShape(RoundedRectangle(cornerRadius: 20, style: .continuous))
        .overlay(RoundedRectangle(cornerRadius: 20, style: .continuous).stroke(.white.opacity(0.06)))
        .onAppear { sliderValue = Double(vm.durations[mode] ?? mode.defaultMinutes) }
        .onChange(of: vm.durations[mode]) { _, newVal in
            guard let v = newVal else { return }
            sliderValue = Double(v)
        }
    }
}
