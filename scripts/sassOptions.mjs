import tsconfig from '../tsconfig.json' with { type: 'json' };

// Dart Sass resolves partials and extensions once the alias points to a file URL.
const aliases = Object.entries(tsconfig.compilerOptions.paths)
  .map(([pattern, [target]]) => ({
    prefix: pattern.replace(/\*$/, ''),
    directory: new URL(target.replace(/\*$/, ''), new URL('../', import.meta.url)),
  }))
  .sort((a, b) => b.prefix.length - a.prefix.length);

const findFileUrl = url => {
  const alias = aliases.find(({ prefix }) => url.startsWith(prefix));
  return alias ? new URL(url.slice(alias.prefix.length), alias.directory) : null;
};

export const sassOptions = { charset: false, importers: [{ findFileUrl }] };
