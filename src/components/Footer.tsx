export const Footer = () => (
    <footer className="border-t border-line bg-ink-2">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-5 py-8 font-mono text-xs uppercase tracking-[0.14em] text-dim md:flex-row md:justify-between md:px-0">
            <p>© {new Date().getFullYear()} Alan Bimbati · Niente cookie, niente tracker</p>
            <p>Costruito con Bitcoin e satoshi</p>
        </div>
    </footer>
);
