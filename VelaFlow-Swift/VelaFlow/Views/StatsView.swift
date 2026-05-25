import SwiftUI

struct StatsView: View {
    @EnvironmentObject var vm: TimerViewModel
    @EnvironmentObject var lm: LocalizationManager
    @ObservedObject var session: SessionStore
    @Binding var isPresented: Bool

    var body: some View {
        VStack(spacing: 0) {
            // Handle
            RoundedRectangle(cornerRadius: 3)
                .fill(Color.white.opacity(0.2))
                .frame(width: 40, height: 5)
                .padding(.top, 16)

            // Header
            HStack {
                Text(lm.t("stats"))
                    .font(.headline)
                    .foregroundColor(.white)
                Spacer()
                Button { isPresented = false } label: {
                    Image(systemName: "xmark")
                        .foregroundColor(.white.opacity(0.5))
                        .padding(8)
                        .background(Color.white.opacity(0.06))
                        .clipShape(Circle())
                }
            }
            .padding(.horizontal, 24)
            .padding(.top, 16)
            .padding(.bottom, 20)

            // Today summary cards
            HStack(spacing: 10) {
                StatCardView(value: "\(session.todayCount)", label: lm.t("today").uppercased())
                StatCardView(value: "\(session.todayMinutes)", label: lm.t("minutes").uppercased())
                StatCardView(value: "\(session.streak) 🔥", label: lm.t("streak").uppercased())
            }
            .padding(.horizontal, 24)
            .padding(.bottom, 20)

            // Weekly bar chart
            WeeklyChartView(data: session.weeklyData, ringColor: vm.mode.ringColor)
                .padding(.horizontal, 24)
                .padding(.bottom, 16)

            // Clear history
            Button {
                session.clearHistory()
            } label: {
                Text(lm.t("clear_history"))
                    .font(.caption)
                    .foregroundColor(.white.opacity(0.2))
            }
            .padding(.bottom, 32)
        }
        .background(Color(hex: "#07070f"))
    }
}

// MARK: - Sub-components

private struct StatCardView: View {
    let value: String
    let label: String

    var body: some View {
        VStack(spacing: 4) {
            Text(value)
                .font(.system(size: 22, weight: .bold))
                .foregroundColor(.white)
            Text(label)
                .font(.system(size: 10, weight: .medium))
                .foregroundColor(.white.opacity(0.4))
                .tracking(1)
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 14)
        .background(Color.white.opacity(0.04))
        .clipShape(RoundedRectangle(cornerRadius: 16))
        .overlay(RoundedRectangle(cornerRadius: 16).stroke(Color.white.opacity(0.06)))
    }
}

struct WeeklyChartView: View {
    @EnvironmentObject var lm: LocalizationManager
    let data: [DayStat]
    let ringColor: Color

    private var today: String { SessionStore.todayString() }
    private var maxCount: Int { max(data.map(\.count).max() ?? 0, 1) }

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            let totalCount = data.reduce(0) { $0 + $1.count }
            let totalMins  = data.reduce(0) { $0 + $1.minutes }

            HStack {
                Text(lm.t("this_week"))
                    .font(.system(size: 13, weight: .medium))
                    .foregroundColor(.white.opacity(0.6))
                Spacer()
                Text("\(totalCount) \(lm.t("focus_sessions")) · \(totalMins) \(lm.t("unit_min"))")
                    .font(.system(size: 11))
                    .foregroundColor(.white.opacity(0.35))
            }

            HStack(alignment: .bottom, spacing: 6) {
                ForEach(data) { day in
                    let barH = maxCount > 0 ? CGFloat(day.count) / CGFloat(maxCount) * 64 : 0
                    let isToday = day.date == today

                    VStack(spacing: 4) {
                        if day.count > 0 {
                            Text("\(day.count)")
                                .font(.system(size: 9))
                                .foregroundColor(.white.opacity(0.5))
                        }
                        RoundedRectangle(cornerRadius: 4)
                            .fill(isToday ? ringColor : Color.white.opacity(0.12))
                            .frame(height: max(barH, day.count > 0 ? 4 : 2))
                            .shadow(color: isToday ? ringColor.opacity(0.5) : .clear, radius: 4)
                        Text(day.dayLabel)
                            .font(.system(size: 9))
                            .foregroundColor(isToday ? .white.opacity(0.8) : .white.opacity(0.3))
                    }
                    .frame(maxWidth: .infinity)
                }
            }
            .frame(height: 90)
            .padding(12)
            .background(Color.white.opacity(0.03))
            .clipShape(RoundedRectangle(cornerRadius: 16))
            .overlay(RoundedRectangle(cornerRadius: 16).stroke(Color.white.opacity(0.06)))
        }
    }
}
