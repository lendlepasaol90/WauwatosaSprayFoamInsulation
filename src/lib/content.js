import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

marked.setOptions({ gfm: true });

const slugify = (s) =>
  s.toLowerCase().replace(/&amp;|&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Loads content/<slug>.md and splits the body into an intro plus H2 sections. */
export function loadPage(slug) {
  const raw = fs.readFileSync(path.join(process.cwd(), "content", `${slug}.md`), 'utf8');
  const { data, content } = matter(raw);
  const parts = content.split(/^## /m);
  const md = (t) => marked.parse(t.trim()).replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>');
  const intro = md(parts.shift());
  const sections = parts.map((p) => {
    const nl = p.indexOf('\n');
    const heading = p.slice(0, nl).trim();
    return { heading, id: slugify(heading), html: md(p.slice(nl)) };
  });
  return { slug, ...data, intro, sections };
}
