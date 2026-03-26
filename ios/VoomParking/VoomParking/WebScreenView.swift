import SwiftUI
import WebKit

/// Carga el front Next.js remoto (Vercel o `npm run dev`) si `VoomWebURL` en Info.plist tiene valor;
/// si está vacío, usa HTML embebido en `Web/`.
struct WebScreenView: UIViewRepresentable {
    func makeCoordinator() -> Coordinator {
        Coordinator()
    }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.allowsInlineMediaPlayback = true
        let webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = context.coordinator
        webView.isOpaque = false
        webView.backgroundColor = .systemBackground
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.allowsBackForwardNavigationGestures = true

        let plistURL = (Bundle.main.object(forInfoDictionaryKey: "VoomWebURL") as? String)?
            .trimmingCharacters(in: .whitespacesAndNewlines) ?? ""

        if !plistURL.isEmpty, let remoteURL = URL(string: plistURL),
           let scheme = remoteURL.scheme?.lowercased(), scheme == "http" || scheme == "https" {
            context.coordinator.remoteEntryHost = remoteURL.host
            context.coordinator.remoteEntryURLString = remoteURL.absoluteString
            webView.load(URLRequest(url: remoteURL))
            return webView
        }

        context.coordinator.remoteEntryHost = nil
        context.coordinator.remoteEntryURLString = nil

        guard let webRoot = Bundle.main.url(forResource: "Web", withExtension: nil) else {
            loadMissingBundlePlaceholder(into: webView)
            return webView
        }

        let startURL = webRoot.appendingPathComponent("onboarding.html")
        webView.loadFileURL(startURL, allowingReadAccessTo: webRoot)
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    private static func escapeForHTML(_ s: String) -> String {
        s
            .replacingOccurrences(of: "&", with: "&amp;")
            .replacingOccurrences(of: "<", with: "&lt;")
            .replacingOccurrences(of: ">", with: "&gt;")
            .replacingOccurrences(of: "\"", with: "&quot;")
    }

    private static func loadConnectionError(into webView: WKWebView, attemptedURL: String?, error: Error) {
        let urlLine = attemptedURL.map { "<p><strong>URL:</strong> \(escapeForHTML($0))</p>" } ?? ""
        let err = escapeForHTML(error.localizedDescription)
        let html = """
        <!DOCTYPE html><html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>VOOM — sin conexión</title></head>
        <body style="font-family:system-ui;padding:20px;line-height:1.45;background:#f8fafc;color:#0f172a;">
        <h2 style="margin-top:0;">No se pudo cargar el sitio</h2>
        \(urlLine)
        <p><strong>Error:</strong> \(err)</p>
        <p>Comprueba que Next esté en marcha (<code>npm run dev</code> o <code>npm run dev:xcode</code>) y que el <strong>puerto</strong> en <code>Info.plist</code> → <code>VoomWebURL</code> coincida con el que muestra la terminal (3000, 3001…).</p>
        <p>Si usas solo <code>npm run ios:sim</code>, el servidor web debe estar corriendo aparte.</p>
        </body></html>
        """
        webView.loadHTMLString(html, baseURL: nil)
    }

    private func loadMissingBundlePlaceholder(into webView: WKWebView) {
        let html = """
        <!DOCTYPE html><html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>VOOM</title></head><body style="font-family:system-ui;padding:24px;">
        <p>No se encontró la carpeta <strong>Web</strong> en el bundle. En Xcode, asegúrate de que la carpeta azul <strong>Web</strong> esté en “Copy Bundle Resources” del target.</p>
        </body></html>
        """
        webView.loadHTMLString(html, baseURL: nil)
    }

    final class Coordinator: NSObject, WKNavigationDelegate {
        /// Host del sitio Next (mismo host = navegación dentro del WKWebView).
        var remoteEntryHost: String?
        var remoteEntryURLString: String?
        private var loadErrorShown = false

        func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
            guard remoteEntryHost != nil, !loadErrorShown else { return }
            loadErrorShown = true
            WebScreenView.loadConnectionError(into: webView, attemptedURL: remoteEntryURLString, error: error)
        }

        func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
            guard remoteEntryHost != nil, !loadErrorShown else { return }
            loadErrorShown = true
            WebScreenView.loadConnectionError(into: webView, attemptedURL: remoteEntryURLString, error: error)
        }

        func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            guard let url = navigationAction.request.url else {
                decisionHandler(.allow)
                return
            }

            if url.scheme == "file" {
                decisionHandler(.allow)
                return
            }

            if url.scheme == "http" || url.scheme == "https" {
                let appHost = remoteEntryHost ?? webView.url?.host

                if let ah = appHost, let targetHost = url.host, targetHost == ah {
                    decisionHandler(.allow)
                    return
                }

                if navigationAction.navigationType == .linkActivated {
                    UIApplication.shared.open(url)
                    decisionHandler(.cancel)
                    return
                }
            }

            decisionHandler(.allow)
        }
    }
}
