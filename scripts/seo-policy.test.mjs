import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';

// Exercise the actual shared policy using the existing TypeScript dependency.
const source = await readFile(new URL('../app/seo-policy.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const policy = await import('data:text/javascript;base64,' + Buffer.from(outputText).toString('base64'));

test('production indexing, crawler policy and sitemap are aligned', () => {
  assert.deepEqual(policy.marketingRobots('production'), { index: true, follow: true });
  assert.deepEqual(policy.marketingRobotsFile('production'), {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://elevnos.com/sitemap.xml',
  });
  const urls = policy.marketingSitemap('production').map(entry => entry.url);
  assert.equal(urls.length, 20);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.includes('https://elevnos.com/'));
  assert.ok(urls.includes('https://elevnos.com/payment-professionals'));
  assert.ok(urls.includes('https://elevnos.com/guides/business-operating-system'));
  assert.ok(urls.includes('https://elevnos.com/guides/invoice-payment-workflow'));
  for (const url of urls) {
    const parsed = new URL(url);
    assert.equal(parsed.origin, 'https://elevnos.com');
    assert.equal(parsed.search, '');
    assert.equal(parsed.hash, '');
    assert.doesNotMatch(parsed.pathname, /^\/(?:lp|legal|signup|signin|payments|equipment-financing)(?:\/|$)/);
  }
});

test('preview, development and unknown environments fail closed', () => {
  for (const environment of ['preview', 'development', '', 'staging']) {
    assert.deepEqual(policy.marketingRobots(environment), { index: false, follow: false });
    assert.deepEqual(policy.marketingRobotsFile(environment), { rules: { userAgent: '*', disallow: '/' } });
    assert.deepEqual(policy.marketingSitemap(environment), []);
  }
});

test('missing Vercel environment fails closed', () => {
  const previous = process.env.VERCEL_ENV;
  try {
    delete process.env.VERCEL_ENV;
    assert.deepEqual(policy.marketingRobots(), { index: false, follow: false });
    assert.deepEqual(policy.marketingRobotsFile(), { rules: { userAgent: '*', disallow: '/' } });
    assert.deepEqual(policy.marketingSitemap(), []);
  } finally {
    if (previous !== undefined) process.env.VERCEL_ENV = previous;
  }
});

test('each sitemap route has a real canonical page', async () => {
  for (const path of policy.publicMarketingPaths) {
    const relative = path === '/' ? '../app/page.tsx' : '../app' + path + '/page.tsx';
    const content = await readFile(new URL(relative, import.meta.url), 'utf8');
    const canonical = content.match(/["']?canonical["']?\s*:\s*["']([^"']+)["']/);
    assert.equal(canonical?.[1], path, relative);
  }
});

test('legal and acquisition indexing restrictions are preserved', async () => {
  for (const path of ['../app/legal/layout.tsx', '../app/lp/[channel]/page.tsx']) {
    const content = await readFile(new URL(path, import.meta.url), 'utf8');
    assert.match(content, /robots\s*:\s*\{\s*index\s*:\s*false\s*,\s*follow\s*:\s*false\s*\}/);
  }
});


test('shared metadata provides consistent canonical and social URLs', async () => {
  const source = await readFile(new URL('../app/seo-metadata.ts', import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, {compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}});
  const { pageMetadata } = await import('data:text/javascript;base64,' + Buffer.from(outputText).toString('base64'));
  const metadata = pageMetadata({title:'Test',description:'Example',canonical:'/resources'});
  assert.equal(metadata.alternates.canonical, '/resources');
  assert.equal(metadata.openGraph.url, '/resources');
  assert.equal(metadata.openGraph.title, metadata.title);
  assert.equal(metadata.twitter.description, metadata.description);
  assert.ok(!metadata.robots, 'page metadata must inherit environment indexing policy');
});
