import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import { siteConfig } from "./config";
import "./globals.css";

const montserrat = Montserrat({
    variable: "--font-montserrat",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Corso Lodi | Studi per psicologi in affitto a Milano",
    description:
        "Studi professionali arredati e pronti all'uso per psicologi, psicoterapeuti e altri professionisti della salute, in Corso Lodi, Milano.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const gaId = siteConfig.analytics.googleAnalyticsId;
    const isGaEnabled = gaId && gaId !== "G-XXXXXXXXXX";

    return (
        <html lang="it" className={`${montserrat.variable}`}>
            <body className="flex min-h-full flex-col bg-cream font-sans text-stone antialiased">
                {isGaEnabled && (
                    <>
                        <Script
                            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
                            strategy="afterInteractive"
                        />
                        <Script id="google-analytics" strategy="afterInteractive">
                            {`
                                window.dataLayer = window.dataLayer || [];
                                function gtag(){dataLayer.push(arguments);}
                                gtag('js', new Date());
                                gtag('config', '${gaId}');
                            `}
                        </Script>
                    </>
                )}
                {children}
            </body>
        </html>
    );
}
