import type { Config } from "tailwindcss"

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#f2f2f2",
                dark: "#212121",
                cinza: "#2F3335",
                simplify: {
                    "100": "#3BD5B6",
                    "200": "#237E6D",
                },
            },
            animation: {
                "text-gradient": "text-gradient 1.5s linear infinite",
                flip: "flip 6s infinite steps(2, end)",
                rotate: "rotate 3s linear infinite both",
                shine: "shine 6s linear infinite",
                spinner: "spinner 1.2s linear infinite",
                blob: "blob 7s infinite",
            },
            keyframes: {
                "text-gradient": {
                    to: {
                        backgroundPosition: "200% center",
                    },
                },
                flip: {
                    to: {
                        transform: "rotate(360deg)",
                    },
                },
                rotate: {
                    to: {
                        transform: "rotate(90deg)",
                    },
                },
                spinner: {
                    "0%": {
                        opacity: "1",
                    },
                    "100%": {
                        opacity: "0.15",
                    },
                },
                shine: {
                    from: {
                        backgroundPosition: "0 0",
                    },
                    to: {
                        backgroundPosition: "-400% 0",
                    },
                },
                blob: {
                    "0%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                    "33%": {
                        transform: "translate(30px, -50px) scale(1.1)",
                    },
                    "66%": {
                        transform: "translate(-20px, 20px) scale(0.9)",
                    },
                    "100%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                },
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [require("@tailwindcss/typography")],
}
export default config
