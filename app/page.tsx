import Header from "./components/header";
import Hero from "./components/hero";
import HighlightsStrip from "./components/highlights-strip";
import GliSpazi from "./components/gli-spazi";
import CosaComprende from "./components/cosa-comprende";
import Posizione from "./components/posizione";
import DisponibiliCta from "./components/disponibili-cta";
import Footer from "./components/footer";

export default function Home() {
    return (
        <div className="flex flex-1 flex-col">
            <Header />
            <main className="flex flex-1 flex-col">
                <Hero />
                <HighlightsStrip />
                <GliSpazi />
                <CosaComprende />
                <Posizione />
                <DisponibiliCta />
            </main>
            <Footer />
        </div>
    );
}
