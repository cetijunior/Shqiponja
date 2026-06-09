import SwiftUI

struct HomeView: View {
    // TODO: replace with @StateObject ViewModel that fetches from /api
    private let sampleInvestments: [Investment] = [
        Investment(id:"1", name:"Autostrada Tiranë–Durrës", investor:"Sh. Shqiptare", value:"€840M", sector:"Infrastrukturë", region:"Tiranë", summaryAL:"Projekti kryesor i infrastrukturës...", summaryEN:"Main infrastructure project...", isControversial:false, isApproved:true, isFeatured:true, slug:"autostrada-tirane-durres", sourceURL:nil, chips:[]),
        Investment(id:"2", name:"HEC Skavica", investor:"Statkraft AS", value:"€1.2 Md", sector:"Energji", region:"Dibër", summaryAL:"Hidrocentral kontestues...", summaryEN:"Controversial hydropower plant...", isControversial:true, isApproved:false, isFeatured:false, slug:"hec-skavica", sourceURL:nil, chips:[]),
    ]

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 0) {
                    heroSection
                    statsBar
                    investimenetSection
                    figuresSection
                }
            }
            .background(Theme.parchment)
            .navigationBarHidden(true)
            .safeAreaInset(edge: .top) {
                ShqiponjaNavbar()
                    .ignoresSafeArea(edges: .top)
            }
        }
    }

    // MARK: – Hero
    private var heroSection: some View {
        ZStack {
            Theme.ink.ignoresSafeArea(edges: .top)
            // Dot grid overlay
            Canvas { ctx, size in
                let spacing: CGFloat = 24
                for row in stride(from: 0, to: size.height, by: spacing) {
                    for col in stride(from: 0, to: size.width, by: spacing) {
                        var path = Path()
                        path.addEllipse(in: CGRect(x: col-1, y: row-1, width: 2, height: 2))
                        ctx.fill(path, with: .color(Theme.borderDark.opacity(0.6)))
                    }
                }
            }
            .frame(height: 168)

            VStack(spacing: 12) {
                // Badge pill
                HStack(spacing: 6) {
                    Circle().fill(Theme.red).frame(width: 6, height: 6)
                    Text("Platforma e Pavarur Shqiptare")
                        .font(Theme.sans(10, weight: .semibold))
                        .foregroundColor(Theme.red)
                }
                .padding(.horizontal, 14)
                .padding(.vertical, 6)
                .background(Theme.red.opacity(0.1))
                .overlay(Capsule().stroke(Theme.red.opacity(0.3), lineWidth: 1))
                .clipShape(Capsule())

                Text("Transparencë për Shqipërinë")
                    .font(Theme.sans(22, weight: .bold))
                    .foregroundColor(Theme.parchment)
                    .multilineTextAlignment(.center)
            }
            .padding()
        }
        .frame(height: 168)
    }

    // MARK: – Stats bar
    private var statsBar: some View {
        HStack(spacing: 0) {
            ForEach(Array([("147","Projekte"), ("€4.2Md","Vlera"), ("23","Kontestuese")].enumerated()), id: \.offset) { idx, item in
                VStack(spacing: 2) {
                    Text(item.0)
                        .font(Theme.mono(15))
                        .fontWeight(.bold)
                        .foregroundColor(idx == 2 ? Theme.red : Theme.parchment)
                    Text(item.1)
                        .font(Theme.sans(9))
                        .foregroundColor(Theme.inkDim)
                }
                .frame(maxWidth: .infinity)
                if idx < 2 { Divider().frame(height: 30).background(Theme.borderDark) }
            }
        }
        .padding(.vertical, 12)
        .background(Theme.ink.opacity(0.5))
        .overlay(RoundedRectangle(cornerRadius: 14).stroke(Theme.borderDark, lineWidth: 1))
        .padding(.horizontal, Theme.pageHPad)
        .padding(.top, 12)
    }

    // MARK: – Investments section
    private var investimenetSection: some View {
        VStack(spacing: 0) {
            SectionHeader(
                title: "Investimet Kryesore",
                subtitle: "Projektet me vlerën më të lartë",
                linkLabel: "Të gjitha →"
            )
            .padding(.horizontal, Theme.pageHPad)
            .padding(.top, 20)
            .padding(.bottom, 10)

            ForEach(sampleInvestments) { inv in
                NavigationLink(destination: Text("Detaje: \(inv.name)")) { // TODO: InvestmentDetailView
                    InvestmentRow(investment: inv)
                }
                .buttonStyle(.plain)
            }
        }
    }

    // MARK: – Figures section
    private var figuresSection: some View {
        // Placeholder – wired up in FiguresView
        VStack(alignment: .leading, spacing: 0) {
            SectionHeader(title: "Figura Publike", linkLabel: "Renditja →")
                .padding(.horizontal, Theme.pageHPad)
                .padding(.top, 20)
                .padding(.bottom, 10)

            Text("Duke ngarkuar…")
                .font(Theme.sans(13))
                .foregroundColor(Theme.inkMuted)
                .padding(.horizontal, Theme.pageHPad)
                .padding(.bottom, 24)
        }
    }
}

#Preview { HomeView() }
