/**
 * Webpack configuration for the FlowCharting Grafana plugin.
 * Based on the standard Grafana plugin webpack configuration pattern.
 */
import path from 'path';
import webpack from 'webpack';
import CopyWebpackPlugin from 'copy-webpack-plugin';

const config = (env: Record<string, unknown>): webpack.Configuration => {
  const isProduction = env.production;

  return {
    mode: isProduction ? 'production' : 'development',
    devtool: isProduction ? 'source-map' : 'eval-source-map',

    entry: {
      module: path.resolve(__dirname, '../../src/module.ts'),
    },

    output: {
      path: path.resolve(__dirname, '../../dist'),
      filename: '[name].js',
      libraryTarget: 'amd',
      clean: true,
    },

    externals: [
      'lodash',
      'react',
      'react-dom',
      '@grafana/data',
      '@grafana/runtime',
      '@grafana/ui',
      '@grafana/schema',
      function ({ request }: any, callback: any) {
        // Mark all @grafana/ imports as external
        if (request && /^@grafana\//.test(request)) {
          return callback(null, `amd ${request}`);
        }
        callback();
      },
    ],

    resolve: {
      extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
      modules: [path.resolve(__dirname, '../../src'), 'node_modules'],
    },

    module: {
      rules: [
        {
          test: /\.[tj]sx?$/,
          exclude: /node_modules/,
          use: {
            loader: 'swc-loader',
            options: {
              jsc: {
                parser: {
                  syntax: 'typescript',
                  tsx: true,
                  decorators: true,
                },
                target: 'es2021',
                transform: {
                  react: {
                    runtime: 'automatic',
                    pragma: 'React.createElement',
                    pragmaFrag: 'React.Fragment',
                  },
                },
              },
            },
          },
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader'],
        },
        {
          test: /\.scss$/,
          use: ['style-loader', 'css-loader', 'sass-loader'],
        },
        {
          test: /\.(png|jpe?g|gif|svg)$/,
          type: 'asset/resource',
        },
      ],
    },

    plugins: [
      new CopyWebpackPlugin({
        patterns: [
          { from: 'src/plugin.json', to: '.' },
          { from: 'src/img', to: 'img', noErrorOnMissing: true },
          { from: 'src/libs', to: 'libs', noErrorOnMissing: true },
          { from: 'src/static', to: 'static', noErrorOnMissing: true },
          { from: 'LICENSE', to: '.', noErrorOnMissing: true },
          { from: 'README.md', to: '.', noErrorOnMissing: true },
        ],
      }),
    ],
  };
};

export default config;
