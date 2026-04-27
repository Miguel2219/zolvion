/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // All tokens consumed from CSS variables defined in src/styles/variables.css
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        'surface-raised': 'var(--color-surface-raised)',
        foreground: 'var(--color-foreground)',
        muted: 'var(--color-muted)',
        'muted-foreground': 'var(--color-muted-foreground)',
        border: 'var(--color-border)',
        accent: 'var(--color-accent)',
        'accent-hover': 'var(--color-accent-hover)',
        'accent-foreground': 'var(--color-accent-foreground)',
        ring: 'var(--color-ring)',
        success: 'var(--color-success)',
        whatsapp: 'var(--color-whatsapp)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: 'var(--shadow-glass)',
        'glass-hover': 'var(--shadow-glass-hover)',
        glow: 'var(--shadow-glow)',
      },
      backdropBlur: {
        glass: 'var(--blur-glass)',
      },
      borderRadius: {
        glass: 'var(--radius-glass)',
      },
      maxWidth: {
        content: 'var(--max-content)',
      },
    },
  },
  plugins: [],
};
