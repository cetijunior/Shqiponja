import Foundation

struct Investment: Identifiable, Codable {
    let id: String
    let name: String
    let investor: String
    let value: String          // e.g. "€840M"
    let sector: String
    let region: String
    let summaryAL: String
    let summaryEN: String
    let isControversial: Bool
    let isApproved: Bool
    let isFeatured: Bool
    let slug: String
    let sourceURL: String?
    let chips: [Chip]

    struct Chip: Codable {
        let label: String
        let style: String      // "contro" | "approved" | "tourism" | "infra" | "strategic" | "region"
    }
}
