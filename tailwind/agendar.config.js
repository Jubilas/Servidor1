// Config do Tailwind da página agendar.html (antes ficava num <script> da própria página).
// O CSS é gerado pelo tools/build.mjs em assets/tw-agendar.css.
module.exports = Object.assign({ content: ['./agendar.html', './assets/agendar.js'] }, {
      theme: {
        extend: {
          colors: {
            sakura: {
              50: '#FFF1F2',
              100: '#FFE4E6',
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
