import SwiftUI

struct ContentView: View {
    var body: some View {
        WebScreenView()
            .ignoresSafeArea(edges: .bottom)
    }
}

#Preview {
    ContentView()
}
