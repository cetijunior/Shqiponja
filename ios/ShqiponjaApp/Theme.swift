import SwiftUI

// Design tokens mirrored from the Shqiponja website (globals.css + tailwind.config.ts)
enum Theme {
    // MARK: – Colours
    static let parchment    = Color(hex: "#F5F2EB")  // main background
    static let parchmentAlt = Color(hex: "#EDEAE2")  // secondary background
    static let ink          = Color(hex: "#1A1A18")  // primary text
    static let inkMuted     = Color(hex: "#6B6558")  // secondary text
    static let inkDim       = Color(hex: "#9A9488")  // tertiary/disabled text
    static let red          = Color(hex: "#C8392B")  // primary accent — use sparingly
    static let redDark      = Color(hex: "#A52D22")  // red hover/pressed
    static let green        = Color(hex: "#2D6A4F")  // approved / positive
    static let border       = Color(hex: "#D4D0C6")  // light border
    static let borderDark   = Color(hex: "#2A2A28")  // border on dark backgrounds

    // MARK: – Typography
    static func serif(_ size: CGFloat, weight: Font.Weight = .bold) -> Font {
        .custom("Georgia", size: size).weight(weight)
    }

    static func sans(_ size: CGFloat, weight: Font.Weight = .regular) -> Font {
        .system(size: size, weight: weight, design: .default)
    }

    static func mono(_ size: CGFloat) -> Font {
        .system(size: size, weight: .regular, design: .monospaced)
    }

    // MARK: – Spacing
    static let pageHPad: CGFloat = 16
    static let cardRadius: CGFloat = 12
    static let cardPad: CGFloat = 16

    // MARK: – Score tier helpers
    enum ScoreTier: String {
        case hero = "Hero"
        case active = "Aktiv"
        case neutral = "Neutral"
        case watch = "Watch"
        case villain = "Villain"

        var color: Color {
            switch self {
            case .hero:    return green
            case .active:  return Color(hex: "#88620F")
            case .neutral: return inkDim
            case .watch, .villain: return red
            }
        }

        static func from(score: Int) -> ScoreTier {
            switch score {
            case 60...:   return .hero
            case 20..<60: return .active
            case -20..<20: return .neutral
            case -60..<(-20): return .watch
            default:       return .villain
            }
        }
    }
}

// MARK: – Hex colour init
extension Color {
    init(hex: String) {
        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: hex).scanHexInt64(&int)
        let a, r, g, b: UInt64
        switch hex.count {
        case 6: (a, r, g, b) = (255, int >> 16, int >> 8 & 0xFF, int & 0xFF)
        case 8: (a, r, g, b) = (int >> 24, int >> 16 & 0xFF, int >> 8 & 0xFF, int & 0xFF)
        default: (a, r, g, b) = (255, 0, 0, 0)
        }
        self.init(.sRGB, red: Double(r)/255, green: Double(g)/255, blue: Double(b)/255, opacity: Double(a)/255)
    }
}
