import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Snowflake } from "lucide-react";

export function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="relative">
                        <Snowflake className="h-6 w-6 text-brand-400 transition-transform group-hover:rotate-180 duration-700" />
                        <div className="absolute inset-0 bg-brand-400/20 blur-lg rounded-full" />
                    </div>
                    <span className="font-bold text-xl tracking-tight text-white">IceCrawl</span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <Link href="#features" className="text-sm text-zinc-400 hover:text-white transition-colors">Features</Link>
                    <Link href="#how-it-works" className="text-sm text-zinc-400 hover:text-white transition-colors">How it Works</Link>
                    <Link href="#pricing" className="text-sm text-zinc-400 hover:text-white transition-colors">Pricing</Link>
                    <Link href="#docs" className="text-sm text-zinc-400 hover:text-white transition-colors">Docs</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/login" className="text-sm text-zinc-400 hover:text-white transition-colors hidden sm:block">
                        Log in
                    </Link>
                    <Button size="sm" className="font-semibold">
                        Get Started
                    </Button>
                </div>
            </div>
        </nav>
    );
}
