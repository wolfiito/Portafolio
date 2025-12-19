/** @type {import('tailwindcss').Config} */
export default {
  // Esta línea es CRUCIAL. Si está mal, no se genera CSS.
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {},
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: ["light", "dark", "cupcake"], // Agregamos cupcake para probar
  },
}