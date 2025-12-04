import Link from "next/link";
import { Snowflake, Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
                    <div className="col-span-2 lg:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4 group">
                            <Snowflake className="h-6 w-6 text-brand-400 group-hover:rotate-180 transition-transform duration-700" />
                            <span className="font-bold text-xl text-white">IceCrawl</span>
                        </Link>
                        <p className="text-zinc-400 max-w-sm mb-6">
                            The most powerful web scraping and crawling platform for developers.
                            Turn websites into data in seconds.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="text-zinc-400 hover:text-white transition-colors">
                                <Github className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-zinc-400 hover:text-white transition-colors">
                                <Twitter className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-zinc-400 hover:text-white transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-4">Product</h4>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-zinc-400 hover:text-brand-400 transition-colors">Features</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-brand-400 transition-colors">Pricing</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-brand-400 transition-colors">API</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-brand-400 transition-colors">Integration</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-4">Resources</h4>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-zinc-400 hover:text-brand-400 transition-colors">Documentation</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-brand-400 transition-colors">Blog</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-brand-400 transition-colors">Community</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-brand-400 transition-colors">Help Center</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-4">Company</h4>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-zinc-400 hover:text-brand-400 transition-colors">About</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-brand-400 transition-colors">Careers</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-brand-400 transition-colors">Legal</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-brand-400 transition-colors">Contact</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-zinc-500 text-sm">
                        © {new Date().getFullYear()} IceCrawl Inc. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-zinc-500">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
