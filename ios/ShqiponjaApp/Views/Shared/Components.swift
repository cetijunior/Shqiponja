import SwiftUI

// MARK: – Navbar
struct ShqiponjaNavbar: View {
    var showBack: Bool = false
    var backAction: (() -> Void)? = nil
    var trailingContent: AnyView? = nil

    var body: some View {
        HStack {
            if showBack {
                Button(action: { backAction?() }) {
                    HStack(spacing: 4) {
                        Image(systemName: "chevron.left")
                            .font(.system(size: 16, weight: .medium))
                        Text("Kthehu")
                            .font(Theme.sans(14, weight: .medium))
                    }
                    .foregroundColor(Theme.inkDim)
                }
            } else {
                Text("SHQIPONJA")
                    .font(Theme.sans(17, weight: .bold))
                    .foregroundColor(Theme.parchment)
            }
            Spacer()
            if let trailing = trailingContent { trailing }
        }
        .padding(.horizontal, Theme.pageHPad)
        .frame(height: 56)
        .background(Theme.ink)
    }
}

// MARK: – Section Header
struct SectionHeader: View {
    let title: String
    var subtitle: String? = nil
    var linkLabel: String? = nil
    var linkAction: (() -> Void)? = nil

    var body: some View {
        HStack(alignment: .top) {
            VStack(alignment: .leading, spacing: 2) {
                Text(title)
                    .font(Theme.sans(15, weight: .bold))
                    .foregroundColor(Theme.ink)
                if let sub = subtitle {
                    Text(sub)
                        .font(Theme.sans(11))
                        .foregroundColor(Theme.inkMuted)
                }
            }
            Spacer()
            if let link = linkLabel {
                Button(action: { linkAction?() }) {
                    Text(link)
                        .font(Theme.sans(11, weight: .medium))
                        .foregroundColor(Theme.red)
                }
            }
        }
    }
}

// MARK: – Status Badge
struct StatusBadge: View {
    enum Style { case approved, controversial, neutral }
    let label: String
    let style: Style

    var textColor: Color {
        switch style {
        case .approved: return Theme.green
        case .controversial: return Theme.red
        case .neutral: return Theme.inkMuted
        }
    }
    var bgColor: Color { textColor.opacity(0.08) }
    var borderColor: Color { textColor.opacity(0.2) }

    var body: some View {
        Text(label)
            .font(Theme.sans(8, weight: .medium))
            .foregroundColor(textColor)
            .padding(.horizontal, 8)
            .padding(.vertical, 4)
            .background(bgColor)
            .overlay(RoundedRectangle(cornerRadius: 4).stroke(borderColor, lineWidth: 1))
            .cornerRadius(4)
    }
}

// MARK: – Score Meter Bar
struct MeterBar: View {
    let score: Int
    var height: CGFloat = 3

    private var fraction: CGFloat {
        let clamped = max(-100, min(100, score))
        return CGFloat(clamped + 100) / 200
    }

    private var barColor: Color {
        switch score {
        case 60...:    return Color(hex: "#16a34a")
        case 30..<60:  return Color(hex: "#4ade80")
        case -30..<30: return Color(hex: "#d1d5db")
        case -60..<(-30): return Color(hex: "#f97316")
        default:       return Color(hex: "#dc2626")
        }
    }

    var body: some View {
        GeometryReader { geo in
            ZStack(alignment: .leading) {
                Capsule().fill(Theme.ink.opacity(0.08)).frame(height: height)
                Capsule().fill(barColor).frame(width: geo.size.width * fraction, height: height)
            }
        }
        .frame(height: height)
    }
}

// MARK: – Investment Card Row
struct InvestmentRow: View {
    let investment: Investment

    var accentColor: Color {
        investment.isControversial ? Theme.red : investment.isApproved ? Theme.green : Theme.border
    }

    var body: some View {
        HStack(alignment: .top, spacing: 0) {
            Rectangle()
                .fill(accentColor)
                .frame(width: 3)

            VStack(alignment: .leading, spacing: 6) {
                HStack(alignment: .top) {
                    Text(investment.name)
                        .font(Theme.sans(13, weight: .semibold))
                        .foregroundColor(Theme.ink)
                        .lineLimit(2)
                    Spacer(minLength: 8)
                    // Value chip
                    Text(investment.value)
                        .font(Theme.mono(10))
                        .foregroundColor(Theme.ink)
                        .padding(.horizontal, 6)
                        .padding(.vertical, 3)
                        .background(Theme.parchmentAlt)
                        .overlay(RoundedRectangle(cornerRadius: 4).stroke(Theme.border, lineWidth: 1))
                        .cornerRadius(4)
                }
                Text(investment.investor)
                    .font(Theme.sans(11))
                    .foregroundColor(Theme.inkMuted)

                HStack(spacing: 6) {
                    Text(investment.sector)
                        .font(Theme.sans(10))
                        .foregroundColor(Theme.inkDim)
                    Spacer()
                    if investment.isControversial {
                        StatusBadge(label: "KONTESTUESE", style: .controversial)
                    } else if investment.isApproved {
                        StatusBadge(label: "E APROVUAR", style: .approved)
                    }
                }
            }
            .padding(Theme.cardPad)
        }
        .background(Color.white)
        .overlay(
            Rectangle().frame(height: 1).foregroundColor(Theme.border),
            alignment: .bottom
        )
    }
}

// MARK: – Figure Row
struct FigureRow: View {
    let figure: PublicFigure
    var rank: Int? = nil

    private var tier: Theme.ScoreTier { .from(score: figure.score) }

    var body: some View {
        HStack(spacing: 12) {
            // Rank
            if let rank {
                Text("\(rank)")
                    .font(Theme.sans(14, weight: .bold))
                    .foregroundColor(tier.color)
                    .frame(width: 20)
            }
            // Avatar
            Circle()
                .fill(tier.color.opacity(0.12))
                .frame(width: 40, height: 40)
                .overlay(
                    Text(String(figure.name.prefix(1)))
                        .font(Theme.sans(16, weight: .bold))
                        .foregroundColor(tier.color)
                )

            // Name & role
            VStack(alignment: .leading, spacing: 3) {
                HStack(spacing: 4) {
                    Text(figure.name)
                        .font(Theme.sans(13, weight: .semibold))
                        .foregroundColor(Theme.ink)
                    if figure.verified {
                        Image(systemName: "checkmark.seal.fill")
                            .font(.system(size: 11))
                            .foregroundColor(.blue)
                    }
                }
                Text(figure.title)
                    .font(Theme.sans(10))
                    .foregroundColor(Theme.inkMuted)
                    .lineLimit(1)
                MeterBar(score: figure.score)
                    .frame(width: 120)
            }

            Spacer()

            // Score
            VStack(alignment: .trailing, spacing: 2) {
                Text(figure.score >= 0 ? "+\(figure.score)" : "\(figure.score)")
                    .font(Theme.sans(17, weight: .bold))
                    .foregroundColor(tier.color)
                Image(systemName: "chevron.right")
                    .font(.system(size: 12))
                    .foregroundColor(Theme.border)
            }
        }
        .padding(.horizontal, Theme.pageHPad)
        .padding(.vertical, 12)
        .background(Color.white)
        .overlay(Rectangle().frame(height: 1).foregroundColor(Theme.border), alignment: .bottom)
    }
}

// MARK: – Primary Button
struct PrimaryButton: View {
    let title: String
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            Text(title)
                .font(Theme.sans(15, weight: .semibold))
                .foregroundColor(.white)
                .frame(maxWidth: .infinity)
                .padding(.vertical, 14)
                .background(Theme.red)
                .cornerRadius(Theme.cardRadius)
        }
    }
}
