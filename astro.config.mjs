// @ts-check
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
const { BE_BASE_URL } = loadEnv(import.meta.env.MODE, ".", "");

export default defineConfig({
	vite: {
		plugins: [tailwindcss()],
	},
	image: {
		domains: BE_BASE_URL ? [BE_BASE_URL] : [],
	},
});
