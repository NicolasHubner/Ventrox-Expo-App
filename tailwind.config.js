/** @type {import('tailwindcss').Config} */
const plugin = require('tailwindcss/plugin');

const colors = require('./src/theme/colors');

module.exports = {
  content: [
    './app/**/*.{html,js,jsx,ts,tsx,mdx}',
    './components/**/*.{html,js,jsx,ts,tsx,mdx}',
    './src/**/*.{html,js,jsx,ts,tsx,mdx}',
  ],
  presets: [require('nativewind/preset')],
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        '.font-light': {
          fontFamily: 'NeueMontreal-Light',
        },
        '.font-normal': {
          fontFamily: 'NeueMontreal-Medium',
        },
        '.font-medium': {
          fontFamily: 'NeueMontreal-Medium',
        },
        '.font-bold': {
          fontFamily: 'NeueMontreal-Bold',
        },
      });
    }),
  ],
  theme: {
    extend: {
      colors,
      fontFamily: {
        sans: 'NeueMontreal-Medium', // Default font family
        heading: 'NeueMontreal-Bold',
        body: 'NeueMontreal-Medium',
        mono: undefined,
        'neue-montreal': 'NeueMontreal-Regular',
        'neue-montreal-light': 'NeueMontreal-Light',
        'neue-montreal-medium': 'NeueMontreal-Medium',
        'neue-montreal-bold': 'NeueMontreal-Bold',
        'neue-montreal-italic': 'NeueMontreal-Italic',
        'neue-montreal-medium-italic': 'NeueMontreal-MediumItalic',
        'neue-montreal-bold-italic': 'NeueMontreal-BoldItalic',
        'neue-montreal-light-italic': 'NeueMontreal-LightItalic',
      },
      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
        black: '900',
        extrablack: '950',
      },
      fontSize: {
        '2xs': '10px',
      },
      boxShadow: {
        'hard-1': '-2px 2px 8px 0px rgba(38, 38, 38, 0.20)',
        'hard-2': '0px 3px 10px 0px rgba(38, 38, 38, 0.20)',
        'hard-3': '2px 2px 8px 0px rgba(38, 38, 38, 0.20)',
        'hard-4': '0px -3px 10px 0px rgba(38, 38, 38, 0.20)',
        'hard-5': '0px 2px 10px 0px rgba(38, 38, 38, 0.10)',
        'soft-1': '0px 0px 10px rgba(38, 38, 38, 0.1)',
        'soft-2': '0px 0px 20px rgba(38, 38, 38, 0.2)',
        'soft-3': '0px 0px 30px rgba(38, 38, 38, 0.1)',
        'soft-4': '0px 0px 40px rgba(38, 38, 38, 0.1)',
      },
    },
  },
  darkMode: 'class',
};
