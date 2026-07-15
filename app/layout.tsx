import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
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
    return (
        <html lang="it" className={`${montserrat.variable}`}>
            <body className="flex min-h-full flex-col bg-cream font-sans text-stone antialiased">
                {children}
            </body>
        </html>
    );
}
