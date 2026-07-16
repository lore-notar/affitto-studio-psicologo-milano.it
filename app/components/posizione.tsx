import Image from "next/image";
import { siteConfig } from "../config";

const HIGHLIGHTS = [
    "A poche fermate dal Duomo",
    "A pochi metri dalla fermata del passante ferroviario Porta Romana",
    "Facilmente raggiungibile dalla stazione di Milano Rogoredo",
    "Quartiere servito e in continua crescita",
];

export default function Posizione() {
    return (
        <section id="posizione" className="mx-auto max-w-360 px-6 py-20 sm:px-10">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <div className="flex flex-col gap-6">
                    <p className="text-sm font-bold tracking-wide text-sage">
                        LA POSIZIONE
                    </p>
                    <h2 className="font-serif text-3xl text-forest sm:text-4xl">
                        Nel cuore di Milano Scalo Romana
                    </h2>
                    <p className="text-lg leading-relaxed text-stone">
                        Lo studio si trova a pochi passi dalla fermata Brenta
                        (M3), in Via Corso Lodi 102, in una zona in forte
                        sviluppo, ricca di servizi e facilmente raggiungibile
                        da tutta Milano.
                    </p>
                    <ul className="flex flex-col gap-4">
                        {HIGHLIGHTS.map((item) => (
                            <li key={item} className="flex items-start gap-3">
                                <Image
                                    src="/icons/check.svg"
                                    alt=""
                                    width={22}
                                    height={22}
                                    aria-hidden="true"
                                    className="mt-1 shrink-0"
                                />
                                <span className="text-lg text-stone">
                                    {item}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl">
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
        </section>
    );
}
