const colors = require('tailwindcss/colors');

module.exports = {
	content: ['./src/**/*.{js,jsx,ts,tsx}'],
	darkMode: 'class',
	theme: {
		extend: {
			fontFamily: {
				sans: ['GeneralSans-Variable', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
			},
			keyframes: {
				'fade-up': {
					'0%': { opacity: '0', transform: 'translateY(12px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
			},
			animation: {
				'fade-up': 'fade-up 0.7s ease-out both',
			},
			colors: {
				ink: '#070b14',
				// Dusty (muted) indigo: used only for the gradients (name, logo, photo, page glows).
				dusty: {
					300: '#b0b4de',
					400: '#8f95cf',
					500: '#7c82c4',
					600: '#5b60aa',
					700: '#4b4f9e',
				},
				'primary-light': '#F7F8FC',
				'secondary-light': '#FFFFFF',
				'ternary-light': '#f6f7f8',

				'primary-dark': '#0D2438',
				'secondary-dark': '#102D44',
				'ternary-dark': '#1E3851',
			},
			container: {
				padding: {
					DEFAULT: '1rem',
					sm: '2rem',
					lg: '5rem',
					xl: '6rem',
					'2xl': '8rem',
				},
			},
		},
	},
	variants: {
		extend: { opacity: ['disabled'] },
	},
	plugins: ['@tailwindcss/forms'],
};
