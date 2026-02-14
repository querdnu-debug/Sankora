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
                primary: {
                    DEFAULT: "#ee652b",
                    hover: "#d5541e",
                    dark: "#d5541e",
                },
                background: {
                    light: "#f8f6f6",
                    dark: "#221510",
                },
                surface: {
                    light: "#ffffff",
                    dark: "#2c2420",
                },
                sand: {
                    light: "#F5F2EB",
                    dark: "#1c120e",
                }
            },
            fontFamily: {
                lexend: ['Lexend', 'sans-serif'],
                display: ['Lexend', 'sans-serif'],
            },
            boxShadow: {
                'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
            }
        },
    },
    plugins: [],
}
