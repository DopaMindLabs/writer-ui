// @vitest-environment node
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';

const source = join(import.meta.dirname, '..');
const SPOKEN = /label$|^(title|alt|placeholder|description|hint|caption|text|children)$/i;
const hasWords = (text: string): boolean => /\p{L}/u.test(text);

/** The fixed words in a string or template, leaving out what the app passes in. */
const wordsIn = (node: ts.Node | undefined): string => {
  if (!node) return '';
  if (ts.isJsxExpression(node)) return wordsIn(node.expression);
  if (ts.isStringLiteralLike(node)) return node.text;
  if (ts.isTemplateExpression(node)) {
    return [node.head.text, ...node.templateSpans.map((span) => span.literal.text)].join('');
  }
  if (ts.isBinaryExpression(node)) return wordsIn(node.left) + wordsIn(node.right);
  if (ts.isConditionalExpression(node)) return wordsIn(node.whenTrue) + wordsIn(node.whenFalse);
  return '';
};

const ownWords = (node: ts.Node): string => {
  if (ts.isJsxText(node)) return node.text;
  if (ts.isJsxExpression(node) && !ts.isJsxAttribute(node.parent)) return wordsIn(node);
  if (ts.isJsxAttribute(node) && SPOKEN.test(node.name.getText())) return wordsIn(node.initializer);
  if (ts.isBindingElement(node) && SPOKEN.test(node.name.getText())) return wordsIn(node.initializer);
  return '';
};

const findOwnText = (file: string, code: string): string[] => {
  const found: string[] = [];
  const visit = (node: ts.Node): void => {
    const words = ownWords(node).trim();
    if (hasWords(words)) found.push(`${file}: ${words}`);
    ts.forEachChild(node, visit);
  };
  visit(ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX));
  return found;
};

it('leaves every word on screen, or read out, to the app', () => {
  const files = globSync('**/*.tsx', {
    cwd: source,
    exclude: ['**/*.{stories,fixture,test}.tsx'],
  });
  expect(files).toContain(join('components', 'SearchField.tsx'));
  expect(files.flatMap((file) => findOwnText(file, readFileSync(join(source, file), 'utf8')))).toEqual([]);
});

it.each([
  '<span>Close</span>',
  '<button aria-label="Close" />',
  '<IconButton label={`Remove ${name}`} />',
  '<p>{name ?? "Image"}</p>',
  'const Field = ({ clearLabel = "Clear search" }) => null;',
])('spots built-in text in %s', (code) => {
  expect(findOwnText('sample.tsx', code)).toHaveLength(1);
});
