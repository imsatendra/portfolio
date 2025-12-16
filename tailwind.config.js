/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: "rgb(var(--color-primary) / <alpha-value>)",
                secondary: "rgb(var(--color-secondary) / <alpha-value>)",
                accent: "rgb(var(--color-accent) / <alpha-value>)",
                "accent-glow": "rgb(var(--color-accent-glow) / <alpha-value>)",
                "dark-text": "rgb(var(--color-text-main) / <alpha-value>)",
                "dark-muted": "rgb(var(--color-text-muted) / <alpha-value>)",
                "border-color": "rgb(var(--color-border) / <alpha-value>)",
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            animation: {
                'spin-slow': 'spin 10s linear infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                }
            },
            boxShadow: {
                'neon': '0 0 5px theme("colors.accent"), 0 0 20px theme("colors.accent")',
                'neon-glow': '0 0 10px theme("colors.accent-glow"), 0 0 40px theme("colors.accent-glow")',
            }
        },
    },
    plugins: [],
}
