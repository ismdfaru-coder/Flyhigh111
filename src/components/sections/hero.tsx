"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Terminal, Copy, Check } from "lucide-react";
import { useState } from "react";

export function Hero() {
    const [copied, setCopied] = useState(false);
    const codeSnippet = `curl -X POST https://api.icecrawl.com/v1/scrape \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "url": "https://example.com"
  }'`;

    const copyToClipboard = () => {
        navigator.clipboard.writeText(codeSnippet);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-900/20 via-black to-black" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand-500/10 rounded-full blur-[120px] -z-10" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Text Content */}
                    <div className="flex-1 text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium mb-6">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                                </span>
                                v1.0 is now live
                            </div>

                            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                                Turn the Web <br />
                                into <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-500">Clean Data</span>
                            </h1>

                            <p className="text-lg text-zinc-400 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                                IceCrawl is the fastest way to scrape and crawl websites.
                                Get clean JSON data, markdown, or screenshots with a simple API.
                                Handle dynamic content, proxies, and anti-bot bypass automatically.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                                <Button size="lg" className="h-12 px-8 text-base">
                                    Start Scraping for Free
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                                <Button variant="outline" size="lg" className="h-12 px-8 text-base">
                                    View Documentation
                                </Button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Code/Visual Content */}
                    <div className="flex-1 w-full max-w-xl lg:max-w-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-cyan-500 rounded-2xl blur opacity-20" />
                            <div className="relative rounded-xl border border-white/10 bg-zinc-900/90 backdrop-blur-xl shadow-2xl overflow-hidden">
                                <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-white/5">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                                        <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
                                        <Terminal className="h-3 w-3" />
                                        bash
                                    </div>
                                </div>

                                <div className="p-6 font-mono text-sm overflow-x-auto">
                                    <div className="flex justify-between items-start">
                                        <pre className="text-zinc-300">
                                            <code>
                                                <span className="text-purple-400">curl</span> -X POST https://api.icecrawl.com/v1/scrape \<br />
                                                &nbsp;&nbsp;-H <span className="text-green-400">"Authorization: Bearer YOUR_API_KEY"</span> \<br />
                                                &nbsp;&nbsp;-d <span className="text-yellow-400">'{`\n    "url": "https://example.com"\n  `}'</span>
                                            </code>
                                        </pre>
                                        <button
                                            onClick={copyToClipboard}
                                            className="p-2 hover:bg-white/10 rounded-md transition-colors text-zinc-400 hover:text-white"
                                        >
                                            {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Elements */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -right-8 -bottom-8 p-4 rounded-xl border border-white/10 bg-zinc-900/80 backdrop-blur-md shadow-xl hidden sm:block"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                                    <div className="space-y-1">
                                        <div className="h-2 w-24 bg-zinc-700 rounded-full" />
                                        <div className="h-2 w-16 bg-zinc-800 rounded-full" />
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
