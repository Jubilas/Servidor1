// Config do Tailwind da página dev.html (antes ficava num <script> da própria página).
// O CSS é gerado pelo tools/build.mjs em assets/tw-dev.css.
module.exports = Object.assign({ content: ['./dev.html', './assets/dev.js'] }, {
      theme: {
        extend: {
          colors: {
            studio: {
              bg: '#0F131C',
              surface: '#151B27',
              card: '#1B2333',
              border: '#242F45',
              hover: '#222D42',
              accent: '#B82048',
              cyan: '#086375'
            },
            sakura: {
              400: '#FB7185',
              500: '#F43F5E',
              600: '#E11D48',
              700: '#BE123C',
              800: '#9F1239'
            }
          },
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          }
        }
      }
    });
