const HIGHLIGHTS = [
    "Studi arredati e pronti all’uso",
    "Posizione centrale e ben collegata",
    "Nessun costo di gestione o allestimento",
];

export default function HighlightsStrip() {
    return (
        <section className="border-y border-stone/10 bg-white py-10">
            <div className="mx-auto flex max-w-360 flex-col justify-between divide-y divide-stone/10 md:flex-row md:divide-y-0 md:divide-x">
                {HIGHLIGHTS.map((item, idx) => (
                    <div
                        key={idx}
                        className="flex flex-1 items-center justify-center py-6 text-center px-4 md:py-0"
                    >
                        <p className="text-xl font-medium text-forest">
                            {item}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
