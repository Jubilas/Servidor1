// Config do Tailwind da página dev-login.html (antes ficava num <script> da própria página).
// O CSS é gerado pelo tools/build.mjs em assets/tw-dev-login.css.
module.exports = Object.assign({ content: ['./dev-login.html', './assets/dev-login.js'] }, {
      theme: {
        extend: {
          colors: {
            studio: { bg: '#0F131C', surface: '#151B27', card: '#1B2333', border: '#242F45' },
            sakura: { 300: '#FDA4AF', 400: '#FB7185', 500: '#F43F5E', 600: '#E11D48', 700: '#BE123C' }
          },
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          }
        }
      }
    });
