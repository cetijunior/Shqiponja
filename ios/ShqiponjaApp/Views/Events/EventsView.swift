import SwiftUI

struct EventsView: View {
    @State private var searchText = ""

    // TODO: fetch from /api/events
    private let events: [CalendarEvent] = []

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 0) {
                    pageHeader
                    searchBar
                    eventsList
                }
            }
            .background(Theme.parchment)
            .navigationBarHidden(true)
            .safeAreaInset(edge: .top) { ShqiponjaNavbar() }
            .overlay(alignment: .bottomTrailing) { fab }
        }
    }

    private var pageHeader: some View {
        VStack(alignment: .leading, spacing: 4) {
            Text("SHQIPONJA")
                .font(Theme.sans(9, weight: .semibold))
                .foregroundColor(Theme.inkDim)
            Text("Ngjarjet")
                .font(Theme.sans(28, weight: .bold))
                .foregroundColor(Theme.ink)
            Text("Konferenca, tryeza diskutimi dhe ngjarje civike.")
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
            TextField("Kërko ngjarje sipas titullit, vendndodhjes…", text: $searchText)
                .font(Theme.sans(14))
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 11)
        .background(Theme.parchmentAlt)
        .overlay(RoundedRectangle(cornerRadius: 10).stroke(Theme.border, lineWidth: 1))
        .cornerRadius(10)
        .padding(.horizontal, Theme.pageHPad)
        .padding(.bottom, 16)
    }

    private var eventsList: some View {
        VStack(spacing: 12) {
            ForEach(events) { event in
                NavigationLink(destination: Text("Detaje: \(event.title)")) { // TODO: EventDetailView
                    EventCard(event: event)
                }
                .buttonStyle(.plain)
            }
            if events.isEmpty {
                Text("Duke ngarkuar ngjarjet…")
                    .font(Theme.sans(13))
                    .foregroundColor(Theme.inkMuted)
                    .padding(.top, 32)
                    .frame(maxWidth: .infinity)
            }
        }
        .padding(.horizontal, Theme.pageHPad)
        .padding(.bottom, 100)
    }

    // FAB – matches website's submit flow
    private var fab: some View {
        NavigationLink(destination: Text("Dërgo Raport")) { // TODO: SubmitView
            Image(systemName: "plus")
                .font(.system(size: 20, weight: .semibold))
                .foregroundColor(.white)
                .frame(width: 52, height: 52)
                .background(Theme.red)
                .clipShape(Circle())
                .shadow(color: Theme.red.opacity(0.35), radius: 8, y: 4)
        }
        .padding(.trailing, 20)
        .padding(.bottom, 100)
    }
}

// MARK: – Event Card
struct EventCard: View {
    let event: CalendarEvent
    @State private var isRsvped = false

    private var isPast: Bool { event.date < Date() }

    private var dayText: String {
        let fmt = DateFormatter(); fmt.dateFormat = "d"; return fmt.string(from: event.date)
    }
    private var monthText: String {
        let fmt = DateFormatter(); fmt.locale = Locale(identifier: "sq-AL"); fmt.dateFormat = "MMM"
        return fmt.string(from: event.date).uppercased()
    }
    private var timeText: String {
        let fmt = DateFormatter(); fmt.dateFormat = "HH:mm"; return fmt.string(from: event.date)
    }

    var body: some View {
        VStack(spacing: 0) {
            HStack(alignment: .top, spacing: 0) {
                // Date block (bg-ink style from website)
                VStack(spacing: 2) {
                    Text(monthText)
                        .font(Theme.sans(9, weight: .bold))
                        .foregroundColor(Theme.inkDim)
                    Text(dayText)
                        .font(Theme.sans(28, weight: .bold))
                        .foregroundColor(Theme.parchment)
                }
                .frame(width: 72)
                .frame(maxHeight: .infinity)
                .padding(.vertical, 14)
                .background(Theme.ink)

                // Content
                VStack(alignment: .leading, spacing: 6) {
                    HStack(spacing: 6) {
                        StatusBadge(label: isPast ? "E Kaluar" : "Në Vijim", style: isPast ? .controversial : .approved)
                        Text(timeText)
                            .font(Theme.sans(11))
                            .foregroundColor(Theme.inkDim)
                    }
                    Text(event.title)
                        .font(Theme.sans(15, weight: .semibold))
                        .foregroundColor(Theme.ink)
                        .lineLimit(2)

                    HStack(spacing: 4) {
                        Image(systemName: "mappin").font(.system(size: 11))
                        Text(event.location)
                    }
                    .font(Theme.sans(11))
                    .foregroundColor(Theme.inkMuted)

                    Text(event.description)
                        .font(Theme.sans(12))
                        .foregroundColor(Theme.ink.opacity(0.7))
                        .lineLimit(2)

                    HStack {
                        HStack(spacing: 4) {
                            Image(systemName: "person.2").font(.system(size: 12))
                            Text("\(event.rsvpCount) pjesëmarrës")
                        }
                        .font(Theme.sans(11))
                        .foregroundColor(Theme.inkMuted)
                        Spacer()
                        Text("Detajet →")
                            .font(Theme.sans(11, weight: .semibold))
                            .foregroundColor(Theme.red)
                    }
                }
                .padding(14)
            }

            // Actions bar (bg-parchment-alt/50)
            HStack(spacing: 10) {
                if let tgURL = event.telegramURL, let url = URL(string: tgURL) {
                    Link(destination: url) {
                        HStack(spacing: 5) {
                            Image(systemName: "paperplane")
                            Text("Telegram")
                        }
                        .font(Theme.sans(12, weight: .bold))
                        .foregroundColor(.white)
                        .padding(.horizontal, 12)
                        .padding(.vertical, 7)
                        .background(Color(hex: "#229ED9"))
                        .cornerRadius(8)
                    }
                }
                if !isPast {
                    Button(action: { isRsvped.toggle() }) {
                        Text(isRsvped ? "Anulo RSVP" : "RSVP Tani")
                            .font(Theme.sans(12, weight: .bold))
                            .foregroundColor(isRsvped ? Theme.inkMuted : .white)
                            .padding(.horizontal, 16)
                            .padding(.vertical, 7)
                            .background(isRsvped ? Theme.parchment : Theme.red)
                            .overlay(RoundedRectangle(cornerRadius: 8).stroke(isRsvped ? Theme.border : Color.clear, lineWidth: 1))
                            .cornerRadius(8)
                    }
                }
                Spacer()
            }
            .padding(.horizontal, 14)
            .padding(.vertical, 10)
            .background(Theme.parchmentAlt.opacity(0.5))
        }
        .background(Color.white)
        .cornerRadius(14)
        .overlay(RoundedRectangle(cornerRadius: 14).stroke(Theme.border, lineWidth: 1))
    }
}

#Preview { EventsView() }
