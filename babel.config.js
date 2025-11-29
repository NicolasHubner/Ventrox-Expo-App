module.exports = function (api) {
  api.cache(true);

  return {
    presets: [['babel-preset-expo', { jsxImportSource: 'nativewind' }]],

    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],

          alias: {
            '@': './',
            '@src': './src',
            '@components': './components/ui',
            '@components-custom': './src/components',
            '@hooks': './src/hooks',
            '@assets': './src/assets',
            'tailwind.config': './tailwind.config.js',
          },
        },
      ],
      //Need to be the last one
      //https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started
      'react-native-worklets/plugin',
    ],
  };
};
