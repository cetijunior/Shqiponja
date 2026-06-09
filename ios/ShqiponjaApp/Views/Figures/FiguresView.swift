import SwiftUI

struct FiguresView: View {
    @State private var period = "Gjithmonë"
    @State private var viewMode = "Heronjtë"

    private let periods  = ["Gjithmonë", "Javore", "Mujore", "Vjetore"]
    private let viewModes = ["Të gjitha", "Heronjtë", "Watch"]

    // TODO: fetch from /api/figures
    private let figures: [PublicFigure] = []

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 0) {
                    pageHeader
                    periodPicker
                    modePicker
                    columnHeaders
                    figuresList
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
            Text("Figura Publike")
                .font(Theme.sans(28, weight: .bold))
                .foregroundColor(Theme.ink)
            Text("Renditja sipas ndikimit dhe llogaridhënies.")
                .font(Theme.sans(13))
                .foregroundColor(Theme.inkMuted)
        }
        .padding(.horizontal, Theme.pageHPad)
        .padding(.top, 16)
        .padding(.bottom, 12)
    }

    private var periodPicker: some View {
        HStack(spacing: 0) {
            ForEach(periods, id: \.self) { p in
                let isA = p == period
                Button(action: { period = p }) {
                    Text(p)
                        .font(Theme.sans(11, weight: isA ? .semibold : .regular))
                        .foregroundColor(isA ? Theme.ink : Theme.inkMuted)
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 9)
                        .background(isA ? Color.white : Theme.parchmentAlt)
                }
            }
        }
        .background(Theme.parchmentAlt)
        .cornerRadius(8)
        .overlay(RoundedRectangle(cornerRadius: 8).stroke(Theme.border, lineWidth: 1))
        .padding(.horizontal, Theme.pageHPad)
        .padding(.bottom, 8)
    }

    private var modePicker: some View {
        HStack(spacing: 0) {
            ForEach(viewModes, id: \.self) { m in
                let isA = m == viewMode
                Button(action: { viewMode = m }) {
                    Text(m)
                        .font(Theme.sans(11, weight: isA ? .semibold : .regular))
                        .foregroundColor(isA ? Theme.ink : Theme.inkMuted)
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 8)
                        .background(isA ? Color.white : Theme.parchmentAlt)
                }
            }
        }
        .background(Theme.parchmentAlt)
        .cornerRadius(8)
        .overlay(RoundedRectangle(cornerRadius: 8).stroke(Theme.border, lineWidth: 1))
        .padding(.horizontal, Theme.pageHPad)
        .padding(.bottom, 8)
    }

    private var columnHeaders: some View {
        HStack {
            Text("#   Emri")
            Spacer()
            Text("Pikë")
        }
        .font(Theme.sans(10))
        .foregroundColor(Theme.inkDim)
        .padding(.horizontal, Theme.pageHPad)
        .padding(.bottom, 4)
    }

    private var figuresList: some View {
        VStack(spacing: 0) {
            ForEach(Array(figures.enumerated()), id: \.element.id) { idx, fig in
                NavigationLink(destination: Text("Profil: \(fig.name)")) { // TODO: ProfileView
                    FigureRow(figure: fig, rank: idx + 1)
                }
                .buttonStyle(.plain)
            }
            if figures.isEmpty {
                Text("Duke ngarkuar të dhënat…")
                    .font(Theme.sans(13))
                    .foregroundColor(Theme.inkMuted)
                    .padding(.top, 32)
                    .frame(maxWidth: .infinity)
            }
        }
    }
}

#Preview { FiguresView() }
