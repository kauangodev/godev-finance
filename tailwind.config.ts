import type { Config } from 'tailwindcss';
const config: Config = { content: ['./src/**/*.{ts,tsx}'], theme: { extend: { colors: { ink: '#10211f', mist: '#eef3ef', sage: '#c9dfcf', mint: '#b6e4c2', moss: '#527461', coral: '#ef806d' }, fontFamily: { sans: ['var(--font-geist)'] } } }, plugins: [] };
export default config;
