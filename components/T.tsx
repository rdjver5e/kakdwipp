import { Text, type TextProps } from 'react-native';
import { colors, type } from '@/theme';

export type Variant = keyof typeof type;

/** The one text component. Every string in the app goes through it so fonts and line heights stay consistent. */
export function T({ v = 'body', color, style, ...rest }: TextProps & { v?: Variant; color?: string }) {
  return <Text {...rest} style={[type[v], { color: color ?? colors.ink }, style]} />;
}
