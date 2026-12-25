# Morning Green

Edit the production storefront in `site/`. Run `python -m http.server 8086 --directory site` for a local preview. Run `pnpm build:vercel` to copy the storefront to the Vercel output directory `public/`. Keep the build target in sync with the Vercel project.

The previous Vite client remains in `client/` for reference. The original development command targets that client. Vercel serves the new storefront at /, /shop and /story, with hash navigation. Product links open the menu. Cart data stays in the browser. Orders are confirmed through the linked messaging channels.
