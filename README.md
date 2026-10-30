<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/37b60715-bfd9-4aad-acb4-d43846340812

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Website images

Keep original images in `public/` and continue using their original filenames in
project content. `npm run dev`, `npm run build`, and `npm run deploy` automatically
generate WebP versions at up to 640, 1280, 1920, and 2560 pixels wide. Originals
are preserved; generated files in `public/responsive/` and the image manifest in
`src/generated/` are ignored by Git and recreated during deployment.

`ResponsiveImage` selects the appropriate size for the screen, reserves image
space, and defers offscreen images. Homepage carousel images load eagerly.
Project hero backgrounds use separate mobile and desktop versions. When adding
images, use this component and set `sizes` for small cards or fixed-size frames.
Run `npm run test:images` to check image generation and rendering behavior.
