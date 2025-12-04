import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Footer } from "@/components/layout/footer";

export default function Home() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-brand-500/30">
            <Navbar />
            <Hero />
            <Features />
            <HowItWorks />
            <Footer />
        </main>
    );
}
