const SPACES = [
    {
        title: "Sala d’attesa",
        description:
            "Uno spazio riservato, luminoso e curato nei dettagli, pensato per accogliere i pazienti in un clima di tranquillità.",
    },
    {
        title: "Studio colloquio",
        description:
            "Un ambiente elegante e funzionale, arredato con cura e progettato per favorire ascolto, riservatezza e comfort.",
    },
    {
        title: "Finiture curate",
        description:
            "Parquet in rovere, illuminazione calda e arredi moderni per creare un ambiente professionale, accogliente e armonioso.",
    },
];

export default function GliSpazi() {
    return (
        <section id="gli-spazi" className="mx-auto max-w-360 px-6 py-20 sm:px-10">
            <div className="mx-auto mb-14 max-w-2xl text-center">
                <p className="text-sm font-bold tracking-wide text-sage">
                    GLI SPAZI
                </p>
                <h2 className="mt-3 font-serif text-3xl text-forest sm:text-4xl">
                    Studi professionali accoglienti e funzionali
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-stone-soft">
                    Ogni ambiente è stato progettato per offrire comfort,
                    privacy e professionalità.
                </p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {SPACES.map((space) => (
                    <article
                        key={space.title}
                        className="overflow-hidden rounded-2xl border border-stone/10 bg-white"
                    >
                        <div className="relative flex aspect-[411/253] w-full items-center justify-center bg-gradient-to-br from-sage/15 to-forest/10">
                            <span className="text-sm text-sage/60">
                                Foto in arrivo
                            </span>
                        </div>
                        <div className="p-6 text-center">
                            <h3 className="font-serif text-2xl text-stone">
                                {space.title}
                            </h3>
                            <p className="mt-3 text-base leading-relaxed text-stone-soft">
                                {space.description}
                            </p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
