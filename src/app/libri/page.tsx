import type { Metadata } from "next";
import Link from "next/link";
import { BookCollection } from "@/components/BookCollection";
import { books, shelves } from "@/data/books";

export const metadata: Metadata = {
    title: "Libreria | Alan Bimbati",
    description: "I libri che mi hanno formato: Bitcoin, privacy, economia austriaca, politica, psichedelici e fantasy.",
};

export default function LibriPage() {
    return (
        <main className="relative z-10 mx-auto min-h-screen w-full max-w-7xl px-4 pb-24 pt-28">
            <Link href="/" className="font-mono text-xs text-gray-500 transition-colors hover:text-bitcoin-orange">
                ← Torna alla home
            </Link>
            <header className="mb-10 mt-6 max-w-2xl">
                <h1 className="text-5xl font-display font-black tracking-[-0.04em] text-paper sm:text-6xl">
                    La libreria<span className="text-bitcoin-orange">_</span>
                </h1>
                <p className="mt-4 text-gray-400">
                    I libri che hanno plasmato il mio modo di vedere moneta, libertà e coscienza.{" "}
                    <span className="font-mono text-sm text-gray-500">
                        {books.length} libri · {shelves.length} scaffali
                    </span>
                </p>
            </header>
            <BookCollection />
        </main>
    );
}
