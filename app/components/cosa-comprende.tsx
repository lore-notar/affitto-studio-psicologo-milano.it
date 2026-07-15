// TODO: Figma tool-call quota ran out before this section's real content/icons
// could be fetched (node 21485:25116, "COSA COMPRENDE"). Placeholder copy below
// should be replaced with the actual 8 items once design context is available.
const ITEMS = [
    "Wi-Fi ad alta velocità",
    "Utenze incluse",
    "Pulizie periodiche",
    "Arredi completi",
    "Sala d’attesa condivisa",
    "Climatizzazione",
    "Accesso autonomo",
    "Assistenza dedicata",
];

export default function CosaComprende() {
    return (
        <section
            id="caratteristiche"
            className="mx-auto max-w-360 px-6 py-16 sm:px-10"
        >
            <h2 className="text-center text-sm font-bold tracking-wide text-sage">
                COSA COMPRENDE
            </h2>
            <div className="mt-10 grid grid-cols-2 gap-8 text-center sm:grid-cols-4 lg:grid-cols-8">
                {ITEMS.map((item) => (
                    <div key={item} className="flex flex-col items-center gap-3">
                        <div className="flex size-14 items-center justify-center rounded-full bg-sage/10 text-sage">
                            <span className="size-5 rounded-full border-2 border-current" />
                        </div>
                        <p className="text-sm text-stone-soft">{item}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
