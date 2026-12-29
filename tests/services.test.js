import { test, expect } from 'bun:test';
import { readFile } from 'node:fs/promises';

test('professional inquiries are static, findable and use only existing public contact', async () => {
  const [source, staged, homepage] = await Promise.all(
    ['../services/index.html', '../public/services/index.html', '../index.html'].map(path => readFile(new URL(path, import.meta.url), 'utf8'))
  );
  expect(staged).toBe(source);
  expect(homepage).toContain('href="/services/index.html"');
  expect(source).toContain('href="https://pages.jongan.com/services/"');
  expect(source).not.toMatch(/\$[0-9]|Buy now|Checkout|Book now/i);
  expect(source).toContain('Example engagement scope');
  expect(source).toContain('jongan.engineering@outlook.com');
  expect(source).toContain('Watch selected public editing work');
  for (const id of ['eE1-akuRhko', '207pwsrYRzw']) {
    expect(source).toContain(`href="https://www.youtube.com/watch?v=${id}"`);
  }
  expect(source).toContain('Request a clip pilot');
  expect(source).toContain('&amp;body=Recording%20duration%3A');
  expect(source).not.toMatch(/<script|<form|<iframe|type="password"|type="payment"/i);
  expect([...source.matchAll(/<h1[ >]/g)]).toHaveLength(1);
  expect(source).toContain('<main class="shell services-main" id="main" tabindex="-1">');
});
