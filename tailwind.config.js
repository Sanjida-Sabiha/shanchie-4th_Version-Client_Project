/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}"],
  theme: {
    // Disable default container sizes
    container: {
      // Default values will be overridden
      center: true,
      padding: '0',
    },
    extend: {
      container: {
        center: true, 
        padding:'18px',
        screens: {
          sm: "100%",
          md: "100%",
          lg: "100%",
          xl: "1170px",
        },
      },
      fontFamily: {
        'PlusJakarta': ['Plus Jakarta Sans', 'sans-serif'],
        'MonaSans':['Mona-Sans', 'sans-serif'],
      },
      colors:{
        'mainBg':'#111111',
        'primaryColor':'#FFFFFF',
        'borderColor':'#788DF3',
        'btnBg':'#15E1F2',

      },
      spacing:{
        '201':'201px',
        '410':'410px',
        '500':'500px',
        '570':'570px',
        '630':'630px',
        '692':'692px',
        '770':'770px',
        '802':'802px',
        '864':'864px',
        '860':'860px',
        '1060':'1060px',
      },
      fontSize: {
        '22xl':'22px',
        '24xl': '24px',
        '26xl': '26px',
        '28xl':'28px',
        '30xl': '30px',
        '38xl':'38px',
        '40xl':'40px',
        '42xl':'42px',
        '44xl':'44px',
        '48xl':'48px',
        '62xl':'62px',
        '80xl':'80px',
        '100xl':'100px',
      },
      lineHeight: {
        '8': '30px',
        '32':'32px',
        '34':'34px',
        '38':'38px',
        '40':'40px',
        '42':'42px',
        '50':'50px',
        '52':'52px',
        '54':'54px',
        '58':'58px',
        '64':'64px',
        '70':'70px',
        '120':'120px',
      },
      borderRadius:{
        '40px':'40px',
        '60px':'60px',
      },
    },
  },
  plugins: [],
}

