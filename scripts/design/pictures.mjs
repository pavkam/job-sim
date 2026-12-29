/**
 * Draws the icons and the picture that social networks show beside a link, with the figure and the colours of the app.
 * Run after a change of either, then look at the results: node scripts/design/pictures.mjs
 */
import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { NAME } from '../../src/app/name.ts';
import { drawFigure } from '../../src/design/figure.ts';
import { color, groupColor } from '../../src/design/tokens.ts';

const root = new URL('../../', import.meta.url);
const font = await readFile(
  new URL('src/design/fonts/jost-latin-wght-normal.woff2', root),
  'base64',
);

/** One of the two still has a job. `room` is the free edge, wider where a phone cuts the icon into its own shape. */
const icon = room => `
  const size = canvas.width;
  pen.fillStyle = color.deep;
  pen.fillRect(0, 0, size, size);
  const scale = (size * (1 - 2 * ${room})) / 21;
  pen.translate(size / 2, size / 2);
  pen.scale(scale, scale);
  pen.translate(-10.5, -10);
  drawFigure(pen, 'plain', 'stand', color.sun, color.deep);
  pen.translate(11, 0);
  drawFigure(pen, 'plain', 'stand', '#4d808a', color.deep);`;

/** A crowd of a hundred. Behind an uneven edge the work is gone. */
const crowd = `
  pen.fillStyle = color.deep;
  pen.fillRect(0, 0, 1200, 630);
  pen.textBaseline = 'alphabetic';
  pen.fillStyle = color.onDeep;
  pen.font = '600 34px Jost';
  pen.fillText(name, 72, 92);
  pen.font = '600 76px Jost';
  pen.fillText('What happens to us', 72, 212);
  pen.fillText('if AI works?', 72, 296);
  const groups = Object.keys(groupColor);
  const edge = [17, 19, 16, 18];
  for (let row = 0; row < 4; row += 1) {
    for (let column = 0; column < 25; column += 1) {
      const works = column < edge[row];
      pen.save();
      pen.translate(72 + column * 42.6, 356 + row * 60);
      pen.scale(2.45, 2.45);
      const group = groups[(column * 3 + row * 5) % groups.length];
      drawFigure(pen, works ? group : 'plain', 'stand', works ? color.sun : '#2f606a', color.deep);
      pen.restore();
    }
  }`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(
  `<style>@font-face{font-family:Jost;font-weight:100 900;src:url(data:font/woff2;base64,${font})}</style>`,
);

async function draw(width, height, code) {
  const data = await page.evaluate(
    async ([w, h, body, figure, colors, groups, appName]) => {
      const { document } = globalThis;
      await document.fonts.load('600 34px Jost');
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const run = new Function(
        'canvas',
        'pen',
        'color',
        'groupColor',
        'name',
        `${figure}\n${body}`,
      );
      run(canvas, canvas.getContext('2d'), colors, groups, appName);
      return canvas.toDataURL('image/png').split(',')[1];
    },
    [width, height, code, drawFigure.toString(), color, groupColor, NAME],
  );
  return Buffer.from(data, 'base64');
}

/** An .ico file is a list of pictures with a small head. Old browsers and some search engines ask for it by name. */
function ico(png, size) {
  const head = Buffer.alloc(22);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(1, 4);
  head.writeUInt8(size, 6);
  head.writeUInt8(size, 7);
  head.writeUInt16LE(1, 10);
  head.writeUInt16LE(32, 12);
  head.writeUInt32LE(png.length, 14);
  head.writeUInt32LE(22, 18);
  return Buffer.concat([head, png]);
}

const save = (name, data) => writeFile(new URL(`public/${name}`, root), data);
await save('favicon.ico', ico(await draw(32, 32, icon(0.09)), 32));
await save('icon-192.png', await draw(192, 192, icon(0.14)));
await save('icon-512.png', await draw(512, 512, icon(0.14)));
await save('icon-maskable-512.png', await draw(512, 512, icon(0.24)));
await save('apple-touch-icon.png', await draw(180, 180, icon(0.17)));
await save('share.png', await draw(1200, 630, crowd));
await browser.close();
