export const fonts = {
  'NeueMontreal-Regular': require('../assets/fonts/NeueMontreal-Regular.ttf'),
  'NeueMontreal-Medium': require('../assets/fonts/NeueMontreal-Medium.ttf'),
  'NeueMontreal-Bold': require('../assets/fonts/NeueMontreal-Bold.ttf'),
  'NeueMontreal-Light': require('../assets/fonts/NeueMontreal-Light.ttf'),
  'NeueMontreal-Italic': require('../assets/fonts/NeueMontreal-Italic.ttf'),
  'NeueMontreal-MediumItalic': require('../assets/fonts/NeueMontreal-MediumItalic.ttf'),
  'NeueMontreal-BoldItalic': require('../assets/fonts/NeueMontreal-BoldItalic.ttf'),
  'NeueMontreal-LightItalic': require('../assets/fonts/NeueMontreal-LightItalic.ttf'),
};

export type FontFamily = keyof typeof fonts;
