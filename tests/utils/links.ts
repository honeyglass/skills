/**
 * The links of a Markdown file that lead nowhere.
 *
 * linkProblems: one line per link or anchor that does not resolve.
 *
 * @example assert.deepEqual(linkProblems(path, readFileSync(path, 'utf8')), []);
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pageOf } from './markdown.ts';

// A scheme such as 'https:' or 'mailto:' leads off the repository, which these tests do not reach.
const EXTERNAL = /^[a-z][a-z0-9+.-]*:/i;

/**
 * @param path - the absolute path of the file
 * @param text - its text
 * @returns one line per problem, empty when every link resolves
 */
export function linkProblems(path: string, text: string) {
  const page = pageOf(text);
  if (page.unquotedHtmlLinks)
    return [`${path}: holds a link in HTML without quotes, which these tests cannot read`];
  const links = page.links.filter(link => EXTERNAL.test(link.destination) === false);
  return links.flatMap(({ destination, line }) => {
    const [file = '', anchor] = destination.split('#');
    const target = file === '' ? path : join(dirname(path), file);
    const where = `${path}:${line}: ${destination}`;
    if (existsSync(target) === false) return [`${where} leads to no file`];
    if (anchor === undefined || target.endsWith('.md') === false) return [];
    if (pageOf(readFileSync(target, 'utf8')).slugs.has(anchor)) return [];
    return [`${where} names no heading of its file`];
  });
}
