import type { Metadata } from "next";
import Header from "../components/header";
import Footer from "../components/footer";
import PrivacyPolicyContent from "@/content/privacy-policy.mdx";

export const metadata: Metadata = {
    title: "Privacy Policy | Corso Lodi - Studi per psicologi a Milano",
    description: "Informativa sulla privacy per il trattamento dei dati personali.",
};

export default function PrivacyPolicyPage() {
    return (
        <div className="flex min-h-screen flex-col bg-cream">
            <Header />
            <main className="flex-1 py-16 sm:py-24">
                <div className="mx-auto max-w-3xl px-6 sm:px-10">
                    <article className="prose prose-stone max-w-none text-stone">
                        <PrivacyPolicyContent
                            components={{
                                h1: ({ children }) => (
                                    <h1 className="font-serif text-3xl text-forest sm:text-4xl mb-6">
                                        {children}
                                    </h1>
                                ),
                                h2: ({ children }) => (
                                    <h2 className="font-serif text-2xl text-forest mt-8 mb-4">
                                        {children}
                                    </h2>
                                ),
                                p: ({ children }) => (
                                    <p className="text-lg leading-relaxed text-stone mb-4">
                                        {children}
                                    </p>
                                ),
                                ul: ({ children }) => (
                                    <ul className="list-disc pl-6 mb-4 space-y-2 text-lg text-stone">
                                        {children}
                                    </ul>
                                ),
                                li: ({ children }) => <li>{children}</li>,
                            }}
                        />
                    </article>
                </div>
            </main>
            <Footer />
        </div>
    );
}
