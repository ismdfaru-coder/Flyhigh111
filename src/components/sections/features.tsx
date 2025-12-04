import { Globe, Zap, Shield, Code2, Database, Bot } from "lucide-react";

const features = [
    {
        icon: Globe,
        title: "Crawl Entire Websites",
        description: "Turn any website into a structured knowledge base. We handle sitemaps, subdomains, and pagination automatically."
    },
    {
        icon: Zap,
        title: "Lightning Fast",
        description: "Built on a distributed architecture to scrape thousands of pages per minute with low latency."
    },
    {
        icon: Shield,
        title: "Anti-Bot Bypass",
        description: "Smart proxy rotation and fingerprinting management to bypass Cloudflare, Akamai, and other protections."
    },
    {
        icon: Code2,
        title: "Clean Markdown",
        description: "Get content converted to clean, LLM-ready markdown. Perfect for RAG applications and AI training."
    },
    {
        icon: Database,
        title: "Structured Data",
        description: "Extract specific fields using CSS selectors or let our AI auto-detect schema from any page."
    },
    {
        icon: Bot,
        title: "LLM Ready",
        description: "Output optimized for vector databases and LLM context windows. No more HTML noise."
    }
];

export function Features() {
    return (
        <section id="features" className="py-24 bg-black relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />

            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Everything you need to <br />
                        <span className="text-brand-400">scrape the web</span>
                    </h2>
                    <p className="text-zinc-400">
                        Built for developers who need reliable, scalable, and clean data extraction.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group p-6 rounded-2xl bg-zinc-900/50 border border-white/5 hover:border-brand-500/30 transition-all duration-300 hover:bg-zinc-900/80"
                        >
                            <div className="h-12 w-12 rounded-lg bg-brand-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                <feature.icon className="h-6 w-6 text-brand-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                            <p className="text-zinc-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
