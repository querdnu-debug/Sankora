/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#d3691d", // Sankora Orange
                secondary: "#F2CC8F",
                "background-light": "#F4F1DE",
                "background-dark": "#0a0a0a",
                "surface-dark": "#141414",
                "surface-light": "#FFFFFF",
            },
            fontFamily: {
                lexend: ['Lexend', 'sans-serif'],
                display: ['Lexend', 'sans-serif'],
            },
            borderRadius: {
                DEFAULT: "8px",
            },
        },
    },
    plugins: [],
}
