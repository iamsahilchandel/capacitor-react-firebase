const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin');

module.exports = (options, webpack) => {
  return {
    ...options,
    resolve: {
      ...options.resolve,
      // Allow webpack to resolve Prisma-generated `.js` imports as `.ts` sources.
      // Prisma generates ESM-style `import './foo.js'` — webpack needs the `.ts` fallback.
      extensionAlias: {
        '.js': ['.ts', '.js'],
        '.mjs': ['.mts', '.mjs'],
      },
      plugins: [
        ...(options.resolve?.plugins ?? []),
        new TsconfigPathsPlugin({ configFile: './tsconfig.json' }),
      ],
    },
    module: {
      ...options.module,
      rules: [
        // Replace the default ts-loader rule to strip the ignoreDeprecations option,
        // which ts-loader passes incorrectly to the TS compiler API causing TS5103.
        ...(options.module?.rules ?? []).filter(
          (r) => !(r.loader && r.loader.includes('ts-loader')),
        ),
        {
          test: /\.tsx?$/,
          loader: 'ts-loader',
          options: {
            transpileOnly: false,
            configFile: 'tsconfig.build.json',
          },
          exclude: /node_modules/,
        },
      ],
    },
  };
};
