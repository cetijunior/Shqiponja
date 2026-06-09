import Foundation

struct CalendarEvent: Identifiable, Codable {
    let id: String
    let title: String
    let description: String
    let location: String
    let date: Date
    let slug: String
    let rsvpCount: Int
    let telegramURL: String?
}
