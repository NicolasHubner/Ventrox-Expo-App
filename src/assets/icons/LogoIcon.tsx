import Svg, { Path } from 'react-native-svg';

export const LogoIcon = ({ color = 'white', opacity = 0.6, size = 32 }) => (
  <Svg width={size} height={size} viewBox='0 0 32 32' fill='none'>
    <Path
      d='M10.9434 5.74998L15.8802 4L20.8564 5.74998L15.8802 10.705L10.9434 5.74998Z'
      fill={color}
      fillOpacity={opacity}
    />
    <Path
      fillRule='evenodd'
      clipRule='evenodd'
      d='M22.9193 10.8047L27.9004 15.8321L15.9203 27.9915L20.8326 15.8321L15.8711 10.8047H15.9102H22.9193ZM15.9144 27.9975L15.9102 28.0017L3.90039 15.8321L8.86183 10.8047H15.8711L10.9097 15.8321L15.9144 27.9975Z'
      fill={color}
      fillOpacity={opacity}
    />
  </Svg>
);
