// @vitest-environment node
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';

const source = join(import.meta.dirname, '..');
const TEXT_NAME = /label$|^(title|alt|placeholder|description|hint|caption|text|children)$/i;
const hasLetters = (text: string): boolean => /\p{L}/u.test(text);

const literalText = (node: ts.Node | undefined): string => {
  if (!node) return '';
  if (ts.isJsxExpression(node)) return literalText(node.expression);
  if (ts.isStringLiteralLike(node)) return node.text;
  if (ts.isTemplateExpression(node)) {
    return [node.head.text, ...node.templateSpans.map((span) => span.literal.text)].join('');
  }
  if (ts.isBinaryExpression(node)) return literalText(node.left) + literalText(node.right);
  if (ts.isConditionalExpression(node)) return literalText(node.whenTrue) + literalText(node.whenFalse);
  return '';
};

const renderedText = (node: ts.Node): string => {
  if (ts.isJsxText(node)) return node.text;
  if (ts.isJsxExpression(node) && !ts.isJsxAttribute(node.parent)) return literalText(node);
  if (ts.isJsxAttribute(node) && TEXT_NAME.test(node.name.getText())) return literalText(node.initializer);
  if (ts.isBindingElement(node) && TEXT_NAME.test(node.name.getText())) return literalText(node.initializer);
  return '';
};

const findHardCodedText = (file: string, code: string): string[] => {
  const found: string[] = [];
  const visit = (node: ts.Node): void => {
    const text = renderedText(node).trim();
    if (hasLetters(text)) found.push(`${file}: ${text}`);
    ts.forEachChild(node, visit);
  };
  visit(ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX));
  return found;
};

it('has no hard-coded text', () => {
  const files = globSync('**/*.tsx', {
    cwd: source,
    exclude: ['**/*.{stories,fixture,test}.tsx'],
  });
  expect(files).toContain(join('components', 'SearchField.tsx'));
  expect(files.flatMap((file) => findHardCodedText(file, readFileSync(join(source, file), 'utf8')))).toEqual([]);
});

it.each([
  '<span>Close</span>',
  '<button aria-label="Close" />',
  '<IconButton label={`Remove ${name}`} />',
  '<p>{name ?? "Image"}</p>',
  'const Field = ({ clearLabel = "Clear search" }) => null;',
])('detects hard-coded text in %s', (code) => {
  expect(findHardCodedText('sample.tsx', code)).toHaveLength(1);
});
