// Downloads every image referenced in src/data/site.ts into public/images/
// Usage: npm run images   — then set USE_LOCAL_IMAGES = true in src/data/site.ts
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const CDN = 'https://irp.cdn-website.com/7397d992/dms3rep/multi/opt/';
const src = await readFile(new URL('../src/data/site.ts', import.meta.url), 'utf8');
const files = [...new Set([...src.matchAll(/img\('([^']+)'\)/g)].map((m) => m[1]))];
const outDir = new URL('../public/images/', import.meta.url);
await mkdir(outDir, { recursive: true });

for (const f of files) {
  const name = decodeURIComponent(f).replace(/[^a-zA-Z0-9._-]/g, '-');
  try {
    const res = await fetch(CDN + f);
    if (!res.ok) throw new Error(res.status);
    await writeFile(new URL(name, outDir), Buffer.from(await res.arrayBuffer()));
    console.log('✓', name);
  } catch (e) {
    console.log('✗', name, e.message);
  }
}
