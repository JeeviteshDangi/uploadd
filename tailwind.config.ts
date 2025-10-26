import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'paytone': ['Paytone One', 'cursive'],
        'ibm-plex': ['IBM Plex Sans', 'sans-serif'],
      },
      fontSize: {
        'logo': ['32px', { lineHeight: '100%', letterSpacing: '0%' }],
        'chat-heading': ['28px', { lineHeight: '100%', letterSpacing: '0%' }],
        'button-text': ['28px', { lineHeight: '100%', letterSpacing: '0%' }],
      },
      backgroundImage: {
        'generate-gradient': 'linear-gradient(90deg, #CDD4FE 0%, #DFE4FA 100%)',
        'button-gradient': 'linear-gradient(90deg, #CDD4FE 0%, #F8EDF7 100%)',
        'main-gradient': 'linear-gradient(180deg, #EAE9FE 0%, #F8EDF7 100%)',
      },
      borderRadius: {
        'button': '25px',
      },
      boxShadow: {
        'custom': '0px 4px 4px 0px #00000040',
      },
    },
  },
  plugins: [],
}

export default config
