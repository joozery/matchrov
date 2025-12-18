/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#1a1d2e',
                    dark: '#252938',
                    light: '#2d3348',
                },
                accent: {
                    cyan: '#4dd4d4',
                    purple: '#6b5dd3',
                    gold: '#ffd700',
                    pink: '#ff6b9d',
                },
            },
            fontFamily: {
                sans: ['Noto Sans Thai', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
