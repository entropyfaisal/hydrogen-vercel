/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",      // App Router
    "./src/components/**/*.{js,ts,jsx,tsx}" // Your components
  ],
  theme: {
  	extend: {
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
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
  			},
			"primary-green-dark": "#B3CCB3",
        "primary-green-dark-active": "#E7EEE7",
        "primary-green-dark-hover": "#C8DAC8",
        "primary-green-light": "#113111",
        "primary-green-light-active": "#194819",
        "primary-green-light-hover": "#143D14",
        "primary-green-normal": "#478547",
        "primary-green-normal-active": "#619461",
        "primary-green-normal-hover": "#478547",
        "primary-green-subtle-background": "rgba(38,110,38,0.15)",

        "secondary-blue-dark": "#BAD2D8",
        "secondary-blue-dark-active": "#E9F0F2",
        "secondary-blue-dark-hover": "#CEDFE4",
        "secondary-blue-light": "#1A3942",
        "secondary-blue-light-active": "#26535F",
        "secondary-blue-light-hover": "#204750",
        "secondary-blue-normal": "#3A8092",
        "secondary-blue-normal-active": "#6FA2AE",
        "secondary-blue-normal-hover": "#5793A2",
        "secondary-blue-subtle-background": "#E9F0F2",

        "tertiary-purple-dark": "#C1C3DC",
        "tertiary-purple-dark-active": "#EBEBF4",
        "tertiary-purple-dark-hover": "#D1D3E6",
        "tertiary-purple-light": "#212445",
        "tertiary-purple-light-active": "#2F3465",
        "tertiary-purple-light-hover": "#272B53",
        "tertiary-purple-normal": "#49509C",
        "tertiary-purple-normal-active": "#787DB5",
        "tertiary-purple-normal-hover": "#646AAA",
        "tertiary-purple-subtle-background": "rgba(73,80,156,0.15)",

        "text-main-text": "#141414",
        "text-sub-text": "#2D2D2D",
        "text-inverse-text": "#FAFAFA",
        "text-sub-text-dark": "#484747",
        "text-sub-text-dark-2": "#807F7F",
        "text-sub-text-light": "#5E5E5E",

        "backgrounds-globe-background": "#FFFFFF",
        "backgrounds-main-background": "#FFFFFF",
        "backgrounds-medium": "#F7F7F7",
        "backgrounds-medium-2": "#E8E8E8",
        "backgrounds-sub-light": "#F0F0F0",
        "backgrounds-main-light": "#C4C4C4",
        "backgrounds-main-light-hover": "#575757",
        "backgrounds-white-background": "#3D3C3C",
        "backgrounds-white-hover": "#171717",
        "backgrounds-white-clicked": "#1C1C1C",
        "backgrounds-lighter": "#BABABA",
        "backgrounds-extra-lighter": "#A6A6A6",
        "backgrounds-great-extra-lighter": "#6B6B6B",
        "backgrounds-subtle-background": "rgba(204,204,204,0.25)",
        "backgrounds-subtle-fill": "#E8E8E8",
        "backgrounds-subtle-fill-linear-use": "rgba(232,232,232,0.00)",
        "backgrounds-drawer-subtle-background": "rgba(227,227,227,0.50)",
        "backgrounds-field-fill": "rgba(222,222,222,0.00)",

        "borders-main-light": "#5C5C5C",
        "borders-sub-light": "#E1E1E1",
        "borders-main-dark": "#666464",
        "borders-sub-dark": "#DEDEDE",
        "borders-sub-dark-2": "#DEDEDE",
        "borders-main-dark-3": "#C2C2C2",
        "borders-main-dark-4": "#666464",
        "borders-main-dark-5": "#C2C2C2",
        "borders-heavy-border-light": "#737373",
        "borders-white": "#1C1C1C",

        "icons-main-light": "#5C5C5C",
        "icons-heavy-light": "#737373",
        "icons-sub-light": "#C2C2C2",
        "icons-sub-heavy": "#737373",
        "icons-main-dark": "#666464",
        "icons-main-dark-3": "#C2C2C2",
        "icons-sub-dark": "#DEDEDE",
        "icons-white-clicked": "#1C1C1C",
        "icons-white-hover": "#171717",
        "icons-white-background": "#3D3C3C",

        "status-subtle-green": "#ECFDF5",
        "status-green": "#059669",
        "status-yellow": "#D97706",
        "status-subtle-red": "#FEF2F2",
        "status-red": "#DC2626",
        "status-subtle-yellow": "#FFFBEB",
        "status-blue": "#007AFF"
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}

