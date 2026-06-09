import Foundation

struct PublicFigure: Identifiable, Codable {
    let id: String
    let figureId: String
    let name: String
    let title: String
    let category: String       // "politician" | "businessman" | "activist" | "journalist" | "official"
    let region: String
    let score: Int
    let weeklyDelta: Int
    let monthlyDelta: Int
    let yearlyDelta: Int
    let verified: Bool
    let supportCount: Int
    let boycottCount: Int
    let avatarURL: String?
    let recentActions: [FigureAction]

    struct FigureAction: Codable, Identifiable {
        let id: String
        let title: String
        let points: Int
        let impact: String     // "positive" | "negative" | "neutral"
        let date: Date
    }
}
