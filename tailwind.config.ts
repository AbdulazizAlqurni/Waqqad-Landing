import type { Config } from "tailwindcss";

// Waqqad visual identity v2.0 (see the brand kit's waqqad.tailwind.preset.cjs).
// Amber is intentionally NOT exposed as a utility colour: it belongs to the logo spark only.
export default {
	darkMode: ["class"],
	content: [
		"./index.html",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: {
				DEFAULT: '1.5rem',
				lg: '2rem',
			},
			screens: {
				sm: '640px',
				md: '768px',
				lg: '1024px',
				xl: '1200px',
				'2xl': '1200px'
			}
		},
		extend: {
			fontFamily: {
				arabic: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
				latin: ['"IBM Plex Sans"', 'Arial', 'sans-serif'],
				sans: ['"IBM Plex Sans Arabic"', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
			},
			// The brand uses 400 / 500 / 600 only (no thin weights, nothing heavier than 600).
			fontWeight: {
				thin: '400',
				extralight: '400',
				light: '400',
				bold: '600',
				extrabold: '600',
				black: '600',
			},
			colors: {
				navy: {
					DEFAULT: 'hsl(var(--navy) / <alpha-value>)',
					700: 'hsl(var(--navy-700) / <alpha-value>)',
					500: 'hsl(var(--navy-500) / <alpha-value>)',
					300: 'hsl(var(--navy-300) / <alpha-value>)',
					200: 'hsl(var(--navy-200) / <alpha-value>)',
					100: 'hsl(var(--navy-100) / <alpha-value>)',
				},
				teal: {
					DEFAULT: 'hsl(var(--teal) / <alpha-value>)',
					50: 'hsl(var(--teal-50) / <alpha-value>)',
				},
				mist: 'hsl(var(--mist) / <alpha-value>)',
				success: '#166534',
				warning: '#B45309',
				error: '#B42318',
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			boxShadow: {
				// Named wq-card so it does not collide with the shadcn `card` colour (shadow-card would tint the shadow).
				'wq-card': '0 1px 2px rgba(11,31,58,.06), 0 8px 24px rgba(11,31,58,.06)',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			transitionTimingFunction: {
				'wq-out': 'cubic-bezier(.16,1,.3,1)',
				'wq-logo': 'cubic-bezier(.35,0,.2,1)',
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				'fade-in': {
					'0%': { opacity: '0', transform: 'translateY(16px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.6s cubic-bezier(.16,1,.3,1) both'
			}
		}
	},
	plugins: [],
} satisfies Config;
