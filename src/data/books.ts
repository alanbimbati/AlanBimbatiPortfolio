export type Shelf = {
    id: string;
    name: string;
    tagline: string;
    // Two cover colours for the generated gradient covers of this shelf.
    from: string;
    to: string;
};

export type Book = {
    title: string;
    original?: string;
    author: string;
    year?: number;
    shelf: Shelf["id"];
    series?: string;
};

export const shelves: Shelf[] = [
    { id: "fantasy", name: "Fantasy", tagline: "Robot, universi paralleli e daimon", from: "#3b1d6e", to: "#0f3b5c" },
    { id: "bitcoin", name: "Bitcoin", tagline: "Moneta sana, dal protocollo al villaggio", from: "#F7931A", to: "#7a3d00" },
    { id: "privacy", name: "Privacy", tagline: "Crittografia, sorveglianza e sovranità", from: "#00a32a", to: "#06281a" },
    { id: "austriaca", name: "Economia austriaca", tagline: "La moneta senza monopolio", from: "#8c6a2f", to: "#2b1f0c" },
    { id: "politica", name: "Politica", tagline: "Distopie che sembrano cronaca", from: "#8b1e1e", to: "#1f0a0a" },
    { id: "psichedelici", name: "Psichedelici", tagline: "Molecole e piante che aprono la mente", from: "#b0247a", to: "#2a1a6e" },
];

export const books: Book[] = [
    { title: "Io, robot", original: "I, Robot", author: "Isaac Asimov", year: 1950, shelf: "fantasy", series: "Ciclo dei robot" },
    { title: "Il secondo libro dei robot", original: "The Rest of the Robots", author: "Isaac Asimov", year: 1964, shelf: "fantasy", series: "Ciclo dei robot" },
    { title: "Abissi d'acciaio", original: "The Caves of Steel", author: "Isaac Asimov", year: 1954, shelf: "fantasy", series: "Ciclo dei robot" },
    { title: "Il sole nudo", original: "The Naked Sun", author: "Isaac Asimov", year: 1957, shelf: "fantasy", series: "Ciclo dei robot" },
    { title: "I robot dell'alba", original: "The Robots of Dawn", author: "Isaac Asimov", year: 1983, shelf: "fantasy", series: "Ciclo dei robot" },
    { title: "I robot e l'impero", original: "Robots and Empire", author: "Isaac Asimov", year: 1985, shelf: "fantasy", series: "Ciclo dei robot" },
    { title: "La bussola d'oro", original: "Northern Lights", author: "Philip Pullman", year: 1995, shelf: "fantasy", series: "Queste oscure materie" },
    { title: "La lama sottile", original: "The Subtle Knife", author: "Philip Pullman", year: 1997, shelf: "fantasy", series: "Queste oscure materie" },
    { title: "Il cannocchiale d'ambra", original: "The Amber Spyglass", author: "Philip Pullman", year: 2000, shelf: "fantasy", series: "Queste oscure materie" },

    { title: "The Bitcoin Standard", author: "Saifedean Ammous", year: 2018, shelf: "bitcoin" },
    { title: "The Fiat Standard", author: "Saifedean Ammous", year: 2021, shelf: "bitcoin" },
    { title: "Villaggio Bitcoin", author: "Valerio Dalla Costa", year: 2022, shelf: "bitcoin" },
    { title: "Mastering Bitcoin", author: "Andreas M. Antonopoulos", year: 2014, shelf: "bitcoin" },
    { title: "Mastering the Lightning Network", author: "A. M. Antonopoulos, O. Osuntokun, R. Pickhardt", year: 2021, shelf: "bitcoin" },
    { title: "To The Mooon", author: "Alan Bimbati", shelf: "bitcoin" },

    { title: "The Praxeology of Privacy", author: "Max Hillebrand", year: 2026, shelf: "privacy" },
    { title: "Errore di sistema", original: "Permanent Record", author: "Edward Snowden", year: 2019, shelf: "privacy" },
    { title: "L'individuo sovrano", original: "The Sovereign Individual", author: "J. D. Davidson, W. Rees-Mogg", year: 1997, shelf: "privacy" },

    { title: "La denazionalizzazione della moneta", original: "Denationalisation of Money", author: "Friedrich A. von Hayek", year: 1976, shelf: "austriaca" },

    { title: "1984", original: "Nineteen Eighty-Four", author: "George Orwell", year: 1949, shelf: "politica" },
    { title: "Il mondo nuovo", original: "Brave New World", author: "Aldous Huxley", year: 1932, shelf: "politica" },

    { title: "LSD, il mio bambino difficile", original: "LSD – Mein Sorgenkind", author: "Albert Hofmann", year: 1979, shelf: "psichedelici" },
    { title: "Canapa, una storia incredibile", author: "Matteo Gracis", year: 2019, shelf: "psichedelici" },
];
