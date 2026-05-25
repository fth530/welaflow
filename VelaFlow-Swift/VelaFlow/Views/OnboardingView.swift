import SwiftUI

struct OnboardingView: View {
    @Binding var isComplete: Bool
    @EnvironmentObject var lm: LocalizationManager
    @State private var page = 0

    var body: some View {
        ZStack {
            Color(hex: "#07070f").ignoresSafeArea()

            TabView(selection: $page) {
                OnboardingPage1(isActive: page == 0).tag(0)
                OnboardingPage2(isActive: page == 1).tag(1)
                OnboardingPage3(isActive: page == 2).tag(2)
                OnboardingPage4(isComplete: $isComplete, isActive: page == 3).tag(3)
            }
            .tabViewStyle(.page(indexDisplayMode: .never))

            VStack {
                Spacer()
                HStack(spacing: 8) {
                    ForEach(0..<4, id: \.self) { i in
                        Capsule()
                            .fill(i == page
                                  ? Color(hex: "#f59e0b")
                                  : i < page
                                    ? Color(hex: "#f59e0b").opacity(0.35)
                                    : Color.white.opacity(0.15))
                            .frame(width: i == page ? 20 : 6, height: 6)
                            .animation(.spring(response: 0.4), value: page)
                            .onTapGesture { if i < page { page = i } }
                    }
                }
                .padding(.bottom, 48)
            }
        }
        .preferredColorScheme(.dark)
    }
}

// MARK: - Page 1: Welcome — typewriter tagline + floating particles

private struct OnboardingPage1: View {
    @EnvironmentObject var lm: LocalizationManager
    let isActive: Bool

    @State private var glowPulse = false
    @State private var appeared = false
    @State private var charIdx = 0
    @State private var showCursor = true

    private var tagline: String { lm.t("tagline") }

    var body: some View {
        VStack(spacing: 0) {
            Spacer()

            // Icon area
            ZStack {
                // Ambient glow
                Circle()
                    .fill(Color(hex: "#f59e0b").opacity(glowPulse ? 0.14 : 0.07))
                    .frame(width: 200, height: 200)
                    .blur(radius: 42)
                    .scaleEffect(glowPulse ? 1.18 : 1.0)
                    .animation(.easeInOut(duration: 2.8).repeatForever(autoreverses: true), value: glowPulse)

                // Floating sparkle particles
                ForEach(floatParticles, id: \.id) { p in
                    Circle()
                        .fill(Color(hex: "#f59e0b"))
                        .frame(width: p.size, height: p.size)
                        .shadow(color: Color(hex: "#f59e0b").opacity(0.7), radius: p.size)
                        .offset(x: p.dx, y: p.dy)
                        .opacity(appeared ? 0.55 : 0)
                        .animation(
                            .easeInOut(duration: p.dur).repeatForever(autoreverses: true).delay(p.del),
                            value: glowPulse
                        )
                }

                // Rings
                Circle()
                    .stroke(Color(hex: "#f59e0b").opacity(0.18), lineWidth: 1)
                    .frame(width: 128, height: 128)
                    .scaleEffect(glowPulse ? 1.02 : 1.0)
                    .animation(.easeInOut(duration: 3.5).repeatForever(autoreverses: true).delay(0.5), value: glowPulse)

                Circle()
                    .stroke(Color(hex: "#f59e0b").opacity(0.38), lineWidth: 1.5)
                    .frame(width: 96, height: 96)

                // Slowly rotating sparkle
                Image(systemName: "sparkles")
                    .font(.system(size: 44, weight: .ultraLight))
                    .foregroundColor(Color(hex: "#f59e0b"))
                    .shadow(color: Color(hex: "#f59e0b").opacity(0.8), radius: 16)
                    .rotationEffect(.degrees(glowPulse ? 360 : 0))
                    .animation(.linear(duration: 14).repeatForever(autoreverses: false), value: glowPulse)
            }
            .frame(width: 220, height: 220)
            .padding(.bottom, 52)

            // Logo with stagger
            HStack(spacing: 0) {
                Text("Vela")
                    .font(.system(size: 42, design: .serif)).italic().foregroundColor(.white)
                    .opacity(appeared ? 1 : 0)
                    .offset(y: appeared ? 0 : 10)
                    .animation(.easeOut(duration: 0.55).delay(0.1), value: appeared)
                Text("Flow")
                    .font(.system(size: 36, weight: .ultraLight)).foregroundColor(.white.opacity(0.4)).tracking(6)
                    .opacity(appeared ? 1 : 0)
                    .offset(y: appeared ? 0 : 10)
                    .animation(.easeOut(duration: 0.55).delay(0.28), value: appeared)
            }

            // Typewriter tagline
            HStack(spacing: 0) {
                Text(String(tagline.prefix(charIdx)))
                    .font(.system(size: 15, weight: .light))
                    .foregroundColor(.white.opacity(0.4))
                    .tracking(1)
                if charIdx < tagline.count {
                    Text("|")
                        .font(.system(size: 15, weight: .light))
                        .foregroundColor(.white.opacity(0.4))
                        .opacity(showCursor ? 1 : 0)
                        .animation(.easeInOut(duration: 0.4).repeatForever(autoreverses: true), value: showCursor)
                }
            }
            .frame(height: 24)
            .padding(.top, 10)
            .opacity(appeared ? 1 : 0)

            Spacer()
            Spacer()
        }
        .padding(.horizontal, 40)
        .onAppear {
            glowPulse = true
            showCursor = false // triggers cursor blink animation
        }
        .onChange(of: isActive) { _, active in
            if active {
                appeared = false
                charIdx = 0
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.08) {
                    withAnimation(.easeOut(duration: 0.7)) { appeared = true }
                }
                scheduleTypewriter()
            } else {
                appeared = false
                charIdx = 0
            }
        }
        .onAppear {
            if isActive {
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.08) {
                    withAnimation(.easeOut(duration: 0.7)) { appeared = true }
                }
                scheduleTypewriter()
            }
        }
    }

    private func scheduleTypewriter() {
        let count = tagline.count
        for i in 0..<count {
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.7 + Double(i) * 0.055) {
                charIdx = min(i + 1, count)
            }
        }
    }

    private var floatParticles: [(id: Int, dx: CGFloat, dy: CGFloat, size: CGFloat, dur: Double, del: Double)] {
        [(0, 68, -38, 3, 2.8, 0), (1, -72, -24, 2, 3.2, 0.6),
         (2, 55,  62, 2.5, 2.5, 1.1), (3, -58, 50, 2, 3.5, 0.3),
         (4, 80,  10, 1.5, 2.2, 1.8), (5, -40, -65, 3, 3.8, 0.9)]
    }
}

// MARK: - Page 2: Pomodoro — ring re-animates + timer countdown

private struct OnboardingPage2: View {
    @EnvironmentObject var lm: LocalizationManager
    let isActive: Bool

    @State private var progress: Double = 0
    @State private var appeared = false
    @State private var dotActive = 0
    @State private var timeStr = "25:00"
    @State private var tickKey = UUID()

    var body: some View {
        VStack(spacing: 0) {
            Spacer()

            // Ring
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
                    // Breathing effect after fill
                    .scaleEffect(progress > 0.5 ? 1.025 : 1.0)
                    .animation(.easeInOut(duration: 3.5).repeatForever(autoreverses: true).delay(2.2), value: progress)

                VStack(spacing: 4) {
                    Text(timeStr)
                        .font(.system(size: 28, weight: .thin, design: .monospaced))
                        .foregroundColor(.white)
                        .id(tickKey)
                        .transition(.asymmetric(
                            insertion: .opacity.combined(with: .offset(y: -4)),
                            removal: .opacity
                        ))
                    Text(lm.t("focus_label").uppercased())
                        .font(.system(size: 10, weight: .medium))
                        .foregroundColor(Color(hex: "#f59e0b").opacity(0.8))
                        .tracking(2)
                }
            }
            .padding(.bottom, 48)
            .opacity(appeared ? 1 : 0)
            .offset(y: appeared ? 0 : 14)
            .animation(.easeOut(duration: 0.5), value: appeared)

            VStack(spacing: 12) {
                Text(lm.t("pomodoro_title"))
                    .font(.system(size: 24, weight: .semibold)).foregroundColor(.white)
                Text(lm.t("pomodoro_desc"))
                    .font(.system(size: 15, weight: .light)).foregroundColor(.white.opacity(0.5))
                    .multilineTextAlignment(.center).lineSpacing(4)
            }
            .opacity(appeared ? 1 : 0)
            .offset(y: appeared ? 0 : 12)
            .animation(.easeOut(duration: 0.5).delay(0.1), value: appeared)

            Spacer()

            // Sequentially lit cycle dots
            HStack(spacing: 20) {
                ForEach(0..<4, id: \.self) { i in
                    VStack(spacing: 6) {
                        Circle()
                            .fill(i < dotActive ? Color(hex: "#f59e0b") : Color.white.opacity(0.1))
                            .frame(width: 10, height: 10)
                            .shadow(color: i < dotActive ? Color(hex: "#f59e0b").opacity(0.8) : .clear, radius: 4)
                            .scaleEffect(i == dotActive - 1 ? 1.35 : 1.0)
                            .animation(.spring(response: 0.3, dampingFraction: 0.5), value: dotActive)
                        Text(i == 3 ? lm.t("long_break_label") : lm.t("focus_label"))
                            .font(.system(size: 9)).foregroundColor(.white.opacity(0.3))
                            .multilineTextAlignment(.center)
                    }
                }
            }
            .padding(.bottom, 80)
            .opacity(appeared ? 1 : 0)
            .animation(.easeOut(duration: 0.5).delay(0.2), value: appeared)
        }
        .padding(.horizontal, 40)
        .onChange(of: isActive) { _, active in
            if active { startSequence() } else { reset() }
        }
        .onAppear { if isActive { startSequence() } }
    }

    private func reset() {
        appeared = false; progress = 0; dotActive = 0; timeStr = "25:00"
    }

    private func startSequence() {
        reset()
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.08) { appeared = true }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.2)  { progress = 0.72 }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.38) { dotActive = 1 }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.68) { dotActive = 2 }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.98) { dotActive = 3 }
        DispatchQueue.main.asyncAfter(deadline: .now() + 2.4)  { updateTime("24:59") }
        DispatchQueue.main.asyncAfter(deadline: .now() + 2.9)  { updateTime("24:58") }
        DispatchQueue.main.asyncAfter(deadline: .now() + 3.4)  { updateTime("24:57") }
    }

    private func updateTime(_ str: String) {
        withAnimation(.easeOut(duration: 0.25)) {
            timeStr = str
            tickKey = UUID()
        }
    }
}

// MARK: - Page 3: Themes — dynamic accent color

private struct OnboardingPage3: View {
    @EnvironmentObject var lm: LocalizationManager
    let isActive: Bool

    @State private var appeared = false
    @State private var activeTheme = 0

    private var themes: [(icon: String, nameKey: String, color: String)] {[
        ("flame.fill",  "theme_candle",    "#f59e0b"),
        ("hourglass",   "theme_hourglass", "#06b6d4"),
        ("snowflake",   "theme_icecube",   "#a855f7"),
        ("leaf.fill",   "theme_tree",      "#22c55e"),
        ("sparkles",    "theme_aurora",    "#ec4899"),
    ]}

    private var accentColor: Color { Color(hex: themes[activeTheme].color) }
    private var accentHex: String { themes[activeTheme].color }

    var body: some View {
        ZStack {
            // Dynamic background tint
            RadialGradient(
                colors: [accentColor.opacity(0.12), .clear],
                center: .top, startRadius: 0, endRadius: 280
            )
            .ignoresSafeArea()
            .animation(.easeInOut(duration: 0.55), value: activeTheme)

            VStack(spacing: 0) {
                Spacer()

                VStack(spacing: 6) {
                    Text(lm.t("themes_title"))
                        .font(.system(size: 24, weight: .semibold)).foregroundColor(.white)
                    Text(lm.t("themes_desc"))
                        .font(.system(size: 15, weight: .light)).foregroundColor(.white.opacity(0.5))
                        .multilineTextAlignment(.center).lineSpacing(4)
                }
                .opacity(appeared ? 1 : 0)
                .offset(y: appeared ? 0 : 12)
                .padding(.bottom, 40)

                // Theme picker with spring scale
                HStack(spacing: 10) {
                    ForEach(Array(themes.enumerated()), id: \.offset) { i, theme in
                        Button {
                            withAnimation(.spring(response: 0.28, dampingFraction: 0.55)) { activeTheme = i }
                        } label: {
                            VStack(spacing: 8) {
                                Image(systemName: theme.icon)
                                    .font(.system(size: activeTheme == i ? 22 : 18, weight: .light))
                                    .foregroundColor(activeTheme == i ? Color(hex: theme.color) : .white.opacity(0.3))
                                    .frame(width: 48, height: 48)
                                    .background(activeTheme == i ? Color(hex: theme.color).opacity(0.14) : Color.white.opacity(0.04))
                                    .clipShape(RoundedRectangle(cornerRadius: 14))
                                    .overlay(RoundedRectangle(cornerRadius: 14).stroke(
                                        activeTheme == i ? Color(hex: theme.color).opacity(0.5) : Color.white.opacity(0.07)
                                    ))
                                    .shadow(color: activeTheme == i ? Color(hex: theme.color).opacity(0.45) : .clear, radius: 10)
                                    .scaleEffect(activeTheme == i ? 1.12 : 1.0)
                                    .animation(.spring(response: 0.28, dampingFraction: 0.55), value: activeTheme)
                                Text(lm.t(theme.nameKey))
                                    .font(.system(size: 8, weight: .medium))
                                    .foregroundColor(activeTheme == i ? Color(hex: theme.color).opacity(0.9) : .white.opacity(0.2))
                                    .multilineTextAlignment(.center)
                                    .lineLimit(2)
                                    .frame(width: 52)
                                    .animation(.easeInOut(duration: 0.3), value: activeTheme)
                            }
                        }
                        .buttonStyle(PlainButtonStyle())
                    }
                }
                .padding(.bottom, 40)

                // Task card with dynamic accent
                VStack(spacing: 0) {
                    taskRow(text: lm.t("example_task1"), done: 4, goal: 4, completed: true)
                    Divider().background(accentColor.opacity(0.15))
                    taskRow(text: lm.t("example_task2"), done: 1, goal: 3, completed: false, showPlay: true)
                }
                .background(accentColor.opacity(0.05).animation(.easeInOut(duration: 0.5), value: activeTheme))
                .clipShape(RoundedRectangle(cornerRadius: 18))
                .overlay(
                    RoundedRectangle(cornerRadius: 18)
                        .stroke(accentColor.opacity(0.22))
                        .animation(.easeInOut(duration: 0.5), value: activeTheme)
                )
                .opacity(appeared ? 1 : 0)

                Spacer()
                Spacer()
            }
            .padding(.horizontal, 28)
        }
        .onChange(of: isActive) { _, active in
            if active {
                appeared = false
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.08) {
                    withAnimation(.easeOut(duration: 0.5)) { appeared = true }
                }
            } else { appeared = false }
        }
        .onAppear {
            if isActive {
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.08) {
                    withAnimation(.easeOut(duration: 0.5)) { appeared = true }
                }
            }
        }
    }

    @ViewBuilder
    private func taskRow(text: String, done: Int, goal: Int, completed: Bool, showPlay: Bool = false) -> some View {
        HStack(spacing: 10) {
            ZStack {
                Circle()
                    .stroke(completed ? accentColor.opacity(0.6) : Color.white.opacity(0.2), lineWidth: 1.5)
                    .frame(width: 22, height: 22)
                if completed {
                    Circle().fill(accentColor.opacity(0.2)).frame(width: 22, height: 22)
                    Image(systemName: "checkmark").font(.system(size: 9, weight: .bold)).foregroundColor(.white)
                }
            }
            .animation(.easeInOut(duration: 0.4), value: activeTheme)

            VStack(alignment: .leading, spacing: 4) {
                Text(text)
                    .font(.system(size: 13))
                    .foregroundColor(completed ? .white.opacity(0.3) : .white.opacity(0.85))
                    .strikethrough(completed)
                HStack(spacing: 3) {
                    ForEach(0..<goal, id: \.self) { j in
                        Circle()
                            .fill(j < done ? accentColor : Color.white.opacity(0.15))
                            .frame(width: 6, height: 6)
                            .animation(.easeInOut(duration: 0.5).delay(Double(j) * 0.05), value: activeTheme)
                    }
                    Text("\(done)/\(goal)")
                        .font(.system(size: 9)).foregroundColor(.white.opacity(0.3))
                        .padding(.leading, 2)
                }
            }
            Spacer()
            if showPlay {
                Image(systemName: "play.fill")
                    .font(.system(size: 11))
                    .foregroundColor(accentColor)
                    .shadow(color: accentColor.opacity(0.6), radius: 4)
                    .animation(.easeInOut(duration: 0.4), value: activeTheme)
            }
        }
        .padding(14)
    }
}

// MARK: - Page 4: Ready — rippling rings + heartbeat + shimmer CTA

private struct OnboardingPage4: View {
    @Binding var isComplete: Bool
    @EnvironmentObject var lm: LocalizationManager
    let isActive: Bool

    @State private var appeared = false
    @State private var buttonPressed = false
    @State private var ripple = false
    @State private var heartbeat = false
    @State private var shimmer = false

    var body: some View {
        VStack(spacing: 0) {
            Spacer()

            ZStack {
                // Continuously rippling rings
                ForEach(0..<3, id: \.self) { i in
                    Circle()
                        .stroke(Color(hex: "#f59e0b").opacity(ripple ? 0 : 0.5), lineWidth: 1.5)
                        .frame(width: 112, height: 112)
                        .scaleEffect(ripple ? 2.4 : 1.0)
                        .animation(
                            .easeOut(duration: 3.0).repeatForever(autoreverses: false).delay(Double(i) * 1.0),
                            value: ripple
                        )
                }

                // Play button
                Circle()
                    .fill(RadialGradient(
                        colors: [Color(hex: "#f59e0b").opacity(0.35), Color(hex: "#ea580c").opacity(0.1)],
                        center: .center, startRadius: 0, endRadius: 56
                    ))
                    .frame(width: 112, height: 112)
                    .shadow(color: Color(hex: "#f59e0b").opacity(0.3), radius: 28)
                    .scaleEffect(heartbeat ? 1.07 : 1.0)
                    .animation(.easeInOut(duration: 0.3).repeatForever(autoreverses: true).delay(0.15), value: heartbeat)

                Image(systemName: "play.fill")
                    .font(.system(size: 36, weight: .medium))
                    .foregroundColor(.white)
                    .offset(x: 3)
                    .shadow(color: Color(hex: "#f59e0b").opacity(0.7), radius: 14)
            }
            .scaleEffect(appeared ? 1 : 0.82)
            .animation(.spring(response: 0.7).delay(0.1), value: appeared)
            .padding(.bottom, 52)

            VStack(spacing: 12) {
                Text(lm.t("ready_title"))
                    .font(.system(size: 28, weight: .semibold)).foregroundColor(.white)
                Text(lm.t("ready_desc"))
                    .font(.system(size: 15, weight: .light)).foregroundColor(.white.opacity(0.45))
                    .multilineTextAlignment(.center).lineSpacing(4)
            }
            .opacity(appeared ? 1 : 0)
            .offset(y: appeared ? 0 : 10)
            .animation(.easeOut(duration: 0.55).delay(0.2), value: appeared)

            Spacer()

            // Shimmer CTA button
            Button {
                withAnimation(.spring(response: 0.25)) { buttonPressed = true }
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.15) { isComplete = true }
            } label: {
                ZStack {
                    LinearGradient(
                        colors: [Color(hex: "#fbbf24"), Color(hex: "#f59e0b")],
                        startPoint: .topLeading, endPoint: .bottomTrailing
                    )

                    // Shimmer overlay
                    LinearGradient(
                        colors: [.clear, .white.opacity(0.28), .white.opacity(0.1), .clear],
                        startPoint: .leading, endPoint: .trailing
                    )
                    .frame(width: 80)
                    .offset(x: shimmer ? 260 : -260)
                    .animation(.easeInOut(duration: 1.8).repeatForever(autoreverses: false).delay(1.5), value: shimmer)

                    HStack(spacing: 10) {
                        Text(lm.t("start_cta"))
                            .font(.system(size: 16, weight: .semibold))
                            .foregroundColor(.black)
                        Image(systemName: "arrow.right")
                            .font(.system(size: 14, weight: .semibold))
                            .foregroundColor(.black.opacity(0.7))
                    }
                }
                .frame(maxWidth: .infinity)
                .frame(height: 56)
                .clipShape(RoundedRectangle(cornerRadius: 18))
                .shadow(color: Color(hex: "#f59e0b").opacity(buttonPressed ? 0.2 : 0.42), radius: buttonPressed ? 8 : 18, y: buttonPressed ? 2 : 6)
                .scaleEffect(buttonPressed ? 0.97 : 1)
            }
            .padding(.horizontal, 28)
            .padding(.bottom, 60)
            .opacity(appeared ? 1 : 0)
            .offset(y: appeared ? 0 : 16)
            .animation(.easeOut(duration: 0.55).delay(0.35), value: appeared)
        }
        .onChange(of: isActive) { _, active in
            if active { startAnimations() }
            else { appeared = false; buttonPressed = false }
        }
        .onAppear { if isActive { startAnimations() } }
    }

    private func startAnimations() {
        appeared = false; buttonPressed = false; ripple = false; heartbeat = false; shimmer = false
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.08)  { withAnimation { appeared = true } }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.3)   { ripple = true }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.8)   { heartbeat = true }
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.2)   { shimmer = true }
    }
}
