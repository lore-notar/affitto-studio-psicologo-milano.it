import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/header";
import Footer from "../components/footer";
import { siteConfig } from "../config";

import ContattiContent from "@/content/contatti.mdx";

export const metadata: Metadata = {
    title: "Contatti | Corso Lodi - Studi per psicologi a Milano",
    description:
        "Contattaci per avere maggiori informazioni sugli studi in affitto in Corso Lodi a Milano, per fissare una visita o richiedere la disponibilità.",
};

export default function ContattiPage() {
    return (
        <div className="flex min-h-screen flex-col bg-cream">
            <Header />
            <main className="flex-1 py-16 sm:py-24">
                <div className="mx-auto max-w-360 px-6 sm:px-10">
                    <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
                        {/* Contatti Info & Mappa */}
                        <div className="flex flex-col justify-center gap-10">
                            <ContattiContent
                                components={{
                                    h1: ({ children }) => (
                                        <h1 className="font-serif text-4xl text-forest sm:text-5xl mb-6">
                                            {children}
                                        </h1>
                                    ),
                                    p: ({ children }) => (
                                        <p className="text-lg leading-relaxed text-stone mb-6">
                                            {children}
                                        </p>
                                    ),
                                    // Hide the MDX list items in the main text container since they are styled separately below
                                    ul: () => null,
                                    li: () => null,
                                }}
                            />

                            <div className="flex flex-col gap-6 text-stone">
                                <div className="flex items-center gap-4">
                                    <div className="flex size-12 items-center justify-center rounded-full bg-sage/10 text-sage shrink-0">
                                        <Image
                                            src="/icons/email.svg"
                                            alt=""
                                            width={20}
                                            height={15}
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold tracking-wider text-sage">EMAIL</span>
                                        <a href="mailto:studicorsolodi@gmail.com" className="text-lg hover:underline">
                                            studicorsolodi@gmail.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex size-12 items-center justify-center rounded-full bg-sage/10 text-sage shrink-0">
                                        <Image
                                            src="/icons/whatsapp.svg"
                                            alt=""
                                            width={20}
                                            height={20}
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold tracking-wider text-sage">WHATSAPP</span>
                                        <a
                                            href="https://wa.me/390000000000"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-lg hover:underline"
                                        >
                                            Invia un messaggio
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex size-12 items-center justify-center rounded-full bg-sage/10 text-sage shrink-0">
                                        <span className="text-lg font-bold">📍</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold tracking-wider text-sage">INDIRIZZO</span>
                                        <span className="text-lg">
                                            Corso Lodi 102, Milano (Brenta M3)
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-stone/10">
                                <iframe
                                    src={siteConfig.maps.embedUrl}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Mappa della posizione dello studio in Corso Lodi, Milano"
                                    className="absolute inset-0 h-full w-full"
                                />
                            </div>
                        </div>

                        {/* Modulo di contatto */}
                        <div className="flex items-center">
                            <div className="w-full rounded-3xl border border-stone/10 bg-white p-8 shadow-sm sm:p-10">
                                <h2 className="font-serif text-2xl text-forest sm:text-3xl mb-6">
                                    Invia un messaggio
                                </h2>
                                <form className="flex flex-col gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label htmlFor="name" className="text-sm font-bold tracking-wide text-sage">
                                            NOME E COGNOME
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            required
                                            className="w-full rounded-[10px] border border-stone/20 bg-cream/30 px-4 py-3 text-stone focus:border-sage focus:outline-none"
                                            placeholder="Inserisci il tuo nome"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label htmlFor="email" className="text-sm font-bold tracking-wide text-sage">
                                            EMAIL
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            required
                                            className="w-full rounded-[10px] border border-stone/20 bg-cream/30 px-4 py-3 text-stone focus:border-sage focus:outline-none"
                                            placeholder="Inserisci la tua email"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label htmlFor="phone" className="text-sm font-bold tracking-wide text-sage">
                                            TELEFONO
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            className="w-full rounded-[10px] border border-stone/20 bg-cream/30 px-4 py-3 text-stone focus:border-sage focus:outline-none"
                                            placeholder="Inserisci il tuo numero"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label htmlFor="message" className="text-sm font-bold tracking-wide text-sage">
                                            MESSAGGIO
                                        </label>
                                        <textarea
                                            id="message"
                                            rows={5}
                                            required
                                            className="w-full rounded-[10px] border border-stone/20 bg-cream/30 px-4 py-3 text-stone focus:border-sage focus:outline-none resize-none"
                                            placeholder="Scrivi qui la tua richiesta (es. giorni preferiti, specializzazione...)"
                                        ></textarea>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <input
                                            type="checkbox"
                                            id="gdpr"
                                            required
                                            className="mt-1 h-4 w-4 rounded border-stone/20 text-sage focus:ring-sage"
                                        />
                                        <label htmlFor="gdpr" className="text-xs leading-relaxed text-stone-soft">
                                            Acconsento al trattamento dei dati personali per le finalità di contatto secondo la privacy policy di questo sito.
                                        </label>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full rounded-[10px] bg-sage py-4 font-semibold text-cream transition-colors hover:bg-forest"
                                    >
                                        INVIA MESSAGGIO
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
