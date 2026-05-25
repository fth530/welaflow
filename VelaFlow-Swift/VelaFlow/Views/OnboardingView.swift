import SwiftUI

struct OnboardingView: View {
    @Binding var isComplete: Bool
    @EnvironmentObject var lm: LocalizationManager
    @State private var page = 0

    var body: some View {
        ZStack {
            Color(hex: "#07070f").ignoresSafeArea()
            TabView(selection: $page) {
                OnboardingPage1().tag(0)
                OnboardingPage2().tag(1)
                OnboardingPage3().tag(2)
                OnboardingPage4(isComplete: $isComplete).tag(3)
            }
            .tabViewStyle(.page(indexDisplayMode: .never))
            .animation(.easeInOut, value: page)

            VStack {
                Spacer()
                HStack(spacing: 8) {
                    ForEach(0..<4, id: \.self) { i in
                        Capsule()
                            .fill(i == page ? Color(hex: "#f59e0b") : Color.white.opacity(0.15))
                            .frame(width: i == page ? 20 : 6, height: 6)
                            .animation(.spring(response: 0.4), value: page)
                    }
                }
                .padding(.bottom, 48)
            }
        }
        .preferredColorScheme(.dark)
    }
}

// MARK: - Page 1: Welcome

private struct OnboardingPage1: View {
    @EnvironmentObject var lm: LocalizationManager
    @State private var glowPulse = false
    @State private var appeared = false

    var body: some View {
        VStack(spacing: 0) {
            Spacer()

            ZStack {
                Circle()
                    .fill(Color(hex: "#f59e0b").opacity(glowPulse ? 0.12 : 0.06))
                    .frame(width: 200, height: 200)
                    .blur(radius: 40)
                    .scaleEffect(glowPulse ? 1.2 : 1.0)
                    .animation(.easeInOut(duration: 2.5).repeatForever(autoreverses: true), value: glowPulse)

                Circle()
                    .stroke(Color(hex: "#f59e0b").opacity(0.2), lineWidth: 1)
                    .frame(width: 130, height: 130)

                Circle()
                    .stroke(Color(hex: "#f59e0b").opacity(0.4), lineWidth: 1.5)
                    .frame(width: 96, height: 96)

                Image(systemName: "sparkles")
                    .font(.system(size: 44, weight: .ultraLight))
                    .foregroundColor(Color(hex: "#f59e0b"))
                    .shadow(color: Color(hex: "#f59e0b").opacity(0.8), radius: 16)
            }
            .padding(.bottom, 52)

            HStack(spacing: 0) {
                Text("Vela").font(.system(size: 42, design: .serif)).italic().foregroundColor(.white)
                Text("Flow").font(.system(size: 36, weight: .ultraLight)).foregroundColor(.white.opacity(0.4)).tracking(6)
            }
            .opacity(appeared ? 1 : 0)
            .offset(y: appeared ? 0 : 12)

            Text(lm.t("tagline"))
                .font(.system(size: 15, weight: .light))
                .foregroundColor(.white.opacity(0.4))
                .tracking(1)
                .padding(.top, 12)
                .opacity(appeared ? 1 : 0)
                .offset(y: appeared ? 0 : 8)

            Spacer()
            Spacer()
        }
        .padding(.horizontal, 40)
        .onAppear {
            glowPulse = true
            withAnimation(.easeOut(duration: 0.8).delay(0.2)) { appeared = true }
        }
    }
}

// MARK: - Page 2: Pomodoro

private struct OnboardingPage2: View {
    @EnvironmentObject var lm: LocalizationManager
    @State private var progress: Double = 0
    @State private var appeared = false
    private let total = 4

    var body: some View {
        VStack(spacing: 0) {
            Spacer()

            ZStack {
                Circle()
                    .stroke(Color.white.opacity(0.06), lineWidth: 10)
                    .frame(width: 140, height: 140)

                Circle()
                    .trim(from: 0, to: progress)
                    .stroke(
                        AngularGradient(
                            colors: [Color(hex: "#f59e0b"), Color(hex: "#ea580c"), Color(hex: "#f59e0b")],
                            center: .center
                        ),
                        style: StrokeStyle(lineWidth: 10, lineCap: .round)
                    )
                    .frame(width: 140, height: 140)
                    .rotationEffect(.degrees(-90))
                    .shadow(color: Color(hex: "#f59e0b").opacity(0.5), radius: 8)
                    .animation(.easeInOut(duration: 1.8).delay(0.3), value: progress)

                VStack(spacing: 4) {
                    Text("25:00")
                        .font(.system(size: 28, weight: .thin, design: .monospaced))
                        .foregroundColor(.white)
                    Text(lm.t("focus_label").uppercased())
                        .font(.system(size: 10, weight: .medium))
                        .foregroundColor(Color(hex: "#f59e0b").opacity(0.8))
                        .tracking(2)
                }
            }
            .padding(.bottom, 48)

            VStack(spacing: 12) {
                Text(lm.t("pomodoro_title"))
                    .font(.system(size: 24, weight: .semibold))
                    .foregroundColor(.white)

                Text(lm.t("pomodoro_desc"))
                    .font(.system(size: 15, weight: .light))
                    .foregroundColor(.white.opacity(0.5))
                    .multilineTextAlignment(.center)
                    .lineSpacing(4)
            }
            .opacity(appeared ? 1 : 0)
            .offset(y: appeared ? 0 : 12)

            Spacer()

            HStack(spacing: 20) {
                ForEach(0..<total, id: \.self) { i in
                    VStack(spacing: 6) {
                        Circle()
                            .fill(i < Int(progress * 4) ? Color(hex: "#f59e0b") : Color.white.opacity(0.1))
                            .frame(width: 10, height: 10)
                            .shadow(color: i < Int(progress * 4) ? Color(hex: "#f59e0b").opacity(0.8) : .clear, radius: 4)
                            .animation(.spring(response: 0.3).delay(Double(i) * 0.15), value: progress)
                        Text(i == 3 ? lm.t("long_break_label") : lm.t("focus_label"))
                            .font(.system(size: 9))
                            .foregroundColor(.white.opacity(0.3))
                            .multilineTextAlignment(.center)
                    }
                }
            }
            .padding(.bottom, 80)
        }
        .padding(.horizontal, 40)
        .onAppear {
            progress = 0.72
            withAnimation(.easeOut(duration: 0.6).delay(0.1)) { appeared = true }
        }
    }
}

// MARK: - Page 3: Themes & Tasks

private struct OnboardingPage3: View {
    @EnvironmentObject var lm: LocalizationManager
    @State private var appeared = false
    @State private var activeTheme = 0

    var body: some View {
        let themes: [(icon: String, nameKey: String, color: String)] = [
            ("flame.fill",   "theme_candle",    "#f59e0b"),
            ("hourglass",    "theme_hourglass", "#06b6d4"),
            ("cube.fill",    "theme_rubik",     "#a855f7"),
            ("water.waves",  "theme_zen",       "#10b981"),
            ("sparkles",     "theme_aurora",    "#ec4899"),
        ]

        return VStack(spacing: 0) {
            Spacer()

            VStack(spacing: 6) {
                Text(lm.t("themes_title"))
                    .font(.system(size: 24, weight: .semibold))
                    .foregroundColor(.white)
                Text(lm.t("themes_desc"))
                    .font(.system(size: 15, weight: .light))
                    .foregroundColor(.white.opacity(0.5))
                    .multilineTextAlignment(.center)
                    .lineSpacing(4)
            }
            .opacity(appeared ? 1 : 0)
            .padding(.bottom, 40)

            HStack(spacing: 10) {
                ForEach(Array(themes.enumerated()), id: \.offset) { i, theme in
                    Button { withAnimation(.spring(response: 0.3)) { activeTheme = i } } label: {
                        VStack(spacing: 8) {
                            Image(systemName: theme.icon)
                                .font(.system(size: activeTheme == i ? 22 : 18, weight: .light))
                                .foregroundColor(activeTheme == i ? Color(hex: theme.color) : .white.opacity(0.3))
                                .frame(width: 48, height: 48)
                                .background(activeTheme == i ? Color(hex: theme.color).opacity(0.12) : Color.white.opacity(0.04))
                                .clipShape(RoundedRectangle(cornerRadius: 14))
                                .overlay(RoundedRectangle(cornerRadius: 14).stroke(
                                    activeTheme == i ? Color(hex: theme.color).opacity(0.4) : Color.white.opacity(0.07)
                                ))
                                .shadow(color: activeTheme == i ? Color(hex: theme.color).opacity(0.4) : .clear, radius: 8)
                            Text(lm.t(theme.nameKey))
                                .font(.system(size: 8, weight: .medium))
                                .foregroundColor(activeTheme == i ? Color(hex: theme.color).opacity(0.9) : .white.opacity(0.2))
                                .multilineTextAlignment(.center)
                                .lineLimit(2)
                                .frame(width: 52)
                        }
                    }
                    .buttonStyle(PlainButtonStyle())
                    .animation(.spring(response: 0.3), value: activeTheme)
                }
            }
            .padding(.bottom, 40)

            // Task card
            VStack(spacing: 0) {
                HStack(spacing: 10) {
                    ZStack {
                        Circle().stroke(Color(hex: "#f59e0b").opacity(0.5), lineWidth: 1.5).frame(width: 22, height: 22)
                        Circle().fill(Color(hex: "#f59e0b").opacity(0.15)).frame(width: 22, height: 22)
                        Image(systemName: "checkmark").font(.system(size: 9, weight: .bold)).foregroundColor(.white)
                    }
                    VStack(alignment: .leading, spacing: 4) {
                        Text(lm.t("example_task1"))
                            .font(.system(size: 13))
                            .foregroundColor(.white.opacity(0.85))
                            .strikethrough()
                        HStack(spacing: 3) {
                            ForEach(0..<4, id: \.self) { i in
                                Circle()
                                    .fill(i < 4 ? Color(hex: "#f59e0b") : Color.white.opacity(0.15))
                                    .frame(width: 6, height: 6)
                            }
                            Text("4/4").font(.system(size: 9)).foregroundColor(.white.opacity(0.3)).padding(.leading, 2)
                        }
                    }
                    Spacer()
                }
                .padding(14)

                Divider().background(Color.white.opacity(0.05))

                HStack(spacing: 10) {
                    Circle().stroke(Color.white.opacity(0.2), lineWidth: 1.5).frame(width: 22, height: 22)
                    VStack(alignment: .leading, spacing: 4) {
                        Text(lm.t("example_task2"))
                            .font(.system(size: 13))
                            .foregroundColor(.white.opacity(0.85))
                        HStack(spacing: 3) {
                            ForEach(0..<3, id: \.self) { i in
                                Circle()
                                    .fill(i < 1 ? Color(hex: "#f59e0b") : Color.white.opacity(0.15))
                                    .frame(width: 6, height: 6)
                            }
                            Text("1/3").font(.system(size: 9)).foregroundColor(.white.opacity(0.3)).padding(.leading, 2)
                        }
                    }
                    Spacer()
                    Image(systemName: "play.fill").font(.system(size: 11)).foregroundColor(Color(hex: "#f59e0b"))
                }
                .padding(14)
            }
            .background(Color.white.opacity(0.04))
            .clipShape(RoundedRectangle(cornerRadius: 18))
            .overlay(RoundedRectangle(cornerRadius: 18).stroke(Color.white.opacity(0.07)))
            .opacity(appeared ? 1 : 0)

            Spacer()
            Spacer()
        }
        .padding(.horizontal, 28)
        .onAppear {
            withAnimation(.easeOut(duration: 0.6).delay(0.1)) { appeared = true }
        }
    }
}

// MARK: - Page 4: Get Started

private struct OnboardingPage4: View {
    @Binding var isComplete: Bool
    @EnvironmentObject var lm: LocalizationManager
    @State private var appeared = false
    @State private var buttonPressed = false

    var body: some View {
        VStack(spacing: 0) {
            Spacer()

            ZStack {
                ForEach(0..<3, id: \.self) { i in
                    Circle()
                        .stroke(Color(hex: "#f59e0b").opacity(0.06 - Double(i) * 0.015), lineWidth: 1)
                        .frame(width: CGFloat(110 + i * 44), height: CGFloat(110 + i * 44))
                        .scaleEffect(appeared ? 1 : 0.7)
                        .animation(.spring(response: 0.8).delay(Double(i) * 0.1), value: appeared)
                }
                Circle()
                    .fill(
                        RadialGradient(
                            colors: [Color(hex: "#f59e0b").opacity(0.25), Color(hex: "#ea580c").opacity(0.08)],
                            center: .center, startRadius: 0, endRadius: 55
                        )
                    )
                    .frame(width: 110, height: 110)
                    .shadow(color: Color(hex: "#f59e0b").opacity(0.3), radius: 24)
                Image(systemName: "play.fill")
                    .font(.system(size: 36, weight: .medium))
                    .foregroundColor(.white)
                    .offset(x: 3)
                    .shadow(color: Color(hex: "#f59e0b").opacity(0.6), radius: 12)
            }
            .scaleEffect(appeared ? 1 : 0.8)
            .animation(.spring(response: 0.7).delay(0.1), value: appeared)
            .padding(.bottom, 52)

            VStack(spacing: 12) {
                Text(lm.t("ready_title"))
                    .font(.system(size: 28, weight: .semibold))
                    .foregroundColor(.white)
                Text(lm.t("ready_desc"))
                    .font(.system(size: 15, weight: .light))
                    .foregroundColor(.white.opacity(0.45))
                    .multilineTextAlignment(.center)
                    .lineSpacing(4)
            }
            .opacity(appeared ? 1 : 0)
            .offset(y: appeared ? 0 : 10)

            Spacer()

            Button {
                withAnimation(.spring(response: 0.3)) { buttonPressed = true }
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.15) {
                    isComplete = true
                }
            } label: {
                HStack(spacing: 10) {
                    Text(lm.t("start_cta"))
                        .font(.system(size: 16, weight: .semibold))
                        .foregroundColor(.black)
                    Image(systemName: "arrow.right")
                        .font(.system(size: 14, weight: .semibold))
                        .foregroundColor(.black.opacity(0.7))
                }
                .frame(maxWidth: .infinity)
                .frame(height: 56)
                .background(
                    LinearGradient(
                        colors: [Color(hex: "#fbbf24"), Color(hex: "#f59e0b")],
                        startPoint: .topLeading, endPoint: .bottomTrailing
                    )
                )
                .clipShape(RoundedRectangle(cornerRadius: 18))
                .shadow(color: Color(hex: "#f59e0b").opacity(0.4), radius: 16, y: 6)
                .scaleEffect(buttonPressed ? 0.97 : 1)
            }
            .padding(.horizontal, 28)
            .padding(.bottom, 60)
            .opacity(appeared ? 1 : 0)
            .offset(y: appeared ? 0 : 16)
        }
        .onAppear {
            withAnimation(.easeOut(duration: 0.6).delay(0.2)) { appeared = true }
        }
    }
}
