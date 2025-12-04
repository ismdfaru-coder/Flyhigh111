import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 bg-zinc-950 relative">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 space-y-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-white">
                            Integration in <span className="text-brand-400">seconds</span>, <br />
                            not hours.
                        </h2>
                        <p className="text-lg text-zinc-400">
                            Our API is designed to be dead simple. Just send a URL and get back clean data. No complex configuration required.
                        </p>

                        <div className="space-y-6">
                            {[
                                "Get your API key from the dashboard",
                                "Send a POST request with your target URL",
                                "Receive clean JSON or Markdown response"
                            ].map((step, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="h-8 w-8 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-400 font-bold text-sm border border-brand-500/30">
                                        {i + 1}
                                    </div>
                                    <p className="text-zinc-300">{step}</p>
                                </div>
                            ))}
                        </div>

                        <Button variant="outline" className="mt-4">
                            Read the Docs <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>

                    <div className="flex-1 w-full">
                        <div className="relative rounded-xl bg-[#0d1117] border border-zinc-800 p-6 shadow-2xl">
                            <div className="flex gap-2 mb-4">
                                <div className="h-3 w-3 rounded-full bg-red-500/20" />
                                <div className="h-3 w-3 rounded-full bg-yellow-500/20" />
                                <div className="h-3 w-3 rounded-full bg-green-500/20" />
                            </div>

                            <div className="space-y-2 font-mono text-sm">
                                <div className="text-zinc-500"># Install the SDK</div>
                                <div className="text-zinc-300">npm install @icecrawl/sdk</div>
                                <br />
                                <div className="text-zinc-500"># Scrape a page</div>
                                <div className="text-purple-400">import</div>
                                <div className="text-zinc-300">
                                    <span className="text-purple-400">import</span> {"{ IceCrawl }"} <span className="text-purple-400">from</span> <span className="text-green-400">'@icecrawl/sdk'</span>;
                                </div>
                                <br />
                                <div className="text-zinc-300">
                                    <span className="text-purple-400">const</span> client = <span className="text-purple-400">new</span> IceCrawl(<span className="text-green-400">'API_KEY'</span>);
                                </div>
                                <br />
                                <div className="text-zinc-300">
                                    <span className="text-purple-400">const</span> result = <span className="text-purple-400">await</span> client.scrape(<span className="text-green-400">'https://example.com'</span>);
                                </div>
                                <br />
                                <div className="text-blue-400">console.log(result.markdown);</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
