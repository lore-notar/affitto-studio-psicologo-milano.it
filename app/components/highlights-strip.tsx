// TODO: Figma tool-call quota ran out before this section's real content
// could be fetched (node 21485:25138, a 3-column strip between the hero and
// "Gli spazi"). Placeholder copy below should be replaced once available.
const HIGHLIGHTS = [
    "Studi arredati e pronti all’uso",
    "Posizione centrale e ben collegata",
    "Nessun costo di gestione o allestimento",
];

export default function HighlightsStrip() {
    return (
        <section className="border-y border-stone/10 bg-white">
            <div className="mx-auto grid max-w-360 grid-cols-1 gap-8 px-6 py-10 text-center sm:grid-cols-3 sm:px-10">
                {HIGHLIGHTS.map((item) => (
                    <p
                        key={item}
                        className="text-lg font-medium text-forest"
                    >
                        {item}
                    </p>
                ))}
            </div>
        </section>
    );
}
