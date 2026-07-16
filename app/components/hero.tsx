import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <section id="top" className="mx-auto max-w-360 px-6 pt-12 pb-20 sm:px-10 sm:pt-16">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <div className="flex flex-col gap-8">
                    <h1 className="font-serif text-4xl leading-tight text-forest sm:text-5xl">
                        Il tuo studio professionale in Corso Lodi
                    </h1>
                    <div className="flex flex-col gap-5">
                        <p className="text-xl leading-relaxed text-sage">
                            Uno spazio progettato per offrire ai professionisti
                            un ambiente elegante, riservato e funzionale, dove
                            accogliere i propri pazienti con serenità.
                        </p>
                        <p className="text-lg leading-relaxed text-sage">
                            In Corso Lodi, vicino a Milano Scalo Romana e lungo
                            la linea M3, studi appena ristrutturati,
                            completamente arredati e inseriti in un contesto
                            silenzioso e professionale.
                            <br />
                            <br />
                            Una soluzione comoda per avviare o ampliare la
                            propria attività a Milano, senza occuparsi della
                            gestione e dell&rsquo;allestimento di uno studio.
                        </p>
                        <p className="text-lg leading-relaxed text-sage">
                            Ideali per psicologi, psicoterapeuti, psichiatri,
                            logopedisti e altri professionisti della salute.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-4">
                        <Link
                            href="/contatti"
                            className="flex items-center gap-2 rounded-[10px] bg-sage px-7 py-4 font-semibold text-cream transition-colors hover:bg-forest"
                        >
                            Richiedi informazioni
                            <span aria-hidden="true">→</span>
                        </Link>
                        <Link
                            href="https://wa.me/390000000000"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 rounded-[10px] border border-sage px-7 py-4 font-semibold text-sage transition-colors hover:bg-sage/10"
                        >
                            <Image
                                src="/icons/whatsapp.svg"
                                alt=""
                                width={20}
                                height={20}
                                aria-hidden="true"
                            />
                            Scrivici su Whatsapp
                        </Link>
                    </div>
                </div>
                <div className="relative aspect-[700/651] w-full overflow-hidden rounded-3xl">
                    <Image
                        src="/images/hero-studio.jpg"
                        alt="Studio professionale arredato con poltrone, scrivania e libreria"
                        fill
                        priority
                        className="object-cover"
                        sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                </div>
            </div>
        </section>
    );
}
