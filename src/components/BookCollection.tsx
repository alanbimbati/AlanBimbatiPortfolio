"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { LayoutGrid, List, Search } from "lucide-react";
import { books, shelves, type Book, type Shelf } from "@/data/books";
import { cn } from "@/lib/utils";

type View = "covers" | "list";

const shelfById = Object.fromEntries(shelves.map((s) => [s.id, s])) as Record<string, Shelf>;

const matches = (book: Book, query: string) => {
    const haystack = [book.title, book.original, book.author, book.series, String(book.year ?? "")]
        .join(" ")
        .toLowerCase();
    return haystack.includes(query);
};

const Cover = ({ book, shelf, index }: { book: Book; shelf: Shelf; index: number }) => (
    <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.04 }}
        className="group flex flex-col"
    >
        <div
            className="relative aspect-[2/3] overflow-hidden rounded-r-md rounded-l-sm shadow-[6px_8px_20px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:-translate-y-2 group-hover:-rotate-1"
            style={{ background: `linear-gradient(155deg, ${shelf.from}, ${shelf.to})` }}
        >
            {/* Spine crease and page edge, so a gradient reads as a physical book. */}
            {book.cover && (
                <Image
                    src={book.cover}
                    alt={`Copertina di ${book.title}`}
                    fill
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 45vw"
                    className="object-cover"
                />
            )}
            <div className="absolute inset-y-0 left-0 z-10 w-3 bg-gradient-to-r from-black/50 via-white/10 to-transparent" />
            <div className="absolute inset-y-1 right-0 z-10 w-[3px] bg-white/20" />
            {!book.cover && <div className="flex h-full flex-col justify-between p-4 pl-6">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/60">
                    {book.series ?? shelf.name}
                </span>
                <h3
                    lang="it"
                    className={cn(
                        "hyphens-auto break-words font-serif font-bold leading-tight text-white drop-shadow",
                        book.title.length > 24 ? "text-base sm:text-lg" : "text-lg sm:text-xl"
                    )}
                >
                    {book.title}
                </h3>
                <span className="text-xs font-medium text-white/80">{book.author}</span>
            </div>}
        </div>
        <div className="mt-3 space-y-0.5">
            <p className="text-sm font-semibold leading-snug text-white">{book.title}</p>
            <p className="text-xs text-gray-400">
                {book.author}
                {book.year && <span className="text-gray-600"> · {book.year}</span>}
            </p>
        </div>
    </motion.article>
);

const Row = ({ book, shelf }: { book: Book; shelf: Shelf }) => (
    <li className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-0.5 border-b border-white/5 py-3 sm:grid-cols-[3.5rem_1fr_auto]">
        <span className="font-mono text-xs text-gray-500">{book.year ?? "—"}</span>
        <div className="min-w-0">
            <p className="font-semibold text-white">{book.title}</p>
            <p className="text-sm text-gray-400">
                {book.author}
                {book.original && <span className="italic text-gray-600"> · {book.original}</span>}
            </p>
        </div>
        <span
            className="col-start-2 justify-self-start rounded-full border px-2.5 py-0.5 text-[11px] font-mono sm:col-start-auto sm:justify-self-end"
            style={{ borderColor: `${shelf.from}80`, color: shelf.from === "#F7931A" ? shelf.from : "#d1d5db" }}
        >
            {shelf.name}
        </span>
    </li>
);

export const BookCollection = () => {
    const [query, setQuery] = useState("");
    const [activeShelf, setActiveShelf] = useState<string>("all");
    const [view, setView] = useState<View>("covers");

    const visible = useMemo(() => {
        const q = query.trim().toLowerCase();
        return books.filter((b) => (activeShelf === "all" || b.shelf === activeShelf) && (!q || matches(b, q)));
    }, [query, activeShelf]);

    const countFor = (id: string) => books.filter((b) => b.shelf === id).length;
    const visibleShelves = shelves.filter((s) => visible.some((b) => b.shelf === s.id));

    return (
        <div className="w-full">
            <div className="sticky top-[65px] z-30 -mx-4 mb-10 border-b border-white/5 bg-black/70 px-4 py-4 backdrop-blur-md">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <label className="relative block w-full lg:max-w-xs">
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Cerca titolo o autore"
                            className="w-full rounded-lg border border-white/10 bg-white/5 py-2 pl-9 pr-3 text-sm text-white placeholder:text-gray-500 focus:border-bitcoin-orange/60 focus:outline-none"
                        />
                    </label>
                    <div className="flex flex-wrap items-center gap-2">
                        {[{ id: "all", name: "Tutti", count: books.length }, ...shelves.map((s) => ({ id: s.id, name: s.name, count: countFor(s.id) }))].map(
                            (chip) => (
                                <button
                                    key={chip.id}
                                    onClick={() => setActiveShelf(chip.id)}
                                    className={cn(
                                        "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                                        activeShelf === chip.id
                                            ? "border-bitcoin-orange bg-bitcoin-orange/15 text-bitcoin-orange"
                                            : "border-white/10 text-gray-400 hover:border-white/30 hover:text-white"
                                    )}
                                >
                                    {chip.name} <span className="ml-1 font-mono opacity-60">{chip.count}</span>
                                </button>
                            )
                        )}
                        <div className="ml-auto flex rounded-lg border border-white/10 p-0.5 lg:ml-4">
                            {(["covers", "list"] as const).map((v) => {
                                const Icon = v === "covers" ? LayoutGrid : List;
                                return (
                                    <button
                                        key={v}
                                        onClick={() => setView(v)}
                                        aria-label={v === "covers" ? "Copertine" : "Elenco"}
                                        aria-pressed={view === v}
                                        className={cn(
                                            "flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs transition-colors",
                                            view === v ? "bg-white/10 text-white" : "text-gray-500 hover:text-white"
                                        )}
                                    >
                                        <Icon className="h-3.5 w-3.5" />
                                        <span className="hidden sm:inline">{v === "covers" ? "Copertine" : "Elenco"}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {visible.length === 0 && (
                <p className="py-20 text-center font-mono text-sm text-gray-500">Nessun libro trovato.</p>
            )}

            {view === "covers" ? (
                <div className="space-y-16">
                    {visibleShelves.map((shelf) => (
                        <section key={shelf.id} id={shelf.id} className="scroll-mt-40">
                            <header className="mb-6 flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                                <div>
                                    <h2 className="text-2xl font-bold tracking-tight text-white">{shelf.name}</h2>
                                    <p className="text-sm text-gray-500">{shelf.tagline}</p>
                                </div>
                                <span className="font-mono text-xs text-gray-500">
                                    {(() => {
                                        const n = visible.filter((b) => b.shelf === shelf.id).length;
                                        return `${n} ${n === 1 ? "libro" : "libri"}`;
                                    })()}
                                </span>
                            </header>
                            <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                                {visible
                                    .filter((b) => b.shelf === shelf.id)
                                    .map((book, i) => (
                                        <Cover key={book.title} book={book} shelf={shelf} index={i} />
                                    ))}
                            </div>
                            {/* The wooden ledge the books stand on. */}
                            <div className="mt-6 h-2 rounded-sm bg-gradient-to-b from-white/10 to-transparent" />
                        </section>
                    ))}
                </div>
            ) : (
                <ul className="mx-auto max-w-4xl">
                    {visible.map((book) => (
                        <Row key={book.title} book={book} shelf={shelfById[book.shelf]} />
                    ))}
                </ul>
            )}
        </div>
    );
};
