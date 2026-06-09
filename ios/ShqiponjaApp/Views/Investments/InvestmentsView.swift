import SwiftUI

struct InvestmentsView: View {
    @State private var searchText = ""
    @State private var selectedSector = "Të gjitha"

    private let sectors = ["Të gjitha", "Infrastrukturë", "Energji", "Turizëm", "Bujqësi", "Transport"]

    // TODO: fetch from /api/articles
    private let investments: [Investment] = []

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 0) {
                    pageHeader
                    searchBar
                    filterChips
                    resultsList
                }
            }
            .background(Theme.parchment)
            .navigationBarHidden(true)
            .safeAreaInset(edge: .top) { ShqiponjaNavbar() }
        }
    }

    private var pageHeader: some View {
        VStack(alignment: .leading, spacing: 4) {
            Text("SHQIPONJA")
                .font(Theme.sans(9, weight: .semibold))
                .foregroundColor(Theme.inkDim)
            Text("Investimet")
                .font(Theme.sans(28, weight: .bold))
                .foregroundColor(Theme.ink)
            Text("Gjurmues i investimeve dhe marrëveshjeve.")
                .font(Theme.sans(13))
                .foregroundColor(Theme.inkMuted)
        }
        .padding(.horizontal, Theme.pageHPad)
        .padding(.top, 16)
        .padding(.bottom, 12)
    }

    private var searchBar: some View {
        HStack(spacing: 8) {
            Image(systemName: "magnifyingglass")
                .foregroundColor(Theme.inkDim)
                .font(.system(size: 15))
            TextField("Kërko investime…", text: $searchText)
                .font(Theme.sans(14))
                .foregroundColor(Theme.ink)
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 11)
        .background(Theme.parchmentAlt)
        .overlay(RoundedRectangle(cornerRadius: 10).stroke(Theme.border, lineWidth: 1))
        .cornerRadius(10)
        .padding(.horizontal, Theme.pageHPad)
        .padding(.bottom, 10)
    }

    private var filterChips: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                ForEach(sectors, id: \.self) { sector in
                    let isActive = sector == selectedSector
                    Button(action: { selectedSector = sector }) {
                        Text(sector)
                            .font(Theme.sans(12, weight: isActive ? .semibold : .regular))
                            .foregroundColor(isActive ? Theme.parchment : Theme.inkMuted)
                            .padding(.horizontal, 14)
                            .padding(.vertical, 7)
                            .background(isActive ? Theme.ink : Color.white)
                            .overlay(Capsule().stroke(isActive ? Theme.ink : Theme.border, lineWidth: 1))
                            .clipShape(Capsule())
                    }
                }
            }
            .padding(.horizontal, Theme.pageHPad)
        }
        .padding(.bottom, 10)
    }

    private var resultsList: some View {
        VStack(spacing: 0) {
            // Results count
            Text("147 investime aktive")
                .font(Theme.sans(12))
                .foregroundColor(Theme.inkMuted)
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(.horizontal, Theme.pageHPad)
                .padding(.bottom, 8)

            Divider().padding(.horizontal, Theme.pageHPad)

            // TODO: replace with real data from API
            ForEach(investments) { inv in
                NavigationLink(destination: Text("Detaje: \(inv.name)")) {
                    InvestmentRow(investment: inv)
                }
                .buttonStyle(.plain)
            }

            if investments.isEmpty {
                Text("Duke ngarkuar të dhënat…")
                    .font(Theme.sans(13))
                    .foregroundColor(Theme.inkMuted)
                    .padding(.top, 32)
                    .frame(maxWidth: .infinity)
            }
        }
    }
}

#Preview { InvestmentsView() }
