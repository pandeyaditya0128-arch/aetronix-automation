/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0f0f0f',
                accent: '#2b6cff',
                'accent-glow': 'rgba(43, 108, 255, 0.4)',
                textMain: '#f5f5f5',
                textMuted: '#a3a3a3',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
