import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                background: '#0B0A09',
                ink: { DEFAULT: '#0B0A09', 2: '#141210', 3: '#1C1916' },
                line: '#2A2622',
                paper: '#F3EEE6',
                muted: '#A39C93',
                dim: '#857E76',
                btc: { DEFAULT: '#F7931A', light: '#FFB347', ember: '#C2410C' },
                'bitcoin-orange': '#F7931A',
                'cyber-green': '#3DDC84',
            },
            fontFamily: {
                display: ['var(--font-display)', 'system-ui', 'sans-serif'],
                sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
                mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
            },
            keyframes: {
                marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
            },
            animation: {
                marquee: 'marquee 40s linear infinite',
                'marquee-slow': 'marquee 90s linear infinite',
            },
        },
    },
    plugins: [],
}
export default config
