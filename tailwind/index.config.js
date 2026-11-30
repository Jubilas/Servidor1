// Config do Tailwind da página index.html (antes ficava num <script> da própria página).
// O CSS é gerado pelo tools/build.mjs em assets/tw-index.css.
module.exports = Object.assign({ content: ['./index.html', './assets/praca.js'] }, {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            figma: {
              bg: '#E1D8C4',
              canvas: '#D8CEB8',
              surface: '#EAE1CF',
              panel: 'rgba(238, 230, 215, 0.86)',
              border: '#C8BEA8',
              borderHover: '#A89E88',
              hover: '#DDD4BF',
              active: '#D0C6B0',
              accent: '#B82048',
              accentHover: '#9E153A',
              cyan: '#086375',
              textPrimary: '#1C1917',
              textSecondary: '#44403C',
              textMuted: '#78716C',
            },
            sakura: {
              50: '#FFF0F5',
              100: '#FFE1EB',
              200: '#FCA5A5',
              300: '#E11D48',
              400: '#BE123C',
              500: '#9F1239',
              600: '#881337',
              dark: '#4C0519'
            }
          },
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          }
        }
      }
    });
