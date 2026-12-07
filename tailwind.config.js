/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // New ResQ Bangladesh Warm Light Humanitarian Palette
        resq: {
          bg: '#FAF8F4',
          bgSecondary: '#F4F1EA',
          surface: '#FFFFFF',
          text: '#24352F',
          textMuted: '#636E66',
          textSubtle: '#778078',
          accent: '#668B78',
          accentHover: '#527563',
          accentSoft: '#A7B9A5',
          sage: '#E8EFE7',
          mint: '#EDF4EF',
          cream: '#F3EBDD',
          border: '#E9E6DE',
          borderStrong: '#DCD7CC',
          emergency: '#D85B52',
          emergencyHover: '#C24A41',
          emergencySoft: '#FCECEB',
          warning: '#D69A45',
          warningSoft: '#FBF3E4',
          success: '#648B70',
          successSoft: '#EBF3ED',
        },
        // Harmonized legacy tokens so all 85+ existing components inherit the warm light theme
        kutir: {
          green: '#527563',
          greenDark: '#24352F',
          greenLight: '#668B78',
          mint: '#E8EFE7',
          mintDark: '#A7B9A5',
          charcoal: '#24352F',
          smoke: '#FAF8F4',
          linen: '#F3EBDD',
          rose: '#FCECEB',
          crimson: '#D85B52',
          amber: '#D69A45',
          sky: '#4F7A8C',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'var(--font-hind-siliguri)', 'system-ui', '-apple-system', 'sans-serif'],
        bengali: ['var(--font-hind-siliguri)', 'var(--font-inter)', 'sans-serif'],
      },
      borderRadius: {
        'xl': '0.875rem',
        '2xl': '1rem',
        '3xl': '1.125rem',
      },
      boxShadow: {
        'soft': '0 1px 2px rgba(36, 53, 47, 0.04), 0 6px 20px -6px rgba(36, 53, 47, 0.06)',
        'elevated': '0 4px 12px -2px rgba(36, 53, 47, 0.06), 0 16px 32px -8px rgba(36, 53, 47, 0.09)',
        'card': '0 1px 3px rgba(36, 53, 47, 0.04), 0 4px 14px -4px rgba(36, 53, 47, 0.05)',
        'card-hover': '0 4px 12px -2px rgba(36, 53, 47, 0.07), 0 12px 24px -6px rgba(36, 53, 47, 0.08)',
      },
    },
  },
  plugins: [],
};
