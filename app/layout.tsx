import type { Metadata } from "next";
import "./globals.css";
import { BASE_URL, HOME_DESCRIPTION, HOME_TITLE } from "@/lib/seo";
// Fonts ship with the site (Fontsource, OFL) instead of being fetched from
// Google at build time, which can fail on remote build servers.
// Be Vietnam Pro is the body face (internal admin letters); Inter Tight is
// --font-sans; Tomorrow and IBM Plex Mono are the marketing site faces.
import "@fontsource/be-vietnam-pro/latin-300.css";
import "@fontsource/be-vietnam-pro/latin-400.css";
import "@fontsource/be-vietnam-pro/latin-500.css";
import "@fontsource/be-vietnam-pro/latin-600.css";
import "@fontsource/be-vietnam-pro/latin-700.css";
import "@fontsource/be-vietnam-pro/latin-800.css";
import "@fontsource/inter-tight/latin-300.css";
import "@fontsource/inter-tight/latin-400.css";
import "@fontsource/inter-tight/latin-500.css";
import "@fontsource/inter-tight/latin-600.css";
import "@fontsource/inter-tight/latin-700.css";
import "@fontsource/inter-tight/latin-800.css";
import "@fontsource/inter-tight/latin-900.css";
import "@fontsource/tomorrow/latin-400.css";
import "@fontsource/tomorrow/latin-500.css";
import "@fontsource/tomorrow/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: HOME_TITLE,
    template: "%s | Rebellion LLP",
  },
  description: HOME_DESCRIPTION,
  applicationName: "Rebellion",
  authors: [{ name: "Rebellion LLP", url: BASE_URL }],
  creator: "Rebellion LLP",
  publisher: "Rebellion LLP",
  // Icons come from app/icon.png, app/apple-icon.png and app/favicon.ico.
  // Canonical, Open Graph and robots are set per page (lib/seo.ts), so error
  // pages and internal tools never inherit the homepage's.
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-[#1A1A1A] antialiased selection:bg-accent selection:text-white">
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-71J4X92HG4"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-71J4X92HG4');`}
        </Script>

        {/* Force-unregister any old service workers from the old website deployment */}
        <Script
          id="kill-service-workers"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.getRegistrations().then(function(registrations) {
                    for(let registration of registrations) {
                      registration.unregister();
                      console.log('Old ServiceWorker unregistered.');
                    }
                  });
                });
              }
            `,
          }}
        />
        {children}
      </body>
    </html>
  );
}
