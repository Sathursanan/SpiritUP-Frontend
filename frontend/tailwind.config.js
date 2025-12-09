/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        dark: {
          900: "#0f172a",
          800: "#1e293b",
          700: "#334155",
          600: "#475569",
        },
        primary: {
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
        },
      },
    },
  },
  plugins: [],
};


// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
//   theme: {
//     extend: {
//       colors: {
//         dark: {
//           900: "#0f172a",
//           800: "#1e293b",
//           700: "#334155",
//           600: "#475569",
//         },
//         primary: {
//           500: "#3b82f6",
//           600: "#2563eb",
//           700: "#1d4ed8",
//         },
//       },
//       // --- NEW CODE START ---
//       // This adds the custom animation class 'animate-fade-in-up'
//       animation: {
//         'fade-in-up': 'fadeInUp 0.5s ease-out forwards',
//       },
//       // This defines exactly what the animation does
//       keyframes: {
//         fadeInUp: {
//           '0%': {
//             opacity: '0',
//             transform: 'translateY(20px)', // Starts 20px down and invisible
//           },
//           '100%': {
//             opacity: '1',
//             transform: 'translateY(0)', // Ends in normal position and visible
//           },
//         },
//       },
//       // --- NEW CODE END ---
//     },
//   },
//   plugins: [],
// };