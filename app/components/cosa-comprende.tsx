import Image from "next/image";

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
                            <Image
                                src="/icons/check-icon-2.svg"
                                alt="check"
                                width={24}
                                height={24}
                                aria-hidden="true"
                            />
                        </div>
                        <p className="text-sm text-stone-soft">{item}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
