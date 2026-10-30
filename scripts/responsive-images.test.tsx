import assert from 'node:assert/strict';
import { test } from 'node:test';
import { access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sharp from 'sharp';
import ResponsiveImage, { responsiveBackground } from '../src/components/ResponsiveImage';
import images from '../src/generated/responsive-images';

const root = fileURLToPath(new URL('../', import.meta.url));

test('every generated image exists, avoids upscaling, and caps width at 2560', async () => {
  for (const [source, asset] of Object.entries(images)) {
    assert.ok(asset.width > 0 && asset.height > 0, source);
    for (const variant of asset.variants) {
      assert.ok(variant.width <= Math.min(asset.width, 2560), source);
      await access(path.join(root, 'public', variant.src));
    }
  }
});

test('large backgrounds and interface images preserve their full aspect ratio', async () => {
  for (const source of ['/slbg.png', '/sfbg.webp', '/catering-home.webp']) {
    const asset = images[source];
    for (const variant of asset.variants) {
      const metadata = await sharp(path.join(root, 'public', variant.src)).metadata();
      assert.equal(metadata.width, variant.width);
      assert.ok(Math.abs(metadata.height! - asset.height * variant.width / asset.width) <= 1);
    }
  }
});

test('content images are deferred and reserve space without fixing their display height', () => {
  const html = renderToStaticMarkup(<ResponsiveImage src="/catering-home.webp" alt="Interface" className="w-full" />);
  assert.match(html, /loading="lazy"/);
  assert.match(html, /decoding="async"/);
  assert.match(html, /srcSet="[^"]+640w[^"]+1280w[^"]+2560w/);
  assert.match(html, /width="7680"/);
  assert.match(html, /height:auto/);
  assert.match(html, /alt="Interface"/);
});

test('existing fixed-size frames and explicit icon sizes are preserved', () => {
  const frame = renderToStaticMarkup(<ResponsiveImage src="/swiftfood.webp" className="w-full h-full object-contain" />);
  assert.doesNotMatch(frame, /height:auto/);
  const icon = renderToStaticMarkup(<ResponsiveImage src="/figma-logo.png" width={56} height={56} />);
  assert.match(icon, /width="56" height="56"/);
  assert.match(icon, /sizes="56px"/);
});

test('homepage can load eagerly; encoded filenames resolve to responsive assets', () => {
  const eager = renderToStaticMarkup(<ResponsiveImage src="./swiftfood.webp" loading="eager" sizes="50vw" />);
  assert.match(eager, /loading="eager"/);
  assert.match(eager, /src="\/responsive\//);
  const encoded = renderToStaticMarkup(<ResponsiveImage src="/Recipe%20Details.webp" />);
  assert.match(encoded, /src="\/responsive\//);
});

test('unknown and external URLs remain usable, while backgrounds get mobile and desktop versions', () => {
  for (const src of ['/missing.webp', 'https://example.com/image.webp']) {
    const html = renderToStaticMarkup(<ResponsiveImage src={src} />);
    assert.ok(html.includes(`src="${src}"`));
    assert.doesNotMatch(html, /srcSet=/);
  }
  const background = responsiveBackground('/slbg.png') as Record<string, string>;
  assert.match(background['--background-mobile'], /-1280.webp/);
  assert.match(background['--background-desktop'], /-2560.webp/);
});
