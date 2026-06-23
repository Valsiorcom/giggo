#!/usr/bin/env node
/**
 * Build script: generates static article HTML files from templates.
 *
 * Usage: node build.js
 *
 * This reads /content/en/writing/*.json and /content/id/writing/*.json
 * and generates corresponding .html files by replacing SLUG and ARTICLE_TITLE
 * placeholders in the _template.html files.
 */

const fs = require('fs');
const path = require('path');

const langs = ['en', 'id'];
const contentDir = path.join(__dirname, 'content');
const staticDir = __dirname;

langs.forEach((lang) => {
  const writingDir = path.join(contentDir, lang, 'writing');
  if (!fs.existsSync(writingDir)) {
    console.warn(`Directory not found: ${writingDir}`);
    return;
  }

  const templatePath = path.join(staticDir, lang, 'writing', '_template.html');
  if (!fs.existsSync(templatePath)) {
    console.warn(`Template not found: ${templatePath}`);
    return;
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const files = fs.readdirSync(writingDir).filter((f) => f.endsWith('.json'));

  files.forEach((file) => {
    const slug = file.replace('.json', '');
    const jsonPath = path.join(writingDir, file);
    const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
    const title = data.title || '';

    let html = template
      .replace(/SLUG/g, slug)
      .replace(/ARTICLE_TITLE/g, title.replace(/"/g, '&quot;'));

    const outPath = path.join(staticDir, lang, 'writing', `${slug}.html`);
    fs.writeFileSync(outPath, html, 'utf-8');
    console.log(`Generated: ${outPath}`);
  });
});

console.log('Build complete.');
