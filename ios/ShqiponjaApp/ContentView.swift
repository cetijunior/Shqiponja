import SwiftUI

struct ContentView: View {
    @State private var selectedTab: Tab = .home

    enum Tab: String, CaseIterable {
        case home        = "home"
        case investments = "inv"
        case figures     = "fig"
        case events      = "ev"

        var label: String {
            switch self {
            case .home:        return "Kryefaqja"
            case .investments: return "Investimet"
            case .figures:     return "Figurat"
            case .events:      return "Ngjarjet"
            }
        }

        var icon: String {
            switch self {
            case .home:        return "house"
            case .investments: return "chart.bar"
            case .figures:     return "person.3"
            case .events:      return "calendar"
            }
        }
    }

    var body: some View {
        TabView(selection: $selectedTab) {
            HomeView()
                .tabItem { Label(Tab.home.label, systemImage: Tab.home.icon) }
                .tag(Tab.home)

            InvestmentsView()
                .tabItem { Label(Tab.investments.label, systemImage: Tab.investments.icon) }
                .tag(Tab.investments)

            FiguresView()
                .tabItem { Label(Tab.figures.label, systemImage: Tab.figures.icon) }
                .tag(Tab.figures)

            EventsView()
                .tabItem { Label(Tab.events.label, systemImage: Tab.events.icon) }
                .tag(Tab.events)
        }
        .tint(Theme.red)
        .background(Theme.parchment)
    }
}

#Preview {
    ContentView()
}
