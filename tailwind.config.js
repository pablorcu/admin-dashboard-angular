/**
 * Tailwind CSS configuration file for Angular admin dashboard
 *
 * @type {import('tailwindcss').Config}
 *
 * @description This configuration extends Tailwind CSS with custom theme settings including:
 * - Primary color palette using CSS custom properties (variables)
 * - Secondary color palette with predefined slate colors
 * - Custom font family with Inter as primary font
 * - Additional spacing utilities (18: 4.5rem, 88: 22rem)
 * - Custom animations: fade-in, slide transitions, and gentle bounce
 * - Keyframe definitions for smooth UI transitions
 * - Dark mode support using 'class' strategy
 * - Content scanning for HTML and TypeScript files in src directory
 *
 * @property {string[]} content - File patterns to scan for Tailwind classes
 * @property {string} darkMode - Dark mode strategy ('class' based)
 * @property {Object} theme - Theme configuration with extensions
 * @property {Object} theme.extend.colors - Custom color palettes
 * @property {Object} theme.extend.fontFamily - Custom font stack
 * @property {Object} theme.extend.spacing - Additional spacing utilities
 * @property {Object} theme.extend.animation - Custom animation classes
 * @property {Object} theme.extend.keyframes - Animation keyframe definitions
 * @property {Array} plugins - Tailwind plugins (currently empty)
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'var(--primary-50)',
          100: 'var(--primary-100)',
          200: 'var(--primary-200)',
          300: 'var(--primary-300)',
          400: 'var(--primary-400)',
          500: 'var(--primary-500)',
          600: 'var(--primary-600)',
          700: 'var(--primary-700)',
          800: 'var(--primary-800)',
          900: 'var(--primary-900)',
        },
        secondary: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'sans-serif']
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'slide-in-left': 'slideInLeft 0.3s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        }
      }
    },
  },
  plugins: [],
}
